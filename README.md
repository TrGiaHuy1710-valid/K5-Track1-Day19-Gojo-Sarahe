# K5 · Track 1 · Day 19 — Nhóm Gojo-Sarahe

Thành viên: xem [TEAM.md](TEAM.md).

| Tài liệu | Nội dung |
|---|---|
| [three-option-design-sheet.md](three-option-design-sheet.md) | Thiết kế 3 option: Parking Lot, Comparison Contract, Distance Check, Human–AI Decision Table |
| [prototype-link.md](prototype-link.md) | Link prototype A/B/C, cấu trúc 70/30, Annotation cho người điều phối |
| [prototype-feedback-04090.md](prototype-feedback-04090.md) · [prototype-feedback-03924.md](prototype-feedback-03924.md) | Phiếu ghi phiên thử của từng thành viên |
| [group-feedback-synthesis.md](group-feedback-synthesis.md) | Kịch bản thử, tổng hợp 3 phiên, Next Change |
| [ai-support-log.md](ai-support-log.md) | Nhật ký dùng AI của cả nhóm |
| [fixture/](fixture/) · [prototype/](prototype/) | Dữ liệu thử dùng chung · mã nguồn prototype |

---

## 1. Case của nhóm

**Case 5: Ghi chú, gom việc từ ghi chú** (giữ từ ngày 17, repo `K5-Track1-Day17-GojoSatoru`).

Solution directive gốc: trong app ghi chú, mỗi tối AI đọc ghi chú mới trong ngày, tìm câu có dạng việc cần làm, đoán hạn, gom thành danh sách theo hạn và đặt nhắc việc. Ngày 17 nhóm đã gỡ directive này về bài toán gốc và phỏng vấn 3 người; ngày 19 nhóm khoá giả thuyết từ Insight Summary đó (mục 2).

---

## 2. Hypothesis Problem

### 2.1 Đọc lại Insight Summary ngày 17

> Trích nguyên văn §4.3 ngày 17. Nguồn: 3 cuộc phỏng vấn thực hành, mỗi cuộc 2–4 phút. Hoàn do Phong phỏng vấn; Tâm và một người không nêu tên do Huy phỏng vấn. Chỗ đánh dấu [?] là chữ trong transcript máy chưa nghe lại được.

- **Insight 1:** Người dùng có lưu việc và thông tin ở nhiều chỗ, và tìm lại là tốn công thật, nhưng thứ họ kể phải tìm lại thường là task nhóm hoặc ý tưởng, chưa phải việc cá nhân có hạn bị trôi.
  *Bằng chứng:* "mình đã phải lục cả Discord, Zalo [?]…" (Hoàn); "mình cũng mất khoảng 10-15 phút mình xem là mình lưu cái đấy ở đâu, cái ý tưởng đấy mình để ở đâu" (Tâm)
- **Insight 2:** Với việc có giờ hoặc có hạn rõ, người dùng đã có chỗ đáng tin (lịch cố định, ứng dụng lịch có thông báo), nên "đoán hạn và nhắc" có thể không chạm vào chỗ họ vướng.
  *Bằng chứng:* "Mình có track lại và nó cũng có thông báo cho mình luôn" (người 2 của Huy); hạn theo lịch gặp mentor cố định thứ Tư, thứ Bảy [?] (Hoàn)
- **Insight 3:** Một phần rắc rối nằm ở lúc ghi, không phải lúc tìm lại: ghi vội trong họp bị thiếu, lệch so với người khác, rồi phải dựa vào bạn nhắc.
  *Bằng chứng:* "mình và bạn mình note thì cũng có sự sai lệch khác nhau", "bạn mình cũng nhắc lại mình phải làm … [?] thiếu của mình" (người 2 của Huy)

**Kết luận ngày 17 về giả thuyết A:** **chưa đủ bằng chứng.** Có bằng chứng cho nửa đầu (ghi rải rác, phải lục lại, tốn 10–15 phút), nhưng chưa ai kể được một việc có hạn bị trôi vì lý do đó.

**Pattern lặp ở cả 3/3 người** (§4.2 ngày 17): **việc đến từ người khác**, qua họp, mentor hoặc nhóm.
- Hoàn: task mentor giao cho team.
- Tâm: "những thứ mà mình được hướng dẫn giao cho làm".
- Người 2: họp, daily stand up.

**Ẩn số ngày 17 để lại** (§4.3): việc bị trôi có xảy ra thật không và hậu quả lớn cỡ nào; A hay C; *"rải rác" là ở ghi chú cá nhân hay ở kênh chat nhóm, vì hai trường hợp này cần actor khác nhau*.

**Nhóm trả lời hai câu:**

1. **Insight nào là điểm tựa cho prototype hôm nay?**
   **Insight 1**, cụ thể là nhánh "task nhóm", cùng với pattern 3/3 "việc đến từ người khác". Hoàn đã thật sự lục Discord và Zalo để gom task mentor giao, rồi tự chép vào sheet. Đây là hành vi đã xảy ra, không phải ý kiến.
   **Insight 2** dùng để **loại** phần "đoán hạn và nhắc việc" khỏi prototype: user đã có lịch cho việc có hạn rõ.
2. **Ẩn số nào nhóm muốn buổi thử prototype trả lời?**
   Ẩn số đầu tiên của ngày 17: **việc bị sót có xảy ra thật không.** Khi tự gom việc từ các kênh chat, user có sót việc không, và mất bao lâu? Một bản gom sẵn có giúp user phát hiện việc bị sót, và đủ tin để bỏ bước lục lại không?

### 2.2 Khoá Hypothesis Problem

**Hypothesis Problem nhóm làm tiếp:**

> Khi **cần chia việc cho team sau buổi mentor giao task** (Situation), **sinh viên điều phối một nhóm dự án** (User) gặp khó khi **tổng hợp đủ các việc đã được giao và hạn của từng việc** (Job) bởi vì **việc được ghi vội rải rác trong nhiều kênh chat nhóm như Discord và Zalo, không có một chỗ chung** (Barrier), dẫn đến **phải lục lại thủ công từng kênh, tốn công và có nguy cơ sót việc** (Consequence).

**Bằng chứng từ ngày 17 ủng hộ giả thuyết này** (trích Insight Summary §4.1–4.3):

| Thành tố | Bằng chứng | Người |
|---|---|---|
| Situation, Barrier | "mình đã phải lục cả Discord, Zalo [?]…" khi tìm lại task mentor giao tuần trước để chia cho team | Hoàn |
| Barrier | "Mình cứ ghi vội ở đấy thôi" | Hoàn |
| Job (workaround) | Tự tổng hợp vào một sheet theo dõi [?]. Việc này đủ phiền để user bỏ công làm | Hoàn |
| Consequence (chi phí) | "mình cũng mất khoảng 10-15 phút mình xem là mình lưu cái đấy ở đâu" | Tâm |
| User (việc do người khác giao) | Pattern 3/3: "những thứ mà mình được hướng dẫn giao cho làm" (Tâm); task mentor giao (Hoàn); họp, daily stand up (người 2) | Cả 3 |

**Bằng chứng ngược, nhóm giữ lại để không chọn lọc:**
- Người 2 ghi một chỗ, thấy "dễ theo dõi", và việc có giờ đã nằm trong lịch.
- Thứ Tâm phải tìm là **ý tưởng**, không phải việc có hạn.
- Barrier "kênh chat nhóm" mới có **1/3 người** (Hoàn) kể trực tiếp.

**Ẩn số then chốt chưa được chứng minh:**
Phần **"có nguy cơ sót việc"** trong Consequence vẫn là giả định. Đây cũng là ẩn số số 1 mà ngày 17 để lại: chưa ai kể được một việc bị trôi. Có thể việc lục lại chỉ tốn 10–15 phút mà không gây hậu quả đáng kể. Buổi thử hôm nay cần trả lời: so với đáp án, user có sót việc không, và gom việc tốn bao lâu.

**Điểm đã lệch so với giả thuyết A ngày 17 (ghi rõ để không thành "vấn đề mới"):**
- **Nơi chứa việc:** từ ghi chú cá nhân (chữ, ảnh, thoại) chuyển sang kênh chat nhóm.
- **User:** từ "người ôm nhiều việc" chuyển sang người điều phối việc do người khác giao.

Hai thay đổi này **trả lời trực tiếp** một ẩn số ngày 17 đã ghi: *"'rải rác' là ở ghi chú cá nhân hay ở kênh chat nhóm"*. Nhóm chọn kênh chat nhóm vì đó là trường hợp duy nhất có một lần cụ thể đã xảy ra (Hoàn, "sáng nay").

**Vì sao không làm Insight 3 (ghi thiếu, ghi lệch lúc họp):** chỉ có 1/3 người kể, và đó là bài toán lúc ghi, khác Job "tổng hợp". Nhóm để lại cho vòng sau, không trộn vào prototype hôm nay.

### 🚪 Gate 1: Evidence Continuity

- [x] Phát biểu vấn đề đủ 5 thành tố: Situation, User, Job, Barrier, Consequence
- [x] Có ít nhất một bằng chứng trích từ Insight Summary ngày 17
- [x] Có một ẩn số cần buổi thử hôm nay trả lời: hậu quả sót việc, và chi phí gom tay
- [x] Không phải vấn đề mới. Hướng lệch so với A đã được ghi rõ và dẫn về bằng chứng ngày 17
- [x] Không coi Insight Summary là bằng chứng đã chứng minh. Mới có 3 cuộc phỏng vấn ngắn, kết luận ngày 17 là "chưa đủ bằng chứng", và bằng chứng ngược được ghi rõ
- [x] Đã đối chiếu với insight của Huy (Tâm và người 2). Giả thuyết giữ nguyên; bằng chứng và bằng chứng ngược được bổ sung


---

## 3. Three Solution Options

**Link prototype (cả 3 option trong một link, dùng chung màn hình bối cảnh, dữ liệu và màn hình kết quả):** https://claude.ai/artifact/MPJWue5EoNN49A6DrbbQEZ · chi tiết ở [prototype-link.md](prototype-link.md).

| Option | Cơ chế | Ai nhận diện việc | Khi nào chạy |
|---|---|---|---|
| **A: Người tự gom** (User-Led, No-Inference) | Tin từ 2 kênh gộp vào một dòng thời gian; người tự đánh dấu tin nào là việc và gõ hạn, người phụ trách; máy chỉ gom lại, không suy luận | Người | Người tự mở ra |
| **B: AI nháp, người duyệt** (Co-creation) | AI đọc tin trong khoảng thời gian đã chọn, đưa bản nháp danh sách có trích dẫn tin gốc; người Giữ, Bỏ, sửa từng mục; mục AI không chắc có viền vàng; có danh sách "Tin AI đã bỏ qua" | AI đề xuất, người chốt | Người bấm gọi |
| **C: AI tự theo dõi, hỏi khi không chắc** (Autonomous + Escalation) | AI tự thêm mục chắc chắn vào danh sách riêng, tự cập nhật hạn bị đổi (có hoàn tác); mục mơ hồ vào hàng chờ "Cần bạn xác nhận" kèm câu hỏi soạn sẵn cho mentor; có nhật ký thay đổi, nút tạm dừng | AI, người xử lý ngoại lệ | AI tự chạy khi có tin mới |

Cả 3 cùng phục vụ một người dùng (sinh viên điều phối nhóm dự án), một nhiệm vụ (lập danh sách đủ việc mentor giao trong tuần, có hạn và người phụ trách) và một bộ dữ liệu ([fixture/chat-log.md](fixture/chat-log.md), 30 tin). Comparison Contract, Distance Check và Human–AI Decision Table: [three-option-design-sheet.md](three-option-design-sheet.md).

---

## 4. Đóng góp của từng thành viên

### Đinh Hoàng Phong — 04090

- **Option phụ trách:** B và C, cùng màn hình bối cảnh chung và màn hình kết quả chung của prototype. Sau đó dựng thêm A, vì Huy làm một bộ prototype khám phá khác (xem [prototype-link.md](prototype-link.md), mục 4.1). Tất cả dựng với Claude Code, xem [ai-support-log.md](ai-support-log.md).
- **Human–AI Decision Table:** soạn bảng 4 trụ cột cho cả A, B, C (với AI hỗ trợ), gồm quy tắc Act / Ask / Don't Act và cơ chế phục hồi.
- **Giao diện prototype v2:** làm lại giao diện bộ A/B/C (chế độ sáng/tối, thanh tiến độ A/B/C, avatar, animation dùng chung cho cả 3 option), chuyển vào [prototype/04090/](prototype/04090/index.html). Luồng bấm và dữ liệu thử giữ nguyên.
- **Hỗ trợ đồng đội:** chuẩn bị bộ dữ liệu thử và đáp án dùng chung, soạn kịch bản thử và khung Feedback Note cho cả 3 phiên.
- **Phiên thử dẫn:** phiên 1 với Nguyễn Công Hoàn, dùng bộ P1/P2/P3 của Huy ([prototype-feedback-04090.md](prototype-feedback-04090.md)).

### Trịnh Gia Huy — 03924

- **Option phụ trách:** … *(Ban đầu Huy được giao A. Huy đã dựng bộ prototype khám phá P1/P2/P3 ở [prototype/03924/](prototype/03924/README.md); A trong bộ kiểm thử do Phong dựng.)*
- **Human–AI Decision Table:** …
- **Hỗ trợ đồng đội:** …
- **Phiên thử dẫn:** phiên 2 với Nguyễn Văn Tâm và phiên 3 với P-03924-2 ([prototype-feedback-03924.md](prototype-feedback-03924.md)).

> *Huy tự viết đoạn này.*

---

## 5. Dữ liệu kiểm thử & Bài học

> Các phiên thử dùng bộ prototype **P1/P2/P3 của Huy** ([prototype/03924/](prototype/03924/README.md)). Trong các phiếu, A = P1, B = P2, C = P3. Phiên 2 và 3 chỉ kéo dài khoảng 10 phút và không ghi số liệu.

**Tóm tắt từng phiên** (mỗi người dẫn tự viết, chi tiết trong file phiếu):

- **Phiên 1 (Phong, Hoàn), 10h30 ngày 3/12, thứ tự P1 → P2 → P3:** [prototype-feedback-04090.md](prototype-feedback-04090.md)
  - **Bối cảnh:** Hoàn phải lục khá nhiều app để tìm tin giao việc. Lần gần nhất là hôm qua (2/12).
  - **First Action:** ở P1 bấm "Thành việc" đầu tiên, rồi đọc tin nhắn trong nhóm.
  - **Breakdown:** tưởng nút tick là để thêm thành việc, hoá ra là để đánh dấu hoàn thành việc.
  - **Kiểm tra và kiểm soát:** có xem nguồn và tin gốc; chưa ưng thì sửa và bỏ. Hoàn hỏi 1 lần, về nút "Chốt kế hoạch" để xuất ra Google Calendar.
  - **Chọn P2:** AI lọc ra các việc, chỉ cần chọn Giữ hoặc Bỏ là ra việc. Có những mục AI phân loại có thể không phải là việc.
- **Phiên 2 (Huy, Tâm), 10h ngày 3/12, thứ tự P2 → P3 → P1, khoảng 10 phút:** [prototype-feedback-03924.md](prototype-feedback-03924.md)
  - **Breakdown:** Huy phải giải thích kỹ cách dùng thì Tâm mới làm tiếp được. Tâm nói giao diện đơn giản, dễ dùng, nhưng dùng thì hơi khó.
  - **Chọn P3:** vì trực quan.
  - **Ngược dự đoán:** README của Huy đoán Tâm hợp P2.
  - **Không ghi:** First Action, kiểm tra nguồn, số liệu.
- **Phiên 3 (Huy, P-03924-2), ngày 3/12, thứ tự P3 → P1 → P2, khoảng 10 phút:** [prototype-feedback-03924.md](prototype-feedback-03924.md)
  - **Bối cảnh:** tester đã quen Microsoft To Do.
  - **Chọn P3:** đánh giá tốt.
  - **Ngược dự đoán:** README của Huy đoán người này hợp P1. P3 cũng là bản thử đầu tiên trong phiên này.
  - **Không ghi:** First Action, chỗ khựng, kiểm tra nguồn, số liệu.

**Bảng tổng hợp 3 phiên:** [group-feedback-synthesis.md](group-feedback-synthesis.md), mục 6.3.

- **Next Change (đúng một):** Sửa nút tick, để người dùng không hiểu nhầm nút "hoàn thành việc" thành nút "thêm thành việc".
- **Dữ kiện dẫn tới quyết định:**
  - **Phiên 1:** Hoàn hiểu nhầm đúng chỗ này.
  - **Phiên 2, 3:** không ghi thao tác từng bước, nên không xác nhận cũng không bác bỏ lỗi nút tick.
  - **Phiên 2 có thêm một tín hiệu cùng hướng:** Tâm cần được giải thích kỹ mới dùng được. Giao diện chưa tự giải thích được thao tác.
- **Still Unproven:** Hoàn có thật sự bị sót việc khi gom từ chat nhóm không (ẩn số Chặng 1). Hoàn phải lục nhiều app, nhưng chưa thấy một việc cụ thể nào đã bị sót.

---

## 6. AI Support Log

Chi tiết từng lần dùng: [ai-support-log.md](ai-support-log.md).

- **Công cụ và người dùng:**
  - **Phong:** Claude Code để soạn nháp Chặng 1–6, dựng prototype (màn hình chung, Option B, C), chạy thử luồng bấm.
  - **Huy:** … *(Huy bổ sung công cụ đã dùng ngày 19)*
- **AI hỗ trợ hiệu quả ở:** ráp nháp bảng thiết kế theo khung đề, dựng nhanh prototype HTML chạy được có dữ liệu thật, tự kiểm tra luồng bấm và tìm lỗi giao diện.
- **Nhóm đã sửa những sai sót của AI:**
  - Chặng 1 bản đầu, AI tự rút 3 insight từ 1 phỏng vấn; đã thay bằng nguyên văn Insight Summary ngày 17 khi có phần của Huy.
  - Prototype: AI quên khai báo `charset` (mở file trên máy thì vỡ tiếng Việt) và gắn nhầm nhãn "gộp từ 2 tin"; phát hiện khi chạy thử trên trình duyệt, đã sửa.
  - README: AI ghi đè nhiều lần mà giữ mã hoá UTF-16 của file gốc; đã chuyển sang UTF-8.
  - Những phần còn là giả định của AI (nguyên lý "Teardown", câu chữ giao diện, bảng "cách đọc kết quả") được ghi rõ là giả định để nhóm tự kiểm tra.
