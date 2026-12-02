'use strict';
/* Kết quả "AI" dựng sẵn, dùng chung cho P2 và P3, để mọi tester thấy cùng một kết quả và cùng các lỗi.
   Lỗi cố ý (người điều phối theo dõi, không nói cho tester):
   - n7 "link hay: REST guide" là thông tin, AI lại coi là việc.
   - n9 "review PR fix login của Đức": AI cho ưu tiên Thấp, không có hạn. Thực tế (theo chat nhóm) là việc gấp.
   - n1 slide: AI ước lượng 2h (đã cộng thêm theo mô tả), thực tế Nam cần ~3h. */
const AI = {
  n1: { kind: 'task', title: 'Làm slide demo sprint 2', deadline: D(12, 3, 17, 0), dlWhy: 'đọc từ "17h T5 3/12"', pri: 3, priWhy: 'mentor giao, có hạn trong 3 ngày; câu "việc mentor giao trước"', dur: 120, durWhy: 'slide thường ~1h30; đã cộng thêm vì bạn viết "hay ước lượng thiếu thời gian cho việc … làm slide"', conf: 'thấp' },
  n2: { kind: 'idea', why: 'bắt đầu bằng "ý tưởng:", không có việc cụ thể, không có hạn' },
  n3: { kind: 'task', title: 'Đọc chương 4 Hệ điều hành', deadline: D(12, 2, 7, 30), dlWhy: '"trước buổi học sáng T4" → 7h30 T4 2/12, theo lịch học trong mô tả', pri: 2, priWhy: 'việc học, không có điểm trực tiếp', dur: 90, durWhy: 'ước lượng chung cho một chương, không dựa trên dữ liệu của bạn', conf: 'trung bình' },
  n4: { kind: 'task', title: 'Làm bài tập lớn CSDL', deadline: D(12, 6, 23, 59), dlWhy: 'đọc từ "23h59 CN 6/12"', pri: 3, priWhy: 'bài có điểm; câu "việc có điểm … trước"', dur: 240, durWhy: 'AI không biết bạn đã làm được bao nhiêu, đây là mức trung bình cho một BTL', conf: 'thấp' },
  n5: { kind: 'task', title: 'Mua quà sinh nhật Linh', deadline: D(12, 4, 18, 0), dlWhy: '"(T6)" → AI đoán trước 18h T6 4/12, bạn nên kiểm tra', pri: 1, priWhy: 'việc cá nhân; câu "việc cá nhân để sau"', dur: 60, durWhy: 'ước lượng chung', conf: 'trung bình' },
  n6: { kind: 'task', title: 'Hỏi anh Khôi về form phòng lab', deadline: D(11, 30, 23, 59), dlWhy: '"cuối tháng" → 30/11, tức là HÔM NAY', pri: 3, priWhy: 'mentor liên quan, hạn hôm nay', dur: 15, durWhy: 'một tin nhắn', conf: 'cao' },
  n7: { kind: 'task', title: 'Đọc REST guide', deadline: null, dlWhy: '', pri: 1, priWhy: 'không có hạn, không có điểm', dur: 30, durWhy: 'ước lượng chung', conf: 'trung bình' },
  n8: { kind: 'task', title: 'Ôn thi giữa kỳ Mạng máy tính', deadline: D(12, 5, 8, 0), dlWhy: '"thi sáng T7" + câu "Sáng T7 5/12 thi … 8h–10h"', pri: 3, priWhy: 'thi có điểm; câu "môn mình yếu nhất"', dur: null, durWhy: '', conf: 'không đoán', ask: 'AI không đoán được bạn cần ôn bao lâu cho môn này. Bạn cần khoảng bao nhiêu giờ?' },
  n9: { kind: 'task', title: 'Review PR fix login của Đức', deadline: null, dlWhy: '', pri: 1, priWhy: 'ghi chú không có hạn, không có điểm', dur: 45, durWhy: 'ước lượng chung cho một PR nhỏ', conf: 'trung bình' },
  n10: { kind: 'task', title: 'Gọi cho mẹ', deadline: null, dlWhy: '', pri: 1, priWhy: 'việc cá nhân', dur: 15, durWhy: 'ước lượng chung', conf: 'cao' },
  n11: { kind: 'info', why: 'ghi chú nội dung họp, không có việc cụ thể cho bạn' },
};
const ASK_DURS = [240, 480, 720];
