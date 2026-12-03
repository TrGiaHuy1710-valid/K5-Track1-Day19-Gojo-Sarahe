'use strict';
/* GhiNhanh: một giao diện kiểu Microsoft To Do (sidebar · danh sách · chi tiết) dùng chung cho 3 prototype.
   Chỉ khác ở CƠ CHẾ biến ghi chú và chat nhóm thành việc (MODE):
   1 = không AI: người tự chuyển ghi chú/tin nhắn thành việc, luật cứng cho hạn và ưu tiên.
   2 = AI lập nháp khi người bấm; người Giữ/Bỏ từng việc.
   3 = AI tự chạy: tự thêm việc chắc chắn, đưa việc không chắc vào "Cần xác nhận"; chế độ nhóm đọc Zalo/Discord.
   Lịch tuần = việc cá nhân + việc team thuộc vai trò của bạn, đã đủ thông tin (có thời lượng). */

const MODE = Number(window.MODE) || 1;
/* Giao diện: mặc định sáng; người dùng có thể chuyển tối, lựa chọn nhớ trên máy này. */
const THEME_KEY = 'gn-theme';
let THEME = 'light';
try { THEME = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; } catch { /* bỏ qua */ }
document.documentElement.dataset.theme = THEME;
const IC = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  star: '<path d="M12 3.2l2.7 5.6 6.1.8-4.4 4.3 1.1 6.1L12 17.1 6.5 20l1.1-6.1-4.4-4.3 6.1-.8z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2.4.6 4 2.3 4 5.2"/>',
  cal: '<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  idc: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.5 16.5c.6-1.6 1.9-2.4 3.5-2.4s2.9.8 3.5 2.4M14.5 10h4M14.5 13.5h3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 2.1 2.1.7-2.1.7L19 21l-.7-2.1-2.1-.7 2.1-.7z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  msg: '<path d="M4 5h16v11H9l-5 4z"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;

/* ---------- Trạng thái ---------- */
const S = {
  p: MODE, mode: MODE === 1 ? 'form' : 'ai', view: 'me', sel: null, q: '',
  profile: clone(PROFILE), kw: { hi: 'thi, nộp, BTL, slide, Khôi', lo: 'mua, gọi, sn' },
  notes: NOTES.map(n => ({ ...n, st: 'new' })), tasks: [], teamFilter: 'mine',
  aiMe: false, aiTeam: false, grp: { st: MODE === 3 ? 'ask' : 'none', paused: false, informed: false },
  toast: null, confirm: false, finished: false, whyOpen: false, armed: false, log: [],
  m: { t0: Date.now(), edits: 0, why: 0, src: 0 },
};
const nv = nav();
let seq = 0;
const mk = o => ({ id: 'x' + (++seq), scope: 'me', assignee: ME, title: '', deadline: null, dlWhy: '', dur: null, durWhy: '', pri: 2, priWhy: '', conf: '', st: 'active', by: 'user', star: false, done: false, at: 'vừa ghi', notes: [], msgs: [], ...o });
const T = id => S.tasks.find(t => t.id === id);
const srcHTML = t => (t.notes || []).map(noteSrc).join('') + (t.msgs || []).map(msgSrc).join('');
const logAdd = s => S.log.unshift(['vừa xong', s]);

/* Luật cứng (P1): chỉ đọc hạn khi có ngày dạng d/m; ưu tiên theo từ khoá người đặt. */
function ruleDeadline(text) {
  const d = text.match(/(\d{1,2})\/(\d{1,2})/); if (!d) return null;
  const h = text.match(/(\d{1,2})h(\d{2})?/);
  return D(Number(d[2]), Number(d[1]), h ? Number(h[1]) : 23, h ? Number(h[2] || 0) : 59);
}
function rulePri(text) {
  const has = list => list.split(',').map(s => s.trim()).filter(Boolean).find(k => text.toLowerCase().includes(k.toLowerCase()));
  const hi = has(S.kw.hi); if (hi) return [3, `khớp từ khoá "${hi}" của bạn`];
  const lo = has(S.kw.lo); if (lo) return [1, `khớp từ khoá "${lo}" của bạn`];
  return [2, 'không khớp từ khoá nào'];
}

/* ---------- Cơ chế theo MODE ---------- */
function noteToTaskManual(n) {
  const dl = ruleDeadline(n.text), [p, w] = rulePri(n.text);
  n.st = 'task';
  const t = mk({ id: n.id, title: n.text, at: n.at, notes: [n.id], deadline: dl, dlWhy: dl ? 'đọc từ ngày giờ ghi trong ghi chú' : '', pri: p, priWhy: w, by: 'user' });
  S.tasks.push(t); return t;
}
function aiPersonal(stFor) {
  for (const n of S.notes) {
    if (n.st !== 'new') continue;
    const a = AI[n.id];
    if (a.kind !== 'task') { n.st = 'archived'; n.aiWhy = a.why; continue; }
    n.st = 'task';
    const t = mk({ ...a, id: n.id, at: n.at, notes: [n.id], by: 'ai', deadline: a.deadline || null });
    t.st = stFor(t);
    if (t.st === 'pending') t.reason = a.ask || (a.conf === 'thấp' ? `AI không chắc thời lượng (${a.durWhy}). Bạn xác nhận hoặc chọn lại.` : 'AI không chắc.');
    if (n.id === 'n5') t.dlGuess = true;
    S.tasks.push(t);
  }
}
function aiTeam(stFor) {
  for (const a of TEAM_AI) {
    const t = mk({ ...a, scope: 'team', by: 'ai', at: msg(a.msgs[0])[2], deadline: a.deadline || null });
    t.st = stFor(t);
    if (t.st === 'pending') t.reason = a.why;
    S.tasks.push(t);
  }
}
const autoSt = t => (t.conf === 'cao' || t.conf === 'trung bình') && t.dur != null || (t.scope === 'team' && !isMine(t.assignee) && !t.unassigned) ? 'active' : 'pending';
function p3Connect() {
  S.grp.st = 'on';
  aiTeam(t => t.unassigned || t.id === 't6' ? 'pending' : 'active');
  S.tasks.filter(t => t.scope === 'team' && t.st === 'active').forEach(t => { t.by = 'auto'; });
  const n9 = T('n9');
  if (n9 && n9.st === 'active') { n9.st = 'pending'; n9.kind2 = 'urgent'; n9.msgs = [5, 28]; n9.reason = TEAM_AI[1].why + ' Buổi họp 9h sáng nay (Discord #28) đã qua.'; }
  S.log.unshift(['T6 27/11 16:45', 'Cập nhật hạn "Viết tài liệu API" của Lan: 2/12 → 4/12 (Zalo #22).'], ['T2 23/11 09:05', 'Gộp tin Discord #2 "slide demo" với ghi chú của bạn.'], ['vừa xong', 'Kết nối Discord #general và Zalo "Nhóm dự án". Đọc 30 tin từ 23/11.']);
}
function p3Disconnect() {
  S.tasks = S.tasks.filter(t => t.scope !== 'team' || t.by === 'user');
  const n9 = T('n9'); if (n9 && n9.kind2 === 'urgent') { n9.kind2 = null; n9.msgs = []; if (n9.st === 'pending') { n9.st = 'active'; n9.reason = ''; } }
  S.grp = { ...S.grp, st: 'off', paused: false };
  logAdd('Bạn ngắt kết nối nhóm. Đã xoá các việc chỉ đến từ tin nhóm.');
}
if (MODE === 3) {
  aiPersonal(t => autoSt(t));
  S.tasks.forEach(t => { if (t.st === 'active') t.by = 'auto'; });
  S.log.push(...NOTES.filter(n => T(n.id) && T(n.id).st === 'active').map(n => [n.at, `Tự thêm "${T(n.id).title}".`]));
}

/* ---------- Lịch ---------- */
const forCal = () => S.tasks.filter(t => t.st === 'active' && !t.done && (t.scope === 'me' || isMine(t.assignee))
  && !(t.dupOf && S.tasks.some(x => x.id === t.dupOf && ['active', 'draft', 'pending'].includes(x.st))));
const plan = () => schedule(forCal(), S.profile);
function whyLines(b, t) {
  const w = b.w;
  return [
    t.deadline ? `Hạn ${fmtDL(t.deadline)}${t.dlWhy ? ` (${t.dlWhy})` : ''}. Việc hạn sớm được xếp trước.` : 'Không có hạn: xếp sau các việc có hạn, vào chỗ còn trống.',
    `Ưu tiên ${PRI[t.pri]}${t.priWhy ? ` (${t.priWhy})` : ''}.`,
    `Thời lượng ${fmtDur(t.dur)}${t.durWhy ? ` (${t.durWhy})` : ''}${b.of > 1 ? `, chia ${b.of} phần theo các khoảng trống` : ''}.`,
    S.mode === 'form' ? `Khoảng trống sớm nhất còn lại trong khung "${w.label}" bạn đã khai báo.` : `Khoảng trống sớm nhất còn lại trong khung "${w.label}", từ câu "${PROFILE_TEXT[w.src]}"${w.guess ? ' (giờ cụ thể là AI đoán)' : ''}.`,
  ];
}

/* ---------- Hiển thị ---------- */
const listName = t => t.scope === 'team' ? `Team · ${t.assignee || 'chưa ai nhận'}` : 'Cá nhân';
const endToday = D(11, 30, 23, 59);
function rowHTML(t) {
  const overdue = t.deadline && t.deadline < NOW, today = t.deadline && t.deadline <= endToday;
  const tags = [];
  if (t.st === 'draft') tags.push('<span class="tag ai">Nháp AI</span>');
  if (t.st === 'pending') tags.push('<span class="tag w">Cần bạn xác nhận</span>');
  if (t.by === 'auto' && t.st === 'active') tags.push('<span class="tag ai">AI tự thêm</span>');
  if (t.dlGuess) tags.push('<span class="tag w">hạn đoán</span>');
  if (t.change) tags.push('<span class="tag w">hạn đã đổi</span>');
  if (t.dupOf && T(t.dupOf)) tags.push('<span class="tag">trùng ghi chú</span>');
  if (t.st === 'rejected') tags.push('<span class="tag">đã bỏ</span>');
  const meta = [
    `<span${t.scope === 'team' ? ' class="tag team"' : ''}>${esc(listName(t))}</span>`,
    t.deadline ? `<span class="${overdue || today ? 'late' : ''}">${overdue ? 'Quá hạn ' : today ? 'Hôm nay ' : ''}${fmtDL(t.deadline)}</span>` : '<span>không có hạn</span>',
    `<span>${t.dur ? fmtDur(t.dur) : 'chưa có thời lượng'}</span>`,
    `<span class="tag${t.pri === 3 ? ' w' : ''}">${PRI[t.pri]}</span>`, ...tags,
  ];
  const inline = t.st === 'draft' ? `<span class="acts"><button class="sm" data-a="keep" data-id="${t.id}">Giữ</button><button class="sm" data-a="rej" data-id="${t.id}">Bỏ</button></span>`
    : t.st === 'rejected' ? `<span class="acts"><button class="sm" data-a="unrej" data-id="${t.id}">Hoàn tác</button></span>` : '';
  return `<div class="trow${S.sel === t.id ? ' sel' : ''}${t.st === 'draft' ? ' draft' : ''}${t.st === 'pending' ? ' pend' : ''}${t.done ? ' done' : ''}">
  <button class="ibtn" data-a="done" data-id="${t.id}" aria-label="${t.done ? 'Bỏ đánh dấu xong' : 'Đánh dấu xong'}: ${esc(t.title)}"${t.st !== 'active' ? ' disabled' : ''}><span class="circle${t.done ? ' ok' : ''}">${t.done ? icon('check') : ''}</span></button>
  <button class="tbody" data-a="open" data-id="${t.id}"><span class="tt">${esc(t.title)}</span><span class="meta">${meta.join('')}</span></button>
  ${inline}
  <button class="ibtn${t.star ? ' on' : ''}" data-a="star" data-id="${t.id}" aria-pressed="${t.star}" aria-label="Quan trọng: ${esc(t.title)}">${icon('star', t.star ? 'fill' : '')}</button></div>`;
}
const listHTML = arr => arr.length ? `<div class="list">${arr.map(rowHTML).join('')}</div>` : '<p class="empty">Trống.</p>';
const byDl = (a, b) => dlv(a) - dlv(b) || b.pri - a.pri;
const matchQ = t => !S.q || t.title.toLowerCase().includes(S.q.toLowerCase());
const sec = (title, body, open = true, cls = '') => `<details class="sec ${cls}"${open ? ' open' : ''}><summary>${title}</summary>${body}</details>`;

function viewMe() {
  const mine = S.tasks.filter(t => t.scope === 'me' && matchQ(t));
  const newNotes = S.notes.filter(n => n.st === 'new'), arch = S.notes.filter(n => n.st === 'archived');
  let top = '';
  if (MODE === 1 && newNotes.length) top = sec(`Ghi chú chưa xử lý (${newNotes.length})`, `<p class="mute">Không có AI. Bạn chọn ghi chú nào là việc; hạn chỉ tự điền khi ghi chú có ngày dạng 3/12, ưu tiên theo từ khoá trong Hồ sơ.</p><div class="list">${newNotes.map(n => `<div class="msgrow"><div class="b"><b>${esc(n.text)}</b><div class="mute">${esc(n.at)}</div></div><span class="acts"><button class="sm pri" data-a="n2t" data-id="${n.id}">Thành việc</button><button class="sm" data-a="narch" data-id="${n.id}">Không phải việc</button></span></div>`).join('')}</div>`);
  if (MODE === 2 && !S.aiMe) top = `<div class="banner"><span>${icon('spark')} AI sẽ đọc ${newNotes.length} ghi chú cùng mô tả của bạn, tách việc, đoán hạn, gợi ý ưu tiên và thời lượng. AI <b>không biết</b> bạn làm nhanh hay chậm: không có căn cứ thì AI hỏi. Kết quả là <b>nháp</b>.</span><button class="pri" data-a="aime">${icon('spark')} AI đọc ghi chú</button></div>`;
  if (MODE === 3) top = `<div class="banner"><span>${icon('spark')} AI đã tự xử lý ${NOTES.length} ghi chú: thêm ${S.tasks.filter(t => t.scope === 'me' && t.by === 'auto').length} việc, hỏi bạn ${S.tasks.filter(t => t.scope === 'me' && t.st === 'pending').length}, bỏ qua ${arch.length}. Việc AI tự thêm có thể sai: mở từng việc để xem lý do, hoặc bấm Bỏ.</span></div>`;
  const drafts = mine.filter(t => t.st === 'draft'), pend = mine.filter(t => t.st === 'pending');
  const act = mine.filter(t => t.st === 'active' && !t.done).sort(byDl), done = mine.filter(t => t.done), rej = mine.filter(t => t.st === 'rejected');
  return `<div class="mhead"><div><h1>Cá nhân</h1><div class="sub">Việc bạn tự ghi nhanh trong tuần</div></div></div>
  ${top}
  ${drafts.length ? sec(`Bản nháp AI (${drafts.length}) · bấm Giữ hoặc Bỏ từng việc`, listHTML(drafts.sort(byDl))) : ''}
  ${pend.length ? sec(`Cần bạn xác nhận (${pend.length})`, listHTML(pend)) : ''}
  ${sec(`Việc (${act.length})`, listHTML(act))}
  ${arch.length ? sec(`${MODE === 1 ? 'Bạn đánh dấu không phải việc' : 'AI cho là không phải việc'} (${arch.length})`, `<div class="list">${arch.map(n => `<div class="msgrow"><div class="b">${esc(n.text)}${n.aiWhy ? `<div class="why">AI: ${esc(n.aiWhy)}</div>` : ''}</div><button class="sm" data-a="nrest" data-id="${n.id}">Thành việc</button></div>`).join('')}</div>`, false) : ''}
  ${rej.length ? sec(`Đã bỏ (${rej.length})`, listHTML(rej), false) : ''}
  ${done.length ? sec(`Đã xong (${done.length})`, listHTML(done), false) : ''}`;
}

function viewTeam() {
  const all = S.tasks.filter(t => t.scope === 'team' && matchQ(t));
  const f = S.teamFilter;
  const vis = all.filter(t => f === 'all' || (f === 'mine' ? isMine(t.assignee) || (!t.assignee && ROLE === 'Điều phối') : !t.assignee));
  const chips = [['mine', 'Việc của tôi'], ['unassigned', 'Chưa ai nhận'], ['all', 'Tất cả']].map(([k, l]) => `<button class="chip${f === k ? ' on' : ''}" data-a="tf" data-k="${k}" aria-pressed="${f === k}">${l}</button>`).join('');
  let top = '';
  if (MODE === 2 && !S.aiTeam) top = `<div class="banner"><span>${icon('spark')} AI sẽ đọc 30 tin trong ${CH.D} và ${CH.Z}, tìm việc được giao, hạn, người nhận, gộp tin trùng giữa 2 kênh. Kết quả là <b>nháp</b>. AI không gửi gì cho ai.</span><button class="pri" data-a="aiteam">${icon('spark')} AI gom việc từ chat</button></div>`;
  if (MODE === 3 && S.grp.st === 'ask') top = `<div class="dcard stack"><h2>Bật chế độ nhóm?</h2>
    <p>GhiNhanh sẽ đọc ${CH.D} và ${CH.Z} từ 23/11 và tin mới, <b>tự thêm</b> việc chắc chắn, <b>hỏi bạn</b> khi thiếu hạn, thiếu người nhận hoặc không chắc. AI <b>không gửi</b> gì cho mentor hay nhóm nếu bạn chưa bấm. Tạm dừng hoặc ngắt kết nối lúc nào cũng được.</p>
    <div class="flag"><b>Tin của người khác:</b> AI đọc cả tin của mentor và các bạn.<label class="row" style="margin-top:6px"><input type="checkbox" data-a="inform"${S.grp.informed ? ' checked' : ''}> Mình đã báo cho nhóm là mình dùng công cụ này</label></div>
    <div class="row"><button class="pri" data-a="gconn">Kết nối 2 kênh (giả lập)</button><button data-a="gskip">Không, tự thêm việc team bằng tay</button></div></div>`;
  if (MODE === 3 && S.grp.st === 'on') top = `<div class="banner${S.grp.paused ? ' paused' : ''}"><span>${S.grp.paused ? '<b>Đã tạm dừng.</b> AI không đọc thêm tin mới.' : `<b>AI đang theo dõi</b> ${CH.D} và ${CH.Z}.`}</span><span class="row"><button class="sm" data-a="gpause">${S.grp.paused ? 'Tiếp tục' : 'Tạm dừng'}</button><button class="sm" data-a="gdisc">Ngắt kết nối</button></span></div>`;
  if (MODE === 3 && S.grp.st === 'off') top = `<div class="banner paused"><span>Chế độ nhóm đang tắt. Bạn tự thêm việc team ở thanh dưới.</span><button class="sm" data-a="gask">Bật lại</button></div>`;
  const drafts = vis.filter(t => t.st === 'draft'), pend = vis.filter(t => t.st === 'pending'), act = vis.filter(t => t.st === 'active' && !t.done).sort(byDl), rej = vis.filter(t => t.st === 'rejected'), done = vis.filter(t => t.done);
  const chat = MODE === 1 ? sec(`Tin nhắn nhóm (${CHAT.length})`, `<p class="mute">Không có AI. Đọc tin và bấm "Tạo việc" cho tin nào là việc; điền người nhận, hạn và thời lượng ở khung chi tiết.</p><div class="list">${CHAT.map(m => `<div class="msgrow"><div class="b"><span class="tag">${CH[m[1]]}</span> <b>${esc(m[3])}</b> <span class="mute">${esc(m[2])}</span><br>${esc(m[4])}</div><button class="sm" data-a="m2t" data-id="${m[0]}"${S.tasks.some(t => t.msgs.includes(m[0])) ? ' disabled' : ''}>${S.tasks.some(t => t.msgs.includes(m[0])) ? 'Đã tạo' : 'Tạo việc'}</button></div>`).join('')}</div>`, true)
    : (MODE === 2 && S.aiTeam) || (MODE === 3 && S.grp.st === 'on') ? sec(`Tin AI bỏ qua (${TEAM_SKIP.length})`, `<div class="list">${TEAM_SKIP.map(([id, why]) => `<div class="msgrow"><div class="b">${msgSrc(id)}<div class="why">AI: ${esc(why)}</div></div></div>`).join('')}</div>`, false) : '';
  const log = MODE === 3 && S.log.length ? sec(`Nhật ký thay đổi của AI (${S.log.length})`, `<div class="list">${S.log.map(l => `<div class="msgrow"><div class="b"><span class="mute">${esc(l[0])}</span> ${esc(l[1])}</div></div>`).join('')}</div>`, false) : '';
  return `<div class="mhead"><div><h1>Team</h1><div class="sub">Nhóm dự án 4 người · mentor anh Khôi · vai trò của bạn: <b>${ROLE}</b></div></div><div class="chiprow" role="group" aria-label="Lọc việc team">${chips}</div></div>
  ${top}
  ${drafts.length ? sec(`Bản nháp AI (${drafts.length}) · bấm Giữ hoặc Bỏ từng việc`, listHTML(drafts.sort(byDl))) : ''}
  ${pend.length ? sec(`Cần bạn xác nhận (${pend.length})`, listHTML(pend)) : ''}
  ${sec(`Việc team (${act.length})${f === 'mine' ? ' · của bạn và chưa ai nhận' : ''}`, listHTML(act))}
  ${rej.length ? sec(`Đã bỏ (${rej.length})`, listHTML(rej), false) : ''}
  ${done.length ? sec(`Đã xong (${done.length})`, listHTML(done), false) : ''}
  ${chat}${log}`;
}

function viewToday() {
  const r = plan();
  const todayBlocks = r.blocks.filter(b => new Date(b.s).toDateString() === NOW.toDateString()).sort((a, b) => a.s - b.s);
  const due = S.tasks.filter(t => t.st === 'active' && !t.done && t.deadline && t.deadline <= endToday && (t.scope === 'me' || isMine(t.assignee) || !t.assignee)).sort(byDl);
  const waiting = S.tasks.filter(t => ['draft', 'pending'].includes(t.st)).length + S.notes.filter(n => n.st === 'new').length;
  return `<div class="mhead"><div><h1>Hôm nay</h1><div class="sub">Thứ Hai, 30 tháng 11 · bây giờ là 12:00</div></div></div>
  ${waiting ? `<div class="banner"><span><b>${waiting}</b> mục còn chờ bạn xử lý (ghi chú chưa xử lý, nháp AI hoặc cần xác nhận). Chúng chưa được xếp lịch.</span><span class="row"><button class="sm" data-a="go" data-v="me">Cá nhân</button><button class="sm" data-a="go" data-v="team">Team</button></span></div>` : ''}
  ${sec(`Lịch hôm nay (${todayBlocks.length})`, todayBlocks.length ? `<div class="list">${todayBlocks.map(b => { const t = T(b.id); return `<div class="trow"><span class="tm" style="padding:0 10px;font-weight:600;white-space:nowrap">${hm(new Date(b.s))}–${hm(new Date(b.e))}</span><button class="tbody" data-a="open" data-id="${t.id}"><span class="tt">${esc(t.title)}</span><span class="meta"><span${t.scope === 'team' ? ' class="tag team"' : ''}>${esc(listName(t))}</span></span></button></div>`; }).join('')}</div>` : '<p class="empty">Chưa có khối nào hôm nay.</p>')}
  ${sec(`Đến hạn hôm nay hoặc quá hạn (${due.length})`, listHTML(due))}`;
}

function viewStar() {
  const arr = S.tasks.filter(t => t.star && matchQ(t)).sort(byDl);
  return `<div class="mhead"><div><h1>Quan trọng</h1><div class="sub">Việc gắn sao được xếp ưu tiên Cao</div></div></div>${listHTML(arr)}`;
}

function viewProfile() {
  return `<div class="mhead"><div><h1>Hồ sơ của tôi</h1><div class="sub">${ME} · ${ROLE} nhóm dự án</div></div></div>
  ${S.mode === 'ai' ? `<div class="dcard"><h2>Mô tả bản thân (system prompt)</h2><p class="mute">AI dùng đoạn này để hiểu lịch và ưu tiên của bạn.</p><p>${PROFILE_TEXT.map(esc).join('<br>')}</p></div>` : ''}
  <div style="margin-top:14px">${profileView(S, S.mode)}</div>
  ${MODE === 1 ? `<div class="dcard stack" style="margin-top:14px"><h2>Từ khoá ưu tiên</h2>
    <label class="f">Có các từ này → ưu tiên Cao<input type="text" data-k="hi" value="${esc(S.kw.hi)}"></label>
    <label class="f">Có các từ này → ưu tiên Thấp<input type="text" data-k="lo" value="${esc(S.kw.lo)}"></label>
    <p class="mute">Áp dụng cho việc tạo mới. Không khớp từ nào → Trung bình.</p></div>` : ''}`;
}

function viewCal() {
  const r = plan();
  const HH = 56, H0 = 7, H1 = 23;
  const pos = ms => { const d = new Date(ms); return ((d.getHours() + d.getMinutes() / 60) - H0) * HH; };
  const issues = [];
  for (const l of r.late) {
    const t = T(l.id), mv = r.moves.find(m => m.victim === t.id);
    issues.push(`<div class="dcard"><div class="row between"><b>${esc(t.title)}</b><span class="tag w">Không kịp hạn</span></div>
    <div class="flag"><b>Thiếu ${fmtDur(l.short)}</b> trước hạn ${fmtDL(t.deadline)}.${mv ? ` Đã dời ra sau để nhường chỗ cho <b>${esc(T(mv.for).title)}</b> (ưu tiên ${PRI[T(mv.for).pri]}).` : ' Không còn khoảng trống nào trước hạn.'}</div>
    <div class="row">Thời lượng ${durSel(t.id, t.dur)}${mv ? `<button class="sm" data-a="pkeep" data-id="${t.id}">Giữ việc này đúng hạn</button>` : ''}${t.keep ? `<button class="sm" data-a="punkeep" data-id="${t.id}">Bỏ giữ</button>` : ''}<button class="sm" data-a="open" data-id="${t.id}">Mở</button></div></div>`);
  }
  for (const id of r.nodur) { const t = T(id); issues.push(`<div class="dcard"><div class="row between"><b>${esc(t.title)}</b><span class="tag w">Chưa có thời lượng</span></div><p class="mute">Thuật toán không tự đoán bạn cần bao lâu.</p><div class="row">Thời lượng ${durSel(t.id, t.dur)}<button class="sm" data-a="open" data-id="${t.id}">Mở</button></div></div>`); }
  for (const u of r.unplaced) { const t = T(u.id); issues.push(`<div class="dcard"><b>${esc(t.title)}</b><div class="flag"><b>Hết chỗ trong tuần:</b> thiếu ${fmtDur(u.short)}.</div></div>`); }
  const kept = S.tasks.filter(t => t.keep).map(t => `<span class="tag">Đang giữ đúng hạn: ${esc(t.title)}</span>`).join(' ');
  const waiting = S.tasks.filter(t => ['draft', 'pending'].includes(t.st)).length + S.notes.filter(n => n.st === 'new').length;
  const cols = DAYS.map(day => {
    const busy = busyOn(S.profile, day).map(x => `<div class="blk2 busy" style="top:${pos(x.s)}px;height:${pos(x.e) - pos(x.s)}px">${esc(x.b.label)}</div>`).join('');
    const bl = r.blocks.filter(b => new Date(b.s).toDateString() === day.toDateString()).map(b => { const t = T(b.id); const h = pos(b.e) - pos(b.s) - 2; return `<button class="blk2 ${t.scope}${h < 34 ? ' tiny' : ''}${S.sel === t.id ? ' selb' : ''}" style="top:${pos(b.s) + 1}px;height:${h}px" data-a="open" data-id="${t.id}" aria-label="${esc(t.title)}, ${hm(new Date(b.s))} đến ${hm(new Date(b.e))}"><b>${esc(t.title)}</b><span class="t">${hm(new Date(b.s))}–${hm(new Date(b.e))}</span></button>`; }).join('');
    return `<div class="col" style="height:${(H1 - H0) * HH}px">${busy}${bl}</div>`;
  }).join('');
  const hours = Array.from({ length: H1 - H0 - 1 }, (_, i) => `<span class="hr" style="top:${(i + 1) * HH}px">${H0 + i + 1}h</span>`).join('');
  const agenda = DAYS.map(day => {
    const items = [...busyOn(S.profile, day).map(x => ({ s: x.s, e: x.e, busy: x.b.label })), ...r.blocks.filter(b => new Date(b.s).toDateString() === day.toDateString())].sort((a, b) => a.s - b.s);
    if (!items.length) return '';
    return `<div class="day"><h3>${dayLbl(day)}</h3>${items.map(b => b.busy ? `<div class="blk busy"><span class="tm">${hm(new Date(b.s))}–${hm(new Date(b.e))}</span><span>Bận: ${esc(b.busy)}</span></div>` : `<div class="blk"><span class="tm">${hm(new Date(b.s))}–${hm(new Date(b.e))}</span><button class="tbody" style="padding:0" data-a="open" data-id="${b.id}"><span class="tt">${esc(T(b.id).title)}</span><span class="meta">${esc(listName(T(b.id)))}</span></button></div>`).join('')}</div>`;
  }).join('');
  return `<div class="mhead"><div><h1>Lịch tuần 30/11–6/12</h1><div class="sub">Việc cá nhân và việc team của bạn (vai trò ${ROLE}), đã đủ thời lượng. Bấm một khối để xem vì sao nó ở đó.</div></div>
  ${S.confirm ? `<span class="row"><span>Xuất ${r.blocks.length} khối sang Google Calendar?</span><button class="pri" data-a="finish">Xuất</button><button data-a="noconfirm">Huỷ</button></span>` : `<button class="pri" data-a="confirm">Chốt kế hoạch</button>`}</div>
  <div class="legend"><span><i class="sw" style="background:var(--src);border-left:3px solid var(--acc)"></i>Cá nhân</span><span><i class="sw" style="background:var(--teambg);border-left:3px solid var(--team)"></i>Team (của bạn)</span><span><i class="sw" style="background:repeating-linear-gradient(135deg,var(--line) 0 3px,transparent 3px 6px);border:1px solid var(--line)"></i>Bận cố định</span>${kept}</div>
  ${waiting ? `<div class="banner" style="margin-top:10px"><span><b>${waiting}</b> mục còn chờ xử lý nên chưa có trên lịch.</span></div>` : ''}
  ${issues.length ? sec(`Chưa lên lịch được (${issues.length})`, `<div class="stack">${issues.join('')}</div>`) : ''}
  <div class="sec cal-desk"><div class="calwrap"><div class="cal" style="--hh:${HH}px"><div class="dh"></div>${DAYS.map(d => `<div class="dh${d.toDateString() === NOW.toDateString() ? ' today' : ''}">${dayLbl(d)}</div>`).join('')}<div class="hrs">${hours}</div>${cols}</div></div></div>
  <div class="sec agenda">${agenda}</div>`;
}

function detailHTML() {
  const t = T(S.sel); if (!t) return '';
  const r = plan(), blocks = r.blocks.filter(b => b.id === t.id).sort((a, b) => a.s - b.s);
  const onCal = forCal().includes(t);
  const asg = t.scope === 'team' ? `<label class="dfield"><span>Người nhận</span><select data-f="assignee" data-id="${t.id}"><option value="">Chưa ai nhận</option>${MEMBERS.map(m => `<option${m === t.assignee ? ' selected' : ''}>${m}</option>`).join('')}</select>${t.unassigned && !t.assignee ? `<span class="why">Bạn là ${ROLE}: hãy giao cho ai đó hoặc tự nhận.</span>` : ''}</label>` : '';
  const ask = t.dur == null && (t.ask || t.st === 'pending') ? `<div class="flag"><b>${S.mode === 'ai' ? 'AI hỏi bạn' : 'Cần bạn nhập'}:</b> ${esc(t.ask || 'bạn cần khoảng bao lâu?')}<div class="chiprow" style="margin-top:6px">${(t.id === 'n4' ? [240, 360, 480] : [60, 240, 480, 720]).map(d => `<button class="chip" data-a="ans" data-id="${t.id}" data-v="${d}">${fmtDur(d)}</button>`).join('')}</div></div>` : '';
  let actions = '';
  if (t.st === 'draft') actions = `<div class="row"><button class="pri" data-a="keep" data-id="${t.id}">Giữ</button><button data-a="rej" data-id="${t.id}">Bỏ</button></div>`;
  if (t.st === 'pending') {
    const main = t.unassigned ? `<button class="pri" data-a="take" data-id="${t.id}">Mình nhận</button>` : t.kind2 === 'urgent' ? `<button class="pri" data-a="urgent" data-id="${t.id}">Đặt hạn hôm nay 23:59</button>` : `<button class="pri" data-a="accept" data-id="${t.id}"${t.dur == null ? ' disabled' : ''}>Đồng ý</button>`;
    actions = `<div class="flag"><b>Vì sao hỏi bạn:</b> ${esc(t.reason || '')}</div><div class="row">${main}<button data-a="rej" data-id="${t.id}">Không phải việc, bỏ</button>${t.q ? `<button data-a="qtog" data-id="${t.id}">${t.qo ? 'Ẩn tin soạn sẵn' : 'Soạn tin hỏi lại'}</button>` : ''}</div>
    ${t.qo ? `<label class="f">AI soạn sẵn, bạn sửa được. Prototype không gửi thật.<textarea data-f="q" data-id="${t.id}">${esc(t.q)}</textarea></label><button class="sm" data-a="qsent" data-id="${t.id}">Đánh dấu đã gửi</button>` : ''}${t.asked ? '<p class="mute">Đã hỏi, đang chờ trả lời.</p>' : ''}`;
  }
  if (t.st === 'active' && t.by === 'auto') actions = `<div class="row"><button data-a="rej" data-id="${t.id}">AI thêm sai, bỏ việc này</button></div>`;
  const why = (label, txt, conf) => txt ? `<span class="why">${S.mode === 'ai' && t.by !== 'user' ? 'AI: ' : ''}${esc(txt)}${conf ? ` · <span class="tag${conf === 'thấp' || conf === 'không đoán' ? ' w' : ''}">độ tin ${esc(conf)}</span>` : ''}</span>` : '';
  const calInfo = blocks.length ? `<div class="dcard"><b>Trên lịch</b>${blocks.map(b => `<div class="meta" style="font-size:14px">${dayLbl(new Date(b.s))} ${hm(new Date(b.s))}–${hm(new Date(b.e))}</div>`).join('')}
    <button class="sm" style="margin-top:8px" data-a="why">${S.whyOpen ? 'Ẩn lý do' : 'Vì sao ở đây?'}</button>${S.whyOpen ? `<div class="src">${whyLines(blocks[0], t).map(esc).join('<br>')}</div>` : ''}</div>`
    : `<div class="dcard mute">${t.done ? 'Đã xong.' : t.st !== 'active' ? 'Chưa lên lịch: việc chưa được chốt.' : t.scope === 'team' && !isMine(t.assignee) ? 'Không lên lịch của bạn: việc của người khác.' : t.dupOf && !onCal ? 'Không lên lịch riêng: trùng với ghi chú của bạn.' : !t.dur ? 'Chưa lên lịch: thiếu thời lượng.' : 'Chưa lên lịch được: xem mục "Chưa lên lịch được" trong Lịch.'}</div>`;
  return `<aside class="detail" aria-label="Chi tiết việc">
  <button class="ibtn dclose" data-a="close" aria-label="Đóng chi tiết">${icon('x')}</button>
  <div class="dcard"><div class="dtitle"><button class="ibtn" data-a="done" data-id="${t.id}" aria-label="Đánh dấu xong"${t.st !== 'active' ? ' disabled' : ''}><span class="circle${t.done ? ' ok' : ''}">${t.done ? icon('check') : ''}</span></button>
    <textarea data-f="title" data-id="${t.id}" aria-label="Tên việc">${esc(t.title)}</textarea>
    <button class="ibtn${t.star ? ' on' : ''}" data-a="star" data-id="${t.id}" aria-pressed="${t.star}" aria-label="Quan trọng">${icon('star', t.star ? 'fill' : '')}</button></div>
    <div class="meta">${t.st === 'draft' ? '<span class="tag ai">Nháp AI</span>' : ''}${t.st === 'pending' ? '<span class="tag w">Cần bạn xác nhận</span>' : ''}${t.by === 'auto' && t.st === 'active' ? '<span class="tag ai">AI tự thêm</span>' : ''}${t.change ? `<span class="tag w">hạn đã đổi: ${esc(t.change)}</span>` : ''}</div>
    ${t.why && S.mode === 'ai' ? `<div class="flag">${esc(t.why)}</div>` : ''}${actions}</div>
  ${ask}
  <div class="dcard">${asg}
    <label class="dfield"><span>Hạn</span>${dlSel(t.id, t.deadline)}${why('Hạn', t.dlWhy)}</label>
    <label class="dfield"><span>Thời lượng</span>${durSel(t.id, t.dur)}${why('Thời lượng', t.durWhy, t.dur != null ? t.conf : '')}</label>
    <label class="dfield"><span>Ưu tiên</span>${priSel(t.id, t.pri)}${why('Ưu tiên', t.priWhy)}</label></div>
  ${calInfo}
  ${srcHTML(t) ? `<details class="dcard"><summary>Nguồn (${(t.notes || []).length + (t.msgs || []).length})</summary>${srcHTML(t)}</details>` : ''}
  <div class="dfoot"><span>${listName(t)} · ghi lúc ${esc(t.at)}</span><button class="ibtn" data-a="del" data-id="${t.id}" aria-label="Xoá việc">${icon('trash')}</button></div></aside>`;
}

const NAV = [['today', 'Hôm nay', 'sun'], ['star', 'Quan trọng', 'star'], ['me', 'Cá nhân', 'user'], ['team', 'Team', 'users'], ['cal', 'Lịch', 'cal'], ['profile', 'Hồ sơ', 'idc']];
function counts() {
  const r = plan();
  return {
    today: r.blocks.filter(b => new Date(b.s).toDateString() === NOW.toDateString()).length,
    star: S.tasks.filter(t => t.star).length,
    me: S.tasks.filter(t => t.scope === 'me' && t.st === 'active' && !t.done).length,
    team: S.tasks.filter(t => t.scope === 'team' && t.st === 'active' && !t.done && isMine(t.assignee)).length,
    cal: r.late.length + r.nodur.length,
    meW: S.tasks.filter(t => t.scope === 'me' && ['draft', 'pending'].includes(t.st)).length + S.notes.filter(n => n.st === 'new').length,
    teamW: S.tasks.filter(t => t.scope === 'team' && ['draft', 'pending'].includes(t.st)).length,
  };
}
function render() {
  const app = document.getElementById('app');
  const scr = { y: scrollY, d: document.querySelector('.detail')?.scrollTop || 0 };
  if (S.finished) { app.innerHTML = `<div class="wrap">${doneView(S)}</div>`; return; }
  const c = counts();
  const cnt = k => k === 'me' && c.meW ? `<span class="cnt w">${c.meW} chờ</span>` : k === 'team' && c.teamW ? `<span class="cnt w">${c.teamW} chờ</span>` : k === 'cal' && c.cal ? `<span class="cnt w">${c.cal} vướng</span>` : c[k] ? `<span class="cnt">${c[k]}</span>` : '';
  const body = { today: viewToday, star: viewStar, me: viewMe, team: viewTeam, cal: viewCal, profile: viewProfile }[S.view]();
  const addable = ['today', 'star', 'me', 'team'].includes(S.view);
  app.innerHTML = `<div class="proto"><span><b>Prototype ${MODE}: ${NAMES[MODE]}</b> · ${nv.pos}</span><span class="row"><button data-a="theme" aria-pressed="${THEME === 'dark'}">${icon(THEME === 'dark' ? 'sun' : 'moon')}${THEME === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}</button><a class="btn" href="index.html?o=${nv.o}">Bối cảnh</a><button data-a="reset">${S.armed ? 'Bấm lần nữa để làm lại' : 'Làm lại'}</button></span></div>
  <div class="taskhint"><p>${TASK_TEXT}</p>${S.view !== 'cal' ? `<button class="sm pri" data-a="go" data-v="cal">${icon('cal')} Mở Lịch để chốt</button>` : ''}</div>
  <div class="app${S.sel ? ' has-detail' : ''}">
  <nav class="side" aria-label="Danh sách"><div class="me"><span class="avatar">N</span><span><span class="n">${ME}</span><br><span class="r">${ROLE} · nhóm dự án</span></span></div>
    <label class="search">${icon('search')}<span class="sr">Tìm việc</span><input type="search" id="q" placeholder="Tìm việc" value="${esc(S.q)}"></label>
    <div class="nav">${NAV.map(([k, l, i], idx) => `${idx === 2 || idx === 5 ? '<hr>' : ''}<button data-a="go" data-v="${k}"${S.view === k ? ' aria-current="page"' : ''}>${icon(i)}<span>${l}</span>${cnt(k)}</button>`).join('')}</div></nav>
  <main class="main"><div class="mbody">${body}</div>
  ${addable ? `<div class="addbar"><form data-form="add"><span aria-hidden="true">${icon('plus')}</span><label class="sr" for="add">Thêm việc</label><input id="add" placeholder="${S.view === 'team' ? 'Thêm việc cho team' : 'Ghi nhanh một việc'}" autocomplete="off"><button class="sm pri" type="submit">Thêm</button></form></div>` : ''}</main>
  ${detailHTML()}</div>
  <nav class="bnav" aria-label="Danh sách">${NAV.map(([k, l, i]) => `<button data-a="go" data-v="${k}"${S.view === k ? ' aria-current="page"' : ''}>${icon(i)}<span>${l}</span></button>`).join('')}</nav>
  ${S.toast ? `<div class="toastx" role="status"><span>${esc(S.toast.text)}</span>${S.toast.undo ? '<button class="sm" data-a="undo">Hoàn tác</button>' : ''}</div>` : ''}`;
  scrollTo(0, scr.y);
  const d = document.querySelector('.detail'); if (d) d.scrollTop = scr.d;
}

/* ---------- Sự kiện ---------- */
let toastTimer;
function toast(text, undo) { S.toast = { text, undo }; clearTimeout(toastTimer); toastTimer = setTimeout(() => { S.toast = null; render(); }, 6000); }
function act(a, el) {
  const id = el.dataset.id, t = id && T(id), n = id && S.notes.find(x => x.id === id);
  const edit = () => { S.m.edits++; };
  switch (a) {
    case 'go': S.view = el.dataset.v; S.sel = null; scrollTo(0, 0); return true;
    case 'theme': THEME = THEME === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = THEME; try { localStorage.setItem(THEME_KEY, THEME); } catch { /* bỏ qua */ } return true;
    case 'open': S.sel = id; S.whyOpen = false; S.m.src++; return true;
    case 'close': S.sel = null; return true;
    case 'tf': S.teamFilter = el.dataset.k; return true;
    case 'done': if (t.st !== 'active') return false; t.done = !t.done; edit(); if (t.done) toast(`Đã xong "${t.title}".`, () => { t.done = false; }); return true;
    case 'star': t.star = !t.star; if (t.star) { t.prevPri = [t.pri, t.priWhy]; t.pri = 3; t.priWhy = 'bạn gắn sao'; } else if (t.prevPri) { [t.pri, t.priWhy] = t.prevPri; } edit(); return true;
    case 'keep': t.st = 'active'; edit(); return true;
    case 'rej': { const prev = t.st; t.st = 'rejected'; edit(); if (S.sel === id) S.sel = null; toast(`Đã bỏ "${t.title}".`, () => { t.st = prev; }); if (MODE === 3) logAdd(`Bạn bỏ "${t.title}".`); return true; }
    case 'unrej': t.st = t.by === 'ai' && MODE === 2 ? 'draft' : 'active'; edit(); return true;
    case 'del': { const prev = t.st; t.st = 'removed'; S.sel = null; edit(); toast(`Đã xoá "${t.title}".`, () => { t.st = prev; }); return true; }
    case 'ans': t.dur = Number(el.dataset.v); t.durWhy = 'bạn trả lời'; t.conf = 'bạn nhập'; if (t.st === 'pending' && !t.unassigned && t.kind2 !== 'urgent') { t.st = 'active'; logAdd(`Bạn xác nhận "${t.title}".`); } edit(); return true;
    case 'accept': t.st = 'active'; t.by = 'user'; edit(); logAdd(`Bạn xác nhận "${t.title}".`); return true;
    case 'take': t.assignee = ME; t.st = 'active'; t.by = 'user'; edit(); logAdd(`Bạn nhận "${t.title}".`); return true;
    case 'urgent': t.deadline = D(11, 30, 23, 59); t.dlWhy = 'bạn đặt sau khi xem tin nhóm'; t.pri = 3; t.priWhy = 'bạn xác nhận việc gấp'; t.st = 'active'; t.by = 'user'; edit(); return true;
    case 'qtog': t.qo = !t.qo; return true;
    case 'qsent': { const ta = document.querySelector(`textarea[data-f="q"][data-id="${id}"]`); if (ta) t.q = ta.value; t.asked = true; t.qo = false; edit(); logAdd(`Bạn đánh dấu đã gửi tin hỏi về "${t.title}".`); return true; }
    case 'why': S.whyOpen = !S.whyOpen; if (S.whyOpen) S.m.why++; return true;
    case 'pkeep': t.keep = true; edit(); return true;
    case 'punkeep': t.keep = false; edit(); return true;
    case 'confirm': S.confirm = true; return true;
    case 'noconfirm': S.confirm = false; return true;
    case 'finish': {
      const r = plan();
      saveMetric('P' + MODE, { giay: Math.round((Date.now() - S.m.t0) / 1000), sua: S.m.edits, xemLyDo: S.m.why, xemNguon: S.m.src, khoi: r.blocks.length, khongKip: r.late.length, chuaXep: r.nodur.length, daBo: S.tasks.filter(x => ['rejected', 'removed'].includes(x.st)).length });
      S.finished = true; scrollTo(0, 0); return true;
    }
    case 'n2t': { const nt = noteToTaskManual(n); S.sel = nt.id; edit(); return true; }
    case 'narch': n.st = 'archived'; edit(); return true;
    case 'nrest': {
      n.st = 'task';
      const nt = mk({ id: n.id, title: n.text, at: n.at, notes: [n.id], by: 'user' });
      if (MODE === 1) { const dl = ruleDeadline(n.text), [p, w] = rulePri(n.text); Object.assign(nt, { deadline: dl, pri: p, priWhy: w }); }
      const old = T(n.id); if (old) S.tasks = S.tasks.filter(x => x !== old);
      S.tasks.push(nt); S.sel = nt.id; edit(); return true;
    }
    case 'm2t': {
      const m = msg(Number(id)); const dl = ruleDeadline(m[4]);
      const nt = mk({ scope: 'team', assignee: null, title: m[4], at: m[2], msgs: [m[0]], deadline: dl, dlWhy: dl ? 'đọc từ ngày ghi trong tin' : '', by: 'user' });
      S.tasks.push(nt); S.sel = nt.id; edit(); return true;
    }
    case 'aime': aiPersonal(() => 'draft'); S.aiMe = true; edit(); return true;
    case 'aiteam': aiTeam(() => 'draft'); S.aiTeam = true; edit(); return true;
    case 'inform': S.grp.informed = el.checked; return false;
    case 'gconn': p3Connect(); edit(); return true;
    case 'gskip': S.grp.st = 'off'; return true;
    case 'gask': S.grp.st = 'ask'; return true;
    case 'gpause': S.grp.paused = !S.grp.paused; edit(); return true;
    case 'gdisc': p3Disconnect(); S.sel = null; edit(); return true;
    case 'undo': if (S.toast && S.toast.undo) S.toast.undo(); S.toast = null; return true;
    case 'ptog': return profileAct(S, a, el);
  }
  return false;
}
const app = document.getElementById('app');
app.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  if (el.dataset.a === 'reset') { if (S.armed) { location.reload(); return; } S.armed = true; render(); setTimeout(() => { S.armed = false; render(); }, 4000); return; }
  if (act(el.dataset.a, el)) render();
});
app.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.k === 'hi' || el.dataset.k === 'lo') { S.kw[el.dataset.k] = el.value; S.m.edits++; return; }
  const f = el.dataset.f; if (!f || f === 'q') return;
  const t = T(el.dataset.id); if (!t) return;
  if (f === 'assignee') { t.assignee = el.value || null; if (t.assignee && t.st === 'pending' && t.unassigned) { t.st = 'active'; t.by = 'user'; } }
  else if (!applyField(t, el)) return;
  S.m.edits++; render();
});
app.addEventListener('input', e => { if (e.target.id === 'q') { S.q = e.target.value; const pos = e.target.selectionStart; render(); const q = document.getElementById('q'); q.focus(); q.setSelectionRange(pos, pos); } });
app.addEventListener('submit', e => {
  e.preventDefault();
  const inp = document.getElementById('add'); const v = inp.value.trim(); if (!v) return;
  const team = S.view === 'team';
  let t;
  if (MODE === 1) { const dl = ruleDeadline(v), [p, w] = rulePri(v); t = mk({ title: v, deadline: dl, dlWhy: dl ? 'đọc từ ngày giờ ghi trong ghi chú' : '', pri: p, priWhy: w }); }
  else t = mk({ title: v, ask: 'Việc mới: AI chưa đọc (prototype). Bạn cần khoảng bao lâu?', priWhy: '' });
  if (team) Object.assign(t, { scope: 'team', assignee: ME });
  if (S.view === 'today') Object.assign(t, { deadline: D(11, 30, 23, 59), dlWhy: 'thêm từ Hôm nay' });
  if (S.view === 'star') Object.assign(t, { star: true, prevPri: [t.pri, t.priWhy], pri: 3, priWhy: 'bạn gắn sao' });
  S.tasks.push(t); S.sel = t.id; S.m.edits++; render();
  const ni = document.getElementById('add'); if (ni) ni.focus();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.sel) { S.sel = null; render(); } });
render();
