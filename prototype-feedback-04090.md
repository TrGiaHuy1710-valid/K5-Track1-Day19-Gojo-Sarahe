# Prototype Feedback: Đinh Hoàng Phong (04090), Phiên 1

- **Người phỏng vấn:** Đinh Hoàng Phong (04090)
- **Tester / Bối cảnh:** Nguyễn Công Hoàn (đã phỏng vấn ngày 17)
- **Prototype đã thử:** bộ P1/P2/P3 của Huy ([prototype/03924/](prototype/03924/README.md))
- **Thứ tự thử:** P1 → P2 → P3 · **Ngày giờ:** 10h30 ngày 3/12
- **Đồng ý ghi âm hoặc ghi hình:** có / không (hỏi **trước** khi bật máy, rồi hỏi lại khi đã ghi)

> Ghi **hành vi và lời nói nguyên văn**. Không ghi lời khen, không ghi cảm nhận của người quan sát vào phần A.

---

## A. Ghi trong phiên (phút 0–18)

### 0–2 phút: Mở đầu và câu hỏi bối cảnh

> "Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Trong buổi này không có câu trả lời nào là đúng hay sai cả. Bạn cứ thoải mái tự do thao tác và nói to những gì mình đang suy nghĩ; mình sẽ chỉ ngồi quan sát và hạn chế tối đa việc can thiệp hay hướng dẫn để xem giao diện có tự thân giải thích được hay không nhé."

> "Gần đây bạn có từng gặp khó khăn khi phải gom lại những việc người khác giao cho bạn hoặc nhóm bạn qua tin nhắn, như Discord hay Zalo, để biết việc gì, ai làm, hạn khi nào không?" Nếu có, hỏi tiếp: "Lần gần nhất là khi nào?"

- **Trả lời** (Phong ghi lại): Hoàn phải lục khá nhiều app để tìm tin giao việc. Lần gần nhất là hôm qua (2/12).
- [ ] **Chưa từng gặp:** chỉ dùng buổi này để tìm chỗ luồng tương tác bị gãy, không dùng làm bằng chứng giá trị.

### 2–14 phút: Thử A, B, C (khoảng 4 phút mỗi option)

Người điều phối chọn thứ tự ở màn hình 1, đọc nhiệm vụ, rồi đưa chuột cho tester:

> "Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để lập danh sách đủ các việc anh Khôi đã giao trong tuần, mỗi việc có hạn và người phụ trách, sao cho bạn đủ yên tâm để gửi cho team trước buổi họp 9 giờ."

| Hành vi | P1 | P2 | P3 |
|---|---|---|---|
| **First Action:** nhìn vào đâu trước, bấm gì đầu tiên | Bấm "Thành việc" đầu tiên để tạo việc, rồi đọc các tin nhắn trong nhóm | | |
| **Hesitation:** dừng quá 3 giây ở đâu, hoặc hiểu sai điều gì | | | |
| **Evidence Checking:** có đọc nguồn, viền vàng, "Tin AI đã bỏ qua", chat gốc không | | | |
| **Control & Recovery:** khi thấy chưa ưng thì dùng nút nào (sửa, bỏ, hoàn tác, dừng, hay bế tắc) | | | |
| **Help needed:** số lần hỏi người điều phối, câu hỏi nguyên văn | | | |

**Ghi chung cho cả phiên** (Phong không tách theo từng P):
- **Hesitation / hiểu nhầm:** tưởng nút tick là để thêm thành việc, hoá ra là để đánh dấu hoàn thành việc.
- **Evidence Checking:** có xem nguồn và tin gốc.
- **Control & Recovery:** khi chưa ưng thì sửa và bỏ.
- **Help needed:** 1 lần. Hoàn hỏi về nút "Chốt kế hoạch": bấm ở đây để xuất ra Google Calendar.
- **Điểm nóng PR của Đức, form phòng lab, REST guide, Figma, "Không kịp hạn":** Phong ghi "không hỏi Đức, tôi mới hỏi Hoàn".

**Điểm nóng riêng từng option** (soạn cho bộ A/B/C, phiên này không dùng):

- **A:**
  - [ ] Bỏ sót việc survey (#25)
  - [ ] Không thấy hạn API đã đổi (#22)
  - [ ] Tính việc form phòng lab 2 lần
- **B:**
  - [ ] Bấm Giữ hết mà không đọc
  - [ ] Bỏ mục Figma
  - [ ] Mở "Tin AI đã bỏ qua"
  - [ ] Tự thêm việc survey
  - [ ] Sửa mục có viền vàng
  - [ ] Bấm Dừng
- **C:**
  - [ ] Không kiểm tra 2 mục AI tự thêm
  - [ ] Đọc dòng "AI đã đổi hạn"
  - [ ] Mở nhật ký thay đổi
  - [ ] Soạn câu hỏi cho anh Khôi
  - [ ] Bấm Tạm dừng hoặc Hoàn tác
  - [ ] Tự thêm việc survey
  - [ ] Than phiền vì bị hỏi nhiều

### 14–18 phút: Câu hỏi so sánh

1. "Đặt mình vào tình huống công việc thực tế này, bạn sẽ chọn sử dụng Option A, Option B hay Option C? Vì sao bạn lại đưa ra lựa chọn đó?"
2. "Ở phương án bạn vừa chọn, bạn muốn tự tay mình làm khâu nào nhất và bạn sẵn lòng giao khoán cho AI tự động làm khâu nào?"
3. "Điểm nào ở phương án bạn vừa chọn khiến bạn vẫn cảm thấy lấn cấn, lo lắng hoặc chưa thực sự thoải mái?"
4. *(Nếu còn thời gian, nối với ẩn số Chặng 1)* "Trước khi bấm gửi cho team, bạn có chắc danh sách đã đủ việc chưa? Điều gì làm bạn chắc hoặc chưa chắc?"

Câu trả lời (Phong ghi lại):
1. Hoàn chọn **P2**: dùng AI sẽ lọc ra các việc, chỉ cần chọn Giữ hoặc Bỏ là ra việc. Có những mục AI phân loại có thể không phải là việc.
2. ______
3. ______
4. ______

### Số liệu (chụp màn hình cuối, mục "Dành cho người điều phối"; chấm theo `fixture/answer-key.md`)

Phiên này không ghi lại số liệu.

| Chỉ số | P1 | P2 | P3 |
|---|---|---|---|
| Đủ việc (trên 6) | | | |
| Đúng hạn (trên 6) | | | |
| Mục thừa | | | |
| Thời gian (giây) | | | |
| Mở chat gốc / mở "Tin AI đã bỏ qua" / xem nguồn | | | |

---

## B. Prototype Feedback Note (phút 18–20, viết ngay sau phiên)

| Tiêu điểm | Ghi chép hành vi thực tế (fact-first) |
|---|---|
| **First Action** | P1: bấm "Thành việc" đầu tiên, rồi đọc tin nhắn trong nhóm |
| **Hesitation** | Hiểu nhầm nút tick: tưởng để thêm thành việc, thật ra để đánh dấu hoàn thành |
| **Evidence Checking** | Có xem nguồn và tin gốc |
| **Control & Recovery** | Chưa ưng thì sửa và bỏ |
| **Selected Option** | **P2** |
| **Trade-offs:** tester sẵn sàng hy sinh điều gì | |
| **Counter-evidence:** điều đi ngược kỳ vọng của nhóm | |

### 4 tầng tư duy

1. **OBSERVED** (nguyên văn hoặc thao tác, không suy đoán): Ở P1, Hoàn bấm "Thành việc" đầu tiên rồi đọc tin nhóm. Hoàn hiểu nhầm nút tick là "thêm thành việc", thật ra là "hoàn thành việc". Hoàn có xem nguồn và tin gốc; chưa ưng thì sửa và bỏ. Hoàn hỏi về "Chốt kế hoạch" để xuất ra Google Calendar. Hoàn chọn P2 vì AI lọc sẵn, chỉ cần Giữ hoặc Bỏ.
2. **INTERPRETED** (nhóm đoán vì sao): P2 rất tiện lợi vì người dùng chỉ cần trả lời "có" hoặc "không phải việc" là tạo được danh sách công việc.
3. **DECIDED — NEXT CHANGE** (đề xuất từ phiên này): **Sửa nút tick.** Hoàn tưởng nút tick là để thêm thành việc, nhưng thật ra nút đó đánh dấu hoàn thành việc. Ngoài chỗ này, Phong thấy luồng hiện tại đã khá tối ưu.
4. **STILL UNPROVEN** (chưa đủ dữ liệu sau 1 người): Hoàn có thật sự bị sót việc khi gom từ chat nhóm không. Đây là ẩn số đã nêu ở Chặng 1 và phiên này vẫn chưa trả lời được.
