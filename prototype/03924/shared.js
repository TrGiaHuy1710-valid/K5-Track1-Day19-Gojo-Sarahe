'use strict';
/* Dùng chung cho P1, P2, P3: bối cảnh, dữ liệu mẫu, thuật toán xếp lịch, màn hình kế hoạch (bước 3).
   Không gọi API, không có backend. Mọi kết quả "AI" ở P2/P3 là dựng sẵn để mọi tester thấy cùng một kết quả. */

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const Y = 2026;
const D = (m, d, h = 0, mi = 0) => new Date(Y, m - 1, d, h, mi);
const NOW = D(11, 30, 12, 0);          // T2 30/11/2026, 12:00
const END = D(12, 6, 23, 59);          // hết CN 6/12
const MIN = 60000;
const WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const pad = n => String(n).padStart(2, '0');
const hm = t => `${pad(t.getHours())}:${pad(t.getMinutes())}`;
const dayLbl = t => `${WD[t.getDay()]} ${t.getDate()}/${t.getMonth() + 1}`;
const fmtDL = t => (t ? `${hm(t)} ${dayLbl(t)}` : 'không có hạn');
const fmtDur = m => (m == null ? 'chưa có' : m < 60 ? `${m} phút` : `${Math.floor(m / 60)}h${m % 60 ? pad(m % 60) : ''}`);
const PRI = { 3: 'Cao', 2: 'Trung bình', 1: 'Thấp' };
const DURS = [15, 30, 45, 60, 90, 120, 180, 240, 300, 360, 480, 600, 720];
const DAYS = [0, 1, 2, 3, 4, 5, 6].map(i => D(11, 30 + i));
const TIMES = ['07:30', '08:00', '12:00', '17:00', '18:00', '21:00', '23:59'];
const clone = o => JSON.parse(JSON.stringify(o), (k, v) => (typeof v === 'string' && /^\d{4}-\d\d-\d\dT/.test(v) ? new Date(v) : v));

/* ---------- Bối cảnh chung (giống nhau ở cả 3 prototype) ---------- */

const PERSONA = 'Nam';
const PROFILE_TEXT = [
  'Mình là Nam, sinh viên năm 3 CNTT, đang điều phối nhóm dự án 4 người, mentor là anh Khôi.',
  'Lịch học: sáng T2–T6 từ 7h30 đến 11h30, chiều T2, T3, T5 có lab 13h30–17h.',
  'Làm thêm tối T3, T5 từ 18h đến 22h.',
  'Mình làm bài tốt nhất buổi tối 20h–23h. Chiều T4, T6 trống. Cuối tuần thì rảnh.',
  'Sáng T7 5/12 thi giữa kỳ Mạng máy tính, 8h–10h. Đây là môn mình yếu nhất.',
  'Ưu tiên: việc có điểm và việc mentor giao trước, việc cá nhân để sau.',
  'Mình hay ước lượng thiếu thời gian cho việc viết và làm slide.',
];

const PROFILE = {
  busy: [
    { id: 'b1', days: [1, 2, 3, 4, 5], from: '07:30', to: '11:30', label: 'Học', src: 1 },
    { id: 'b2', days: [1, 2, 4], from: '13:30', to: '17:00', label: 'Lab', src: 1 },
    { id: 'b3', days: [2, 4], from: '18:00', to: '22:00', label: 'Làm thêm', src: 2 },
    { id: 'b4', date: [12, 5], from: '08:00', to: '10:00', label: 'Thi giữa kỳ Mạng MT', src: 4 },
  ],
  windows: [
    { id: 'w1', days: [1, 2, 3, 4, 5], from: '20:00', to: '23:00', label: 'Tối T2–T6, 20h–23h', src: 3 },
    { id: 'w2', days: [3, 5], from: '14:00', to: '17:00', label: 'Chiều T4, T6, 14h–17h', src: 3, guess: 'Mô tả chỉ nói "trống", giờ 14h–17h là đoán' },
    { id: 'w3', days: [6, 0], from: '09:00', to: '11:30', label: 'Sáng T7, CN, 9h–11h30', src: 3, guess: '"Cuối tuần thì rảnh": khung giờ là đoán' },
    { id: 'w4', days: [6, 0], from: '14:00', to: '17:00', label: 'Chiều T7, CN, 14h–17h', src: 3, guess: '"Cuối tuần thì rảnh": khung giờ là đoán' },
    { id: 'w5', days: [6, 0], from: '20:00', to: '23:00', label: 'Tối T7, CN, 20h–23h', src: 3, guess: '"Cuối tuần thì rảnh": khung giờ là đoán' },
  ],
};

/* 11 ghi chú Nam đã ghi nhanh vào extension trong tuần. truth chỉ dùng cho người điều phối (xem README). */
const NOTES = [
  { id: 'n1', at: 'T2 23/11 09:06', text: 'slide demo sprint 2 - nộp trước 17h T5 3/12', truth: 'task' },
  { id: 'n2', at: 'T3 24/11 14:30', text: 'ý tưởng: dùng websocket cho phần chat realtime', truth: 'idea' },
  { id: 'n3', at: 'T3 24/11 21:10', text: 'đọc chương 4 HĐH trước buổi học sáng T4', truth: 'task' },
  { id: 'n4', at: 'T4 25/11 10:40', text: 'BTL CSDL nộp 23h59 CN 6/12', truth: 'task' },
  { id: 'n5', at: 'T4 25/11 19:50', text: 'mua quà sn Linh (T6)', truth: 'task' },
  { id: 'n6', at: 'T5 26/11 11:05', text: 'hỏi a Khôi form phòng lab - cuối tháng', truth: 'task' },
  { id: 'n7', at: 'T3 24/11 14:05', text: 'link hay: REST guide example.com/rest-guide', truth: 'info' },
  { id: 'n8', at: 'T6 27/11 08:30', text: 'ôn thi giữa kỳ Mạng MT - thi sáng T7', truth: 'task' },
  { id: 'n9', at: 'T6 27/11 16:00', text: 'review PR fix login của Đức', truth: 'task' },
  { id: 'n10', at: 'CN 29/11 20:30', text: 'gọi cho mẹ', truth: 'task' },
  { id: 'n11', at: 'T2 23/11 09:20', text: 'họp: mentor muốn demo có phần login', truth: 'info' },
];
const noteById = id => NOTES.find(n => n.id === id);

const TASK_TEXT = `Hôm nay là <b>T2 30/11, 12 giờ trưa</b>. Bạn là ${PERSONA}, điều phối nhóm dự án. Tuần qua bạn ghi nhanh ${NOTES.length} ghi chú, nhóm nhắn 30 tin trong Discord và Zalo. Hãy dùng GhiNhanh để có <b>kế hoạch tuần 30/11–6/12</b> cho việc của bạn (cá nhân và việc team thuộc vai trò của bạn) mà bạn tin là làm kịp, rồi bấm <b>Chốt kế hoạch</b>.`;

/* ---------- Thuật toán xếp lịch (giống nhau ở cả 3 prototype) ----------
   1. Tính khoảng trống: khung giờ làm bài trừ lịch bận, chỉ tính từ bây giờ.
   2. Xếp việc có hạn sớm trước (EDF); cùng hạn thì ưu tiên cao trước.
   3. Mỗi việc lấp vào các khoảng trống sớm nhất trước hạn; việc dài được chia theo khoảng trống (khung giờ dài nhất 3 giờ).
   4. Việc ưu tiên cao không kịp hạn: dời việc ưu tiên thấp hơn (đang chiếm chỗ trước hạn đó) ra sau, rồi xếp lại.
   5. Việc chưa có thời lượng thì không xếp: thuật toán không tự đoán thời gian. */

const toT = (day, s) => { const [h, m] = s.split(':').map(Number); return new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m); };
function busyOn(profile, day) {
  return profile.busy
    .filter(b => b.on !== false && (b.days ? b.days.includes(day.getDay()) : b.date[0] === day.getMonth() + 1 && b.date[1] === day.getDate()))
    .map(b => ({ s: +toT(day, b.from), e: +toT(day, b.to), b }));
}
function freeSlots(profile) {
  const out = [];
  for (const day of DAYS) {
    const busy = busyOn(profile, day);
    for (const w of profile.windows) {
      if (w.on === false || !w.days.includes(day.getDay())) continue;
      let parts = [{ s: +toT(day, w.from), e: +toT(day, w.to) }];
      for (const b of busy) parts = parts.flatMap(p => (b.e <= p.s || b.s >= p.e ? [p] : [{ s: p.s, e: b.s }, { s: b.e, e: p.e }].filter(x => x.e > x.s)));
      for (const p of parts) { const s = Math.max(p.s, +NOW); if (p.e - s >= 15 * MIN) out.push({ s, e: p.e, w }); }
    }
  }
  return out.sort((a, b) => a.s - b.s);
}
const dlv = t => (t.deadline ? +t.deadline : 8.64e15);
function placeAll(order, profile) {
  const slots = freeSlots(profile);
  const blocks = [], late = [], unplaced = [], nodur = [];
  for (const t of order) {
    if (!t.dur) { nodur.push(t.id); continue; }
    let rem = t.dur * MIN;
    const dl = t.deadline ? +t.deadline : +END;
    const parts = [];
    for (const sl of slots) {
      if (rem <= 0 || sl.s >= dl) break;
      const len = Math.min(sl.e, dl) - sl.s;
      if (len < 15 * MIN) continue;
      const chunk = Math.min(rem, len);
      if (chunk < rem && (chunk < 30 * MIN || t.dur <= 60)) continue; // không cắt vụn: khối tối thiểu 30 phút, việc ≤ 1 giờ làm một lần
      parts.push({ id: t.id, s: sl.s, e: sl.s + chunk, w: sl.w });
      sl.s += chunk; rem -= chunk;
    }
    parts.forEach((p, i) => { p.part = i + 1; p.of = parts.length; });
    blocks.push(...parts);
    if (rem > 0) (t.deadline ? late : unplaced).push({ id: t.id, short: Math.round(rem / MIN) });
  }
  return { blocks, late, unplaced, nodur };
}
function schedule(tasks, profile) {
  const act = tasks.filter(t => !t.removed);
  const byId = Object.fromEntries(act.map(t => [t.id, t]));
  let order = [...act].sort((a, b) => dlv(a) - dlv(b) || b.pri - a.pri || (a.dur || 0) - (b.dur || 0));
  let r = placeAll(order, profile);
  let moves = [];
  const tried = new Set();
  for (let guard = 0; guard < 10; guard++) {
    const L = r.late.map(l => byId[l.id]).filter(t => !tried.has(t.id)).sort((a, b) => b.pri - a.pri)[0];
    if (!L) break;
    tried.add(L.id);
    // Thử dời lần lượt các việc ưu tiên thấp hơn đang chiếm chỗ trước hạn của L.
    // Chỉ giữ lại việc dời nếu cuối cùng L kịp hạn; nếu không thì hoàn lại, không hy sinh việc khác vô ích.
    const snap = { order, moves, r };
    const used = new Set(r.blocks.filter(b => b.s < dlv(L)).map(b => b.id));
    const victims = order
      .filter(t => t.pri < L.pri && !t.keep && used.has(t.id) && !moves.some(m => m.victim === t.id))
      .sort((a, b) => a.pri - b.pri || dlv(b) - dlv(a));
    let fixed = false;
    for (const v of victims) {
      order = [...order.filter(t => t !== v), v];
      moves = [...moves, { victim: v.id, for: L.id }];
      r = placeAll(order, profile);
      if (!r.late.some(l => l.id === L.id)) { fixed = true; break; }
    }
    if (!fixed) ({ order, moves, r } = snap);
  }
  return { ...r, moves };
}

/* ---------- Đo đạc cho người điều phối (chỉ lưu trên máy này) ---------- */
const MKEY = 'gn03924-metrics';
const readMetrics = () => { try { return JSON.parse(localStorage.getItem(MKEY) || '{}'); } catch { return {}; } };
const saveMetric = (p, m) => { try { const all = readMetrics(); all[p] = m; localStorage.setItem(MKEY, JSON.stringify(all)); } catch { /* bỏ qua */ } };
const clearMetrics = () => { try { localStorage.removeItem(MKEY); } catch { /* bỏ qua */ } };

/* ---------- Điều hướng: thứ tự thử P1/P2/P3 qua URL ---------- */
const NAMES = { 1: 'Tự chuyển ghi chú thành việc, máy xếp lịch', 2: 'AI lập nháp, bạn duyệt', 3: 'AI tự theo dõi, hỏi khi không chắc (có chế độ nhóm)' };
function nav() {
  const q = new URLSearchParams(location.search);
  const o = /^[123]{3}$/.test(q.get('o') || '') ? q.get('o') : '123';
  const i = Math.min(2, Math.max(0, Number(q.get('i')) || 0));
  return { o, i, nextHref: i < 2 ? `p${o[i + 1]}.html?o=${o}&i=${i + 1}` : null, pos: `Cách ${i + 1}/3` };
}

function profileView(P, mode) {
  // mode 'form' (P1, người tự điền) hoặc 'ai' (P2, P3: AI đọc từ mô tả tự do)
  const chip = (x, kind) => `<button class="chip ${x.on === false ? 'off' : 'on'}" data-a="ptog" data-k="${kind}" data-id="${x.id}" aria-pressed="${x.on !== false}">${esc(x.label)}${x.date ? '' : ''}${kind === 'busy' ? `${x.days ? ' · ' + x.days.map(d => WD[d]).join(', ') : ''} ${x.from}–${x.to}` : ''}</button>`;
  const ev = x => mode === 'ai' ? `<div class="why">Từ câu: "${esc(PROFILE_TEXT[x.src])}"${x.guess ? ` · <b style="color:var(--warn)">AI đoán:</b> ${esc(x.guess)}` : ''}</div>` : '';
  return `<div class="card stack">
  <h2>${mode === 'ai' ? 'AI hiểu mô tả của bạn như sau' : 'Khung giờ bạn đã khai báo'}</h2>
  ${mode === 'ai' ? `<details><summary>Mô tả bạn đã nhập (system prompt)</summary><p class="mute">${PROFILE_TEXT.map(esc).join('<br>')}</p></details>
  <p class="mute">Bấm vào một mục để bật/tắt nếu AI hiểu sai. Kế hoạch chỉ dùng các mục đang bật.</p>`
    : `<p class="mute">Bạn đã điền sẵn biểu mẫu này khi cài extension. Không có AI đọc mô tả. Bấm để bật/tắt.</p>`}
  <div><b>Khung giờ làm bài</b><div class="stack" style="margin-top:6px">${P.profile.windows.map(w => `<div>${chip(w, 'win')}${ev(w)}</div>`).join('')}</div></div>
  <div><b>Lịch bận cố định</b><div class="stack" style="margin-top:6px">${P.profile.busy.map(b => `<div>${chip(b, 'busy')}${b.date ? ` <span class="mute">${b.date[1]}/${b.date[0]}</span>` : ''}${ev(b)}</div>`).join('')}</div></div>
  </div>`;
}
function profileAct(P, a, el) {
  if (a !== 'ptog') return false;
  const list = el.dataset.k === 'win' ? P.profile.windows : P.profile.busy;
  const x = list.find(v => v.id === el.dataset.id); x.on = x.on === false; P.m.edits++;
  return true;
}

const noteSrc = id => { const n = noteById(id); return `<div class="src"><span class="tag">Ghi chú của bạn</span> <span class="mute">${esc(n.at)}</span><br>"${esc(n.text)}"</div>`; };
const durSel = (id, v, attr = 'dur') => `<select data-f="${attr}" data-id="${id}" aria-label="Thời lượng"><option value="">Chưa có</option>${DURS.map(d => `<option value="${d}"${d === v ? ' selected' : ''}>${fmtDur(d)}</option>`).join('')}</select>`;
const priSel = (id, v) => `<select data-f="pri" data-id="${id}" aria-label="Ưu tiên">${[3, 2, 1].map(p => `<option value="${p}"${p === v ? ' selected' : ''}>${PRI[p]}</option>`).join('')}</select>`;
function dlSel(id, dl) {
  const key = dl ? `${dl.getMonth() + 1}-${dl.getDate()}` : '';
  const tm = dl ? hm(dl) : '23:59';
  return `<span class="dl"><select data-f="dlday" data-id="${id}" aria-label="Ngày hạn"><option value="">Không có hạn</option>${DAYS.map(d => `<option value="${d.getMonth() + 1}-${d.getDate()}"${key === `${d.getMonth() + 1}-${d.getDate()}` ? ' selected' : ''}>${dayLbl(d)}</option>`).join('')}</select>
  <select data-f="dltime" data-id="${id}" aria-label="Giờ hạn"${dl ? '' : ' disabled'}>${[...new Set([...TIMES, tm])].sort().map(t => `<option${t === tm ? ' selected' : ''}>${t}</option>`).join('')}</select></span>`;
}
/* Áp dụng thay đổi từ select/input vào một task. Trả về true nếu đã xử lý. */
function applyField(t, el) {
  const f = el.dataset.f, v = el.value;
  if (f === 'dur') t.dur = v ? Number(v) : null;
  else if (f === 'pri') { t.pri = Number(v); t.priWhy = 'bạn tự đặt'; }
  else if (f === 'title') t.title = v;
  else if (f === 'dlday') { if (!v) t.deadline = null; else { const [m, d] = v.split('-').map(Number); const tm = t.deadline ? hm(t.deadline) : '23:59'; const [h, mi] = tm.split(':').map(Number); t.deadline = D(m, d, h, mi); } t.dlWhy = 'bạn tự đặt'; }
  else if (f === 'dltime') { if (t.deadline) { const [h, mi] = v.split(':').map(Number); t.deadline = D(t.deadline.getMonth() + 1, t.deadline.getDate(), h, mi); t.dlWhy = 'bạn tự đặt'; } }
  else return false;
  return true;
}

function doneView(P) {
  const n = nav(), all = readMetrics();
  const cols = ['giay', 'sua', 'xemLyDo', 'xemNguon', 'khoi', 'khongKip', 'chuaXep', 'daBo'];
  const head = ['Giây', 'Số lần sửa', 'Xem "Vì sao"', 'Xem nguồn', 'Khối đã xếp', 'Không kịp', 'Chưa xếp', 'Đã bỏ'];
  return `<h1>Đã chốt kế hoạch</h1><p class="mute">Giả lập: prototype không xuất sang lịch thật.</p>
  <div class="card"><p>Bạn đã xong Prototype ${P.p}.</p>${n.nextHref ? `<a class="btn pri" style="text-decoration:none;display:inline-block;background:var(--acc);color:var(--accink);font-weight:600" href="${n.nextHref}">Tiếp theo: Prototype ${n.o[n.i + 1]} →</a>` : `<a class="btn" style="text-decoration:none" href="index.html?o=${n.o}&fresh=1">Hoàn tất · Về màn hình đầu cho người tiếp theo</a>`}</div>
  <details style="margin-top:16px"><summary class="mute">Dành cho người điều phối</summary><div class="scroll"><table><thead><tr><th>Prototype</th>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>
  ${['P1', 'P2', 'P3'].filter(k => all[k]).map(k => `<tr><td>${k}</td>${cols.map(c => `<td>${all[k][c]}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="9">Chưa có số liệu.</td></tr>'}</tbody></table></div>
  <p class="mute">Đủ việc / đúng hạn chấm tay theo bảng đáp án trong prototype/03924/README.md.</p></details>`;
}
