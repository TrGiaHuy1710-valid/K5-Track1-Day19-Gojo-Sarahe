'use strict';
/* Dữ liệu Team: tin nhắn nhóm (lấy từ fixture/chat-log.md của nhóm) và kết quả "AI" dựng sẵn cho phần Team.
   Vai trò của Nam: Điều phối. Việc "của tôi" = giao cho Nam, "Mỗi người" hoặc "Cả nhóm".
   Việc chưa ai nhận thì người Điều phối phải quyết. */

const ME = 'Nam';
const ROLE = 'Điều phối';
const MEMBERS = ['Nam', 'Lan', 'Tú', 'Đức', 'Mỗi người', 'Cả nhóm'];
const isMine = a => a === ME || a === 'Mỗi người' || a === 'Cả nhóm';
const CH = { D: 'Discord #general', Z: 'Zalo "Nhóm dự án"' };

/* [id, kênh, thời gian, người gửi, nội dung]: đủ 30 tin như fixture nhóm */
const CHAT = [
  [1, 'D', 'T2 23/11 09:02', 'anh Khôi', 'Chào cả nhóm, tuần này mình vào sprint 2 nhé'],
  [2, 'D', 'T2 23/11 09:05', 'anh Khôi', 'Tuần sau mỗi bạn chuẩn bị slide demo phần mình làm trong sprint 2, nộp trước 17h thứ 5 ngày 3/12'],
  [3, 'D', 'T2 23/11 09:10', 'Lan', 'Dạ vâng ạ'],
  [4, 'Z', 'T2 23/11 12:30', 'Tú', 'Trưa nay ai ăn cơm cùng không 😄'],
  [5, 'Z', 'T3 24/11 08:15', 'anh Khôi', 'Đức ơi cái lỗi đăng nhập Google em fix giúp anh nhé, trước buổi họp tới'],
  [6, 'Z', 'T3 24/11 08:40', 'Đức', 'Ok anh'],
  [7, 'D', 'T3 24/11 14:00', 'anh Khôi', 'Anh share bài đọc về REST API cho ai quan tâm: https://example.com/rest-guide'],
  [8, 'D', 'T3 24/11 14:20', 'anh Khôi', 'Nam gửi anh link repo nhé'],
  [9, 'D', 'T3 24/11 14:22', 'Nam', 'Dạ đây anh: https://example.com/repo'],
  [10, 'D', 'T3 24/11 14:25', 'anh Khôi', '👍'],
  [11, 'D', 'T4 25/11 10:00', 'anh Khôi', 'Lan viết tài liệu API cho các endpoint chính, hạn thứ 4 tuần sau (2/12)'],
  [12, 'D', 'T4 25/11 10:05', 'Lan', 'Em nhận ạ'],
  [13, 'Z', 'T4 25/11 19:30', 'Đức', 'Mọi người thấy màu nút đăng nhập này ổn không [ảnh]'],
  [14, 'Z', 'T4 25/11 19:45', 'Tú', 'Hơi nhạt nha'],
  [15, 'D', 'T5 26/11 09:30', 'anh Khôi', 'Nhóm nhớ gửi form đăng ký phòng lab cho thầy trước cuối tháng nhé'],
  [16, 'Z', 'T5 26/11 11:00', 'anh Khôi', 'Nhắc lại: form phòng lab cuối tháng nha các em'],
  [17, 'Z', 'T5 26/11 11:10', 'Tú', 'Dạ'],
  [18, 'D', 'T5 26/11 15:00', 'anh Khôi', 'Phần mockup các em có thể thử Figma, không bắt buộc đâu'],
  [19, 'D', 'T5 26/11 15:30', 'Đức', 'Em nghĩ nhóm mình làm thêm dark mode cho xịn 😎'],
  [20, 'D', 'T5 26/11 15:32', 'Lan', 'Để sau đi Đức 😂'],
  [21, 'D', 'T6 27/11 09:00', 'anh Khôi', 'Nhóm nhớ cập nhật README repo cho đầy đủ nhé'],
  [22, 'Z', 'T6 27/11 16:45', 'anh Khôi', 'Lan ơi tài liệu API dời sang thứ 6 4/12 nhé, anh bận không review kịp'],
  [23, 'Z', 'T6 27/11 16:50', 'Lan', 'Dạ em cảm ơn anh'],
  [24, 'Z', 'T6 27/11 21:00', 'Tú', 'Cuối tuần ai rảnh đi cafe làm bài không'],
  [25, 'Z', 'T7 28/11 10:12', 'anh Khôi', 'survey user - 5 ng - t4'],
  [26, 'Z', 'T7 28/11 10:30', 'Tú', 'Survey em nhận nha anh'],
  [27, 'Z', 'T7 28/11 10:31', 'anh Khôi', 'Ok Tú'],
  [28, 'D', 'CN 29/11 20:00', 'Nam', 'Mai họp lúc 9h nhé mọi người'],
  [29, 'D', 'CN 29/11 20:05', 'Đức', 'Ok'],
  [30, 'Z', 'CN 29/11 20:10', 'Lan', 'Mai em đến muộn 10 phút ạ'],
];
const msg = id => CHAT.find(m => m[0] === id);
const msgSrc = id => { const m = msg(id); return `<div class="src"><span class="tag">${CH[m[1]]} · tin #${id}</span> <b>${esc(m[3])}</b> <span class="mute">${esc(m[2])}</span><br>"${esc(m[4])}"</div>`; };

/* Kết quả "AI" gom việc từ chat (P2: khi bấm; P3: tự chạy). Lỗi cố ý: t7 "Thử Figma" là gợi ý, AI lại coi là việc. */
const TEAM_AI = [
  { id: 't1', title: 'Slide demo sprint 2', assignee: 'Mỗi người', deadline: D(12, 3, 17, 0), dlWhy: 'đọc từ "17h thứ 5 ngày 3/12"', pri: 3, priWhy: 'mentor giao', dur: null, msgs: [2], dupOf: 'n1', conf: 'cao', why: 'Trùng với ghi chú "slide demo sprint 2" của bạn, nên lịch chỉ xếp một lần.' },
  { id: 't2', title: 'Fix lỗi đăng nhập Google', assignee: 'Đức', deadline: D(11, 30, 9, 0), dlWhy: '"trước buổi họp tới" → buổi họp 9h sáng nay (Discord #28). Đã quá hạn', pri: 3, priWhy: 'mentor giao', dur: null, msgs: [5, 28], conf: 'trung bình', link: 'n9', why: 'Ghi chú của bạn "review PR fix login của Đức" liên quan việc này. PR có thể đang chờ bạn review.' },
  { id: 't3', title: 'Viết tài liệu API', assignee: 'Lan', deadline: D(12, 4, 23, 59), dlWhy: 'hạn đổi 2/12 → 4/12 theo Zalo #22', pri: 3, priWhy: 'mentor giao', dur: null, msgs: [11, 22], conf: 'cao', change: '2/12 → 4/12 (Zalo tin #22, khác kênh với tin giao việc)' },
  { id: 't4', title: 'Gửi form đăng ký phòng lab cho thầy', assignee: null, deadline: D(11, 30, 23, 59), dlWhy: '"cuối tháng" → 30/11, tức là HÔM NAY', pri: 3, priWhy: 'mentor nhắc ở 2 kênh', dur: 15, durWhy: 'một form', msgs: [15, 16], conf: 'thấp', unassigned: true, why: 'Chưa ai nhận việc này. Bạn là người điều phối nên cần quyết ai làm.', q: 'Anh Khôi ơi, form đăng ký phòng lab hôm nay là hạn rồi ạ. Nhóm em chưa phân ai gửi, em nhận gửi luôn được không anh?' },
  { id: 't5', title: 'Survey user, 5 người', assignee: 'Tú', deadline: D(12, 2, 23, 59), dlWhy: '"t4" → AI đoán thứ 4 ngày 2/12', pri: 2, priWhy: 'mentor giao', dur: null, msgs: [25, 26], conf: 'trung bình', why: 'Tin giao việc ghi tắt "survey user - 5 ng - t4"; người nhận nằm ở tin sau (#26).' },
  { id: 't6', title: 'Cập nhật README repo', assignee: 'Cả nhóm', deadline: null, dlWhy: 'tin không nhắc hạn', pri: 2, priWhy: 'mentor giao', dur: 30, durWhy: 'phần của bạn, ước lượng chung', msgs: [21], conf: 'thấp', why: 'Giao "cả nhóm", không có hạn, không rõ ai làm phần nào.', q: 'Anh Khôi ơi, README anh cần xong trước buổi nào ạ?' },
  { id: 't7', title: 'Thử Figma cho mockup', assignee: 'Cả nhóm', deadline: null, dlWhy: '', pri: 1, priWhy: 'không có hạn', dur: 60, durWhy: 'ước lượng chung', msgs: [18], conf: 'trung bình' },
];
const TEAM_SKIP = [[1, 'lời chào'], [7, 'bài đọc chia sẻ'], [8, 'đã xong ngay ở tin #9'], [13, 'hỏi ý kiến'], [19, 'thành viên đề xuất, mentor không giao'], [24, 'rủ đi cafe'], [28, 'lịch họp đã diễn ra']];
