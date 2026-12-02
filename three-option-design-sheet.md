# Three-Option Design Sheet

Tài liệu thiết kế 3 option của nhóm Gojo-Sarahe (Chặng 2 và 3). Hypothesis Problem làm điểm tựa: xem [README.md](README.md), mục 2.

---

## Chặng 2: Ba Solution Options đối lập

### 2.1 Mở lại Solution Parking Lot ngày 17

| # | Ý tưởng trong bãi đỗ | Dùng hôm nay? |
|---|---|---|
| 1 | AI gom việc thành danh sách có hạn, kèm nhắc việc (directive gốc) | ✅ Thành nền của **B** (người bấm gọi) và **C** (AI tự chạy). **Bỏ phần nhắc việc:** theo Insight 2, user đã có lịch cho việc có hạn rõ |
| 2 | Ước lượng thời gian làm, gợi ý ngày bắt đầu | ❌ Giải Pain C. Ngày 17 chưa thấy tín hiệu cho C |
| 3 | Đẩy việc nhỏ vào khoảng trống trong lịch | ❌ Là bước sau khi đã có danh sách, không chạm Barrier |
| 4 | Soạn sẵn tin nhắn cho việc liên quan người khác | ✅ Thành nhánh **Human Escalation** của **C**: AI soạn sẵn câu hỏi lại mentor khi việc thiếu hạn hoặc không rõ |
| 5 | Dọn cuối ngày: quẹt phải đưa sang to-do, quẹt trái lưu trữ | ✅ Thành cơ chế của **A**: người tự đánh dấu tin nào là việc |
| 6 | Cú pháp `#todo @ngày`, lọc bằng luật cứng | ✅ Gộp vào **A**: không có suy luận, máy chỉ gom những gì người đã đánh dấu |
| 7 | Tự đặt "hạn giả" sớm hơn | ❌ Giải Pain C |
| 8 | Bạn đồng hành nhắc nhau | ❌ Không giải bài toán tổng hợp |

**Có cần bổ sung hướng mới không? Không.** Bãi đỗ đã đủ ba yêu cầu: có hướng User-Led, No-Inference (#5, #6), có hướng AI tự chạy (#1), có hướng Human Escalation (#4). Các ý tưởng khác nhau ở cơ chế, không chỉ khác ở giao diện.

Chỉ có một thay đổi: tất cả được **chuyển nguồn đầu vào** từ "ghi chú cá nhân" sang "kênh chat nhóm", để khớp Hypothesis Problem đã khoá ở Chặng 1.

**Nguyên lý kế thừa từ các bài Teardown** (lấy nguyên lý, không chép tính năng):
- **Truy được nguồn:** mọi mục AI đưa ra phải trỏ về tin nhắn gốc để người kiểm chứng. Áp dụng cho B và C.
- **Tự trị theo độ chắc chắn:** AI tự làm phần chắc chắn, và **chuyển cho người** phần không chắc. Đây là cốt lõi của C.
- **Người giữ quyền cuối:** người sửa, xoá hoặc hoàn tác được mọi mục, ở cả ba option.

### 2.2 Comparison Contract

#### 🔒 Giữ nguyên ở cả 3 option (Invariants)

| Thành phần | Quyết định chung cho A / B / C |
|---|---|
| **Target User** | Sinh viên điều phối một nhóm dự án có mentor, là người chịu trách nhiệm chia việc mentor giao cho team. Người thử: ưu tiên Nguyễn Công Hoàn, vì Hoàn đã kể đúng tình huống này ngày 17 và đã cho liên hệ. Dự phòng là Nguyễn Văn Tâm ("được hướng dẫn giao cho làm"), nhưng ngày 17 chưa xin liên hệ của Tâm. Hoặc một sinh viên khác cùng vai trò. |
| **Situation** | Sáng thứ Hai trước buổi họp nhóm. Trong tuần qua, mentor đã giao việc rải rác qua Discord và Zalo của nhóm. |
| **Task** | Lập danh sách **đủ** các việc mentor giao trong tuần, mỗi việc có hạn và người phụ trách (nếu chat có nhắc), để chia cho team. |
| **Desired Outcome** | Một danh sách không sót việc nào trong bộ dữ liệu, đúng hạn, và user đủ tin để gửi cho team **mà không cần lục lại chat**. Đo bằng ba chỉ số: (1) số việc đúng trên tổng 6 việc trong đáp án, (2) thời gian hoàn thành, (3) user có quay lại lục chat gốc hay không. |
| **Data Fixture** | [fixture/chat-log.md](fixture/chat-log.md): 30 tin nhắn giả lập từ 2 kênh (Discord và Zalo) trong tuần 23–29/11. Bộ tin có 6 việc thật và các bẫy: hạn mơ hồ, hạn bị đổi giữa chừng, việc lặp ở 2 kênh, việc ghi vội vài từ khoá, câu trông giống việc nhưng chỉ là gợi ý. Đáp án nằm ở [fixture/answer-key.md](fixture/answer-key.md) (**không cho người thử xem**). |

#### 🔀 Khác nhau giữa A / B / C (Variables)

| Tiêu chí | **A: Người tự gom** (User-Led, No-Inference) | **B: AI nháp, người duyệt** (Co-creation) | **C: AI tự theo dõi, hỏi người khi không chắc** (Autonomous + Escalation) |
|---|---|---|---|
| **Solution Mechanism** | Tin từ 2 kênh được gộp vào một dòng thời gian. Người đánh dấu tin nào là việc, máy gom các tin đã đánh dấu thành danh sách. **Không có suy luận.** | Khi được gọi, AI đọc toàn bộ tin trong khoảng thời gian đã chọn, đề xuất bản nháp danh sách việc (hạn, người, link tin gốc). Người duyệt từng mục trước khi danh sách được chốt. | AI theo dõi các kênh liên tục. Mục chắc chắn được tự ghi vào danh sách. Mục không chắc (thiếu hạn, hạn mâu thuẫn, không rõ người) được chuyển cho người, kèm câu hỏi soạn sẵn để gửi lại mentor. |
| **User Action** | Đọc từng tin, đánh dấu tin là việc, tự gõ hạn và người phụ trách. | Chọn kênh và khoảng thời gian, bấm gom, rồi giữ, sửa hoặc xoá từng mục AI đề xuất. Tự thêm mục AI bỏ sót. | Không cần làm gì khi mọi thứ chắc chắn. Xử lý các mục AI báo không chắc: tự trả lời, hoặc gửi câu hỏi soạn sẵn cho mentor. Có thể hoàn tác mục AI ghi sai. |
| **AI Action** | Không có AI. Máy chỉ gộp nguồn và gom các tin đã được đánh dấu. | Nhận diện câu giao việc, đoán hạn từ ngày giờ trong chat, gộp việc trùng giữa 2 kênh, gắn link tin gốc. | Như B, cộng thêm: tự chấm độ chắc chắn, tự ghi mục chắc chắn, phát hiện hạn bị đổi để cập nhật, soạn câu hỏi lại mentor cho mục mơ hồ. |
| **Trigger** | Người tự mở ra khi cần tổng hợp. | Người bấm gọi AI. | AI tự chạy mỗi khi có tin mới trong kênh. |
| **Primary Trade-off** | Minh bạch, người hiểu và tin từng mục. Đổi lại tốn công nhất, và **sót việc nếu chính người đọc lướt bỏ qua**. Đây là đúng rủi ro đang có. | Nhanh hơn A và người vẫn kiểm soát mọi mục. Đổi lại người phải duyệt cả danh sách, dễ **gật đầu theo AI** và khó nhận ra mục AI **bỏ sót** (vì không có gì để duyệt). | Ít công nhất, danh sách luôn sẵn sàng, mục mơ hồ được đẩy ra thay vì lặng lẽ sai. Đổi lại người **ít kiểm soát** nhất. Nếu AI ghi sai mà vẫn tự tin thì lỗi khó phát hiện, và việc liên tục bị hỏi có thể gây phiền. |

**Option nào cũng có kịch bản thắng, không có option bị cố tình dựng cho tệ:**
- **A thắng** nếu user không tin AI, hoặc nếu số việc ít và việc lục lại không thật sự gây sót.
- **B thắng** nếu user muốn nhanh nhưng vẫn cần duyệt trước khi gửi cho team.
- **C thắng** nếu sót việc là hậu quả thật và user chấp nhận giao quyền cho AI.

### 2.3 Distance Check

- **A khác B ở chỗ:** ở A, **người** quyết định tin nào là việc và máy không suy luận gì. Ở B, **AI** suy luận tin nào là việc và hạn là gì, người chỉ xác nhận hoặc sửa kết quả.
- **B khác C ở chỗ:** B chỉ chạy khi người gọi, và **không mục nào vào danh sách khi chưa được người duyệt**. C tự chạy liên tục, **tự ghi** mục chắc chắn mà không hỏi, và chỉ kéo người vào khi AI không chắc.
- **A khác C ở chỗ:** hai đầu của trục tự trị. Ở A, người làm toàn bộ việc nhận diện, nên nếu thất bại thì là do **người bỏ sót**. Ở C, AI làm toàn bộ việc nhận diện và ghi, người chỉ giám sát, nên nếu thất bại thì là do **AI hiểu sai mà không ai kiểm tra**.

**Vị trí trên phổ tự trị Người – AI:**

```
A ──────────────────── B ──────────────────── C
Người làm, máy gom     AI nháp, người duyệt    AI tự làm, người xử lý ngoại lệ
(User-Led)             (Co-creation)           (AI-initiated + Escalation)
```

### 🚪 Gate 2: Meaningful Options

- [x] Cùng một người dùng: sinh viên điều phối nhóm dự án
- [x] Cùng một task: lập danh sách đủ việc mentor giao trong tuần
- [x] Cùng một đích đến: danh sách không sót việc, đủ tin để gửi cho team
- [x] Cùng một bộ dữ liệu thử: `fixture/chat-log.md`
- [x] Ba cơ chế khác nhau ở **ai nhận diện việc** và **ai quyết định việc gì vào danh sách**, không khác ở màu, bố cục hay câu chữ
- [x] Phân bổ rõ ba mức trên trục tự trị, mỗi option có kịch bản thắng riêng

---

## Chặng 3: Human–AI Design Pass

### 3.1 Điểm tương tác then chốt được đưa vào thử

Nhóm không thiết kế cả ứng dụng. Chỉ rà một khoảnh khắc:

> **Nam chốt danh sách việc từ 30 tin trong fixture, trước khi gửi cho team.**

Đây là lúc 6 bẫy trong fixture lộ ra: hạn tương đối, hạn bị đổi, việc lặp ở 2 kênh, ghi tắt, thiếu người, thiếu hạn. Cũng là lúc đo được ẩn số ở Chặng 1: user có sót việc không.

Ngoài khoảnh khắc này, mọi phần khác (gửi cho team, nhắc việc, đồng bộ lịch) **không làm** trong prototype.

### 3.2 Human–AI Decision Table

| Trụ cột | **A: Người tự gom** | **B: AI nháp, người duyệt** | **C: AI tự theo dõi** |
|---|---|---|---|
| **1. Expectation** | Ghi rõ trên đầu màn hình: *"Không có AI. Bạn đánh dấu tin nào là việc, hệ thống chỉ gom lại."* Mental model khớp thực tế vì không có gì "thông minh" để kỳ vọng sai. | Dòng chú thích cạnh nút gom: *"AI đọc tin trong 2 kênh từ 23–29/11, tìm câu giao việc, hạn và người nhận. AI có thể hiểu sai hạn viết tắt hoặc hạn tương đối, và có thể bỏ sót việc. AI không đọc ảnh và file đính kèm."* Kết quả hiện là **bản nháp**, không phải danh sách đã chốt. | Thanh trạng thái thường trực: *"AI đang theo dõi Discord #general và Zalo Nhóm dự án. AI tự thêm việc khi chắc chắn, hỏi bạn khi thiếu hạn, thiếu người hoặc hạn bị đổi. AI không gửi gì cho mentor hay team nếu bạn chưa bấm."* |
| **2. Role & Agency** | **Người** nhận diện việc, gõ hạn và người phụ trách. **Máy** chỉ gộp 2 kênh theo thời gian và gom các tin đã đánh dấu. Hệ thống **Don't Act** ở mọi bước, đúng với bản chất No-Inference. | **Act:** quy đổi hạn tương đối thành ngày cụ thể, gộp việc trùng giữa 2 kênh. Lỗi nhỏ, và người duyệt sẽ thấy ngay. **Ask:** mọi mục chỉ vào danh sách khi người tick duyệt. **Don't Act:** không tự gán người khi chat không ai nhận (việc 4), không gửi danh sách cho team. | **Act:** tự thêm mục có đủ hạn rõ và người nhận rõ (việc 1) vào danh sách **riêng của Nam**. Tự cập nhật hạn khi mentor đổi hạn rõ ràng (việc 3), kèm thông báo và nút hoàn tác. **Ask:** đưa vào hàng chờ "Cần bạn xác nhận" các mục có hạn tương đối, thiếu người, ghi tắt hoặc thiếu hạn (việc 2, 4, 5, 6). **Don't Act:** không tự gửi câu hỏi cho mentor (chỉ soạn sẵn), không tự chia việc cho team, không tự gán người. |
| **Vì sao mức tự trị cân xứng với hậu quả** | Không có AI nên không có lỗi AI. Lỗi duy nhất là người tự bỏ sót, đúng như rủi ro hiện tại. | Danh sách chưa ra ngoài thì sai chỉ tốn thời gian sửa. Bước có hậu quả thật (gửi cho team) luôn để người làm. | AI chỉ được tự làm trên danh sách riêng, chưa ai khác thấy. Mọi hành động ra ngoài (gửi cho mentor, gửi cho team) đều là Ask hoặc Don't Act. |
| **Cost of Failure** | Sót việc. Lỗi **không hiện ra**, vì không có gì báo là thiếu. | AI bỏ sót một việc: lỗi **không hiện ra**, vì không có mục để duyệt. AI đoán sai hạn: hiện ra nếu người đọc tin gốc kèm theo. | AI tự thêm sai hoặc đổi hạn sai: Nam chia việc sai, có thể có người trễ hạn. Lỗi khó thấy nếu Nam không mở nhật ký thay đổi. |
| **3. Evidence & Uncertainty** | Mỗi mục trong danh sách hiện kèm tin gốc đã đánh dấu. Không có độ bất định của AI. Thay vào đó có thanh tiến độ *"Đã xem 18/30 tin"* để người biết mình còn tin chưa đọc. | Mỗi mục hiện **trích dẫn tin gốc**, có kênh và giờ. Hạn quy đổi hiện cả cụm gốc, ví dụ: *"30/11, từ 'trước buổi họp tới'"*. Mục gộp ghi *"gộp từ 2 tin"* và mở ra xem được. **Viền vàng "Cần kiểm tra"** cho mục có hạn suy ra, thiếu người hoặc thiếu hạn. Có thêm mục **"Xem 21 tin AI đã bỏ qua"** để người tự kiểm tra phần AI có thể bỏ sót. | Mỗi mục ghi *"AI tự thêm lúc T2 23/11 09:05, từ tin: '…'"*. Thay đổi hạn hiện rõ: *"2/12 → 4/12, theo tin Zalo 27/11 16:45"*. Hàng chờ **"Cần bạn xác nhận (4)"** ghi lý do không chắc cho từng mục, ví dụ: *"Không ai nhận việc này"*, *"Ghi tắt: 't4' có phải thứ 4, 2/12?"*. Có **nhật ký thay đổi** và **"Xem tin AI đã bỏ qua"**. |
| **4. Control & Recovery** | **Edit:** sửa hạn, người phụ trách, tên việc. **Reject:** bỏ đánh dấu một tin. **Undo:** bỏ đánh dấu, đánh dấu lại. Không có AI nên không cần Stop. Fallback: đây chính là cách làm thủ công. | **Stop:** dừng khi AI đang đọc, giữ lại những mục đã tìm được. **Preview:** toàn bộ là nháp. **Edit:** sửa tại chỗ. **Reject:** bỏ mục. **Undo:** hoàn tác sau khi chốt. **Fallback:** từ danh sách "tin AI bỏ qua", người tự thêm việc. Nếu AI hỏng hoàn toàn thì bỏ nháp và đánh dấu thủ công như A, các mục đã duyệt vẫn giữ nguyên. | **Stop:** nút **"Tạm dừng theo dõi"**. **Undo:** hoàn tác từng mục AI tự thêm hoặc từng lần đổi hạn, qua nhật ký thay đổi. **Edit:** sửa mục. **Reject:** bỏ mục. **Fallback:** tắt AI thì danh sách hiện có vẫn giữ nguyên, Nam chuyển sang đánh dấu thủ công như A. Câu hỏi soạn sẵn cho mentor sửa được trước khi gửi. |

### 3.3 Feedback & Data Check

- **Tác động của phản hồi:** prototype **không có** tính năng học từ phản hồi. Khi người bỏ hoặc sửa một mục, chỉ phiên hiện tại thay đổi. Không lưu sang phiên sau, không gửi về đội kỹ thuật.
- **Quyền riêng tư dữ liệu:** dữ liệu vào mô hình là tin nhắn nhóm, trong đó có tin của **người khác** (mentor, thành viên), không chỉ của Nam.
  - **A:** không đưa gì vào mô hình.
  - **B:** chỉ đọc đúng khoảng thời gian và các kênh người chọn, ở lần bấm đó.
  - **C:** đọc liên tục, nên rủi ro cao nhất. Nếu làm thật, cả nhóm và mentor cần được báo và đồng ý. Cần có nút tạm dừng, nút rút quyền truy cập kênh, và nút xoá lịch sử AI đã đọc.
  - **Prototype hôm nay chỉ dùng fixture giả lập, không dùng chat thật.**

### 🚪 Gate 3: Human Control

- [x] Cả 3 option ghi rõ người làm gì, AI làm gì
- [x] Mức tự trị cân xứng với hậu quả: AI chỉ tự làm trên danh sách riêng chưa ai thấy. Mọi hành động ra ngoài (gửi team, gửi mentor) là Ask hoặc Don't Act
- [x] Option nào cũng có đường kiểm soát và phục hồi: Edit, Reject, Undo ở cả 3; Stop ở B và C; fallback về làm thủ công mà không mất mục đã duyệt
- [x] B và C đều có "Xem tin AI đã bỏ qua", để lỗi bỏ sót (loại lỗi khó thấy nhất) có chỗ hiện ra

---
