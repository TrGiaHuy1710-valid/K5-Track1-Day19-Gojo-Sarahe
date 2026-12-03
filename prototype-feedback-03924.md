# Prototype Feedback: Trịnh Gia Huy (03924)

Huy dẫn 2 phiên vì ngày 17 Huy đã phỏng vấn 2 người. Mỗi phiên là một mục bên dưới.

- **Prototype đã thử:** bộ P1/P2/P3 của Huy ([prototype/03924/](prototype/03924/README.md)), cùng bộ Phong dùng ở phiên 1. Trong phiếu này **A = P1, B = P2, C = P3**, khớp với thứ tự chọn ở màn hình 1 (BCA = P2 → P3 → P1).
- **Thời lượng thực tế:** mỗi phiên khoảng **10 phút**, ngắn hơn kịch bản 20 phút. Huy không chạy đủ từng bước theo mốc phút và không ghi số liệu ở màn hình "Dành cho người điều phối". Ô nào để `không ghi` là không có dữ liệu, không phải "không xảy ra".

## Phiên 2: Feedback Note 2

- **Người phỏng vấn:** Trịnh Gia Huy (03924)
- **Tester / Bối cảnh:** Nguyễn Văn Tâm (đã phỏng vấn ngày 17)
- **Thứ tự thử:** BCA (P2 → P3 → P1) · **Ngày giờ:** 03/12/2026 - 10.am
- **Đồng ý ghi âm hoặc ghi hình:** có

---

### A. Ghi trong phiên (khoảng 10 phút)

**Câu hỏi bối cảnh** (có gom việc từ Discord/Zalo không, lần gần nhất khi nào):

- **Trả lời:** không ghi.

**Thử 3 option:**

| Hành vi | A (P1) | B (P2) | C (P3) |
|---|---|---|---|
| **First Action** | không ghi | không ghi | không ghi |
| **Hesitation** | không ghi | không ghi | không ghi |
| **Evidence Checking** | không ghi | không ghi | không ghi |
| **Control & Recovery** | không ghi | không ghi | không ghi |
| **Help needed** | không ghi riêng | không ghi riêng | Huy phải giải thích kỹ cách dùng |

**Ghi chung cho cả phiên** (Huy không tách theo từng option):

- **Help needed:** Huy phải **giải thích kỹ cách sử dụng** thì Tâm mới làm tiếp được. Không ghi số lần hỏi và câu hỏi nguyên văn.
- **Nhận xét của Tâm (Huy ghi lại, không nguyên văn):**
  - Giao diện **đơn giản, dễ dùng**.
  - Thích **C (P3)** vì **trực quan**.
  - Nhưng dùng thì **hơi khó**.

**Điểm nóng riêng từng option:** danh sách trong khung được soạn cho bộ A/B/C của nhóm (survey #25, viền vàng, "AI đã đổi hạn"...). Phiên này dùng P1/P2/P3 nên không đánh dấu.

**Câu hỏi so sánh:**

1. **Chọn option nào, vì sao:** C (P3), vì trực quan.
2. **Muốn tự làm khâu nào, giao AI khâu nào:** không ghi.
3. **Điểm còn lấn cấn:** hơi khó dùng, phải được giải thích mới dùng được.
4. **Có chắc danh sách đã đủ việc không:** không hỏi.

**Số liệu:** không ghi (không chụp màn hình "Dành cho người điều phối").

---

### B. Prototype Feedback Note

| Tiêu điểm | Ghi chép hành vi thực tế (fact-first) |
|---|---|
| **First Action** | Không ghi |
| **Hesitation** | Không dùng được khi chưa có hướng dẫn; Huy phải giải thích kỹ cách dùng |
| **Evidence Checking** | Không ghi |
| **Control & Recovery** | Không ghi |
| **Selected Option** | Option C (P3) |
| **Trade-offs:** tester sẵn sàng hy sinh điều gì | Chấp nhận phải học cách dùng (hơi khó) để đổi lấy cách trình bày trực quan |
| **Counter-evidence:** điều đi ngược kỳ vọng của nhóm | README của Huy đoán Tâm hợp **P2** (ghi rải rác, muốn duyệt từng việc). Tâm lại chọn **P3**. Tâm cũng nói giao diện "dễ dùng" nhưng vẫn cần giải thích kỹ mới dùng được |

### 4 tầng tư duy

1. **OBSERVED:**
   - Huy phải giải thích kỹ cách dùng trong phiên.
   - Tâm nói giao diện đơn giản, dễ dùng.
   - Tâm chọn C (P3) vì trực quan.
   - Tâm nói dùng thì hơi khó.
2. **INTERPRETED:** "Dễ nhìn" và "dễ dùng" đang tách nhau.
   - Bố cục kiểu To Do (danh sách, khung chi tiết, Lịch) đọc được ngay.
   - Cơ chế phía sau không tự giải thích được: AI tự thêm việc, hàng chờ "Cần bạn xác nhận", vì sao một việc lên hay không lên Lịch.
   - Có thể Tâm thích P3 vì phần nhìn (việc tự hiện ra, có Lịch), chưa chắc vì cách AI tự làm.
3. **DECIDED — NEXT CHANGE (đề xuất từ phiên này):** Thêm hướng dẫn ngay trong màn hình ở lần mở đầu tiên của P3.
   - Nội dung: 3 bước ngắn, chỉ vào đúng chỗ. "AI đã tự thêm những việc này", "Việc ở đây cần bạn xác nhận", "Việc đủ thông tin sẽ lên Lịch".
   - Mục tiêu: người dùng không cần người điều phối giải thích.
   - Đây là đề xuất của phiên 2. Next Change chung của nhóm vẫn là sửa nút tick.
4. **STILL UNPROVEN:**
   - Nếu có hướng dẫn trong màn hình, Tâm có tự dùng được P3 không?
   - Tâm chọn P3 vì cơ chế AI tự theo dõi, hay chỉ vì P3 trông đầy đủ nhất?
   - Phiên 10 phút không có số liệu đủ việc, đúng hạn, nên chưa biết P3 có giúp Tâm gom đúng việc hơn không.

---

## Phiên 3: Feedback Note 3

- **Người phỏng vấn:** Trịnh Gia Huy (03924)
- **Tester / Bối cảnh:** P-03924-2, người thứ hai Huy phỏng vấn ngày 17 (ngày 17 chưa hỏi tên). Đã quen dùng Microsoft To Do.
- **Thứ tự thử:** CAB (P3 → P1 → P2) · **Ngày giờ:** 03/12/2026, giờ: ______
- **Đồng ý ghi âm hoặc ghi hình:** có / không

---

### A. Ghi trong phiên (khoảng 10 phút)

**Câu hỏi bối cảnh** (có gom việc từ Discord/Zalo không, lần gần nhất khi nào):

- **Trả lời:** không ghi.

**Thử 3 option:**

| Hành vi | A (P1) | B (P2) | C (P3) |
|---|---|---|---|
| **First Action** | không ghi | không ghi | không ghi |
| **Hesitation** | không ghi | không ghi | không ghi |
| **Evidence Checking** | không ghi | không ghi | không ghi |
| **Control & Recovery** | không ghi | không ghi | không ghi |
| **Help needed** | không ghi | không ghi | không ghi |

**Ghi chung cho cả phiên:**

- **Bối cảnh dùng công cụ:** tester đã quen Microsoft To Do.
- **Nhận xét của tester (Huy ghi lại, không nguyên văn):** thích **C (P3)**, đánh giá tốt.

**Điểm nóng riêng từng option:** danh sách trong khung được soạn cho bộ A/B/C của nhóm. Phiên này dùng P1/P2/P3 nên không đánh dấu.

**Câu hỏi so sánh:**

1. **Chọn option nào, vì sao:** C (P3). Lý do cụ thể: không ghi.
2. **Muốn tự làm khâu nào, giao AI khâu nào:** không ghi.
3. **Điểm còn lấn cấn:** không ghi.
4. **Có chắc danh sách đã đủ việc không:** không hỏi.

**Số liệu:** không ghi (không chụp màn hình "Dành cho người điều phối").

---

### B. Prototype Feedback Note

| Tiêu điểm | Ghi chép hành vi thực tế (fact-first) |
|---|---|
| **First Action** | Không ghi |
| **Hesitation** | Không ghi |
| **Evidence Checking** | Không ghi |
| **Control & Recovery** | Không ghi |
| **Selected Option** | Option C (P3) |
| **Trade-offs:** tester sẵn sàng hy sinh điều gì | Không ghi |
| **Counter-evidence:** điều đi ngược kỳ vọng của nhóm | README của Huy đoán người này hợp **P1**, vì ngày 17 họ tự ghi theo trang từng ngày và đặt việc có giờ vào lịch. Họ lại chọn **P3**, mức giao quyền cho AI cao nhất |

### 4 tầng tư duy

1. **OBSERVED:**
   - Tester đã quen Microsoft To Do.
   - Tester chọn C (P3) và đánh giá tốt.
2. **INTERPRETED:** Bố cục mượn từ To Do có thể đã giúp tester này vào việc nhanh.
   - Đối chiếu với phiên 2: Tâm cần giải thích kỹ, còn người quen To Do thì không ghi nhận khó khăn.
   - Nếu đúng vậy, độ dễ dùng phụ thuộc vào việc người dùng đã quen To Do hay chưa, chứ không chỉ do thiết kế.
3. **DECIDED — NEXT CHANGE (đề xuất từ phiên này):**
   - Giữ bố cục kiểu To Do.
   - Đề xuất cùng hướng với phiên 2: phần hướng dẫn trong màn hình nhắm vào **cơ chế AI của P3**, không nhắm vào bố cục.
4. **STILL UNPROVEN:**
   - Tester chọn P3 vì cơ chế AI tự theo dõi chat nhóm, hay vì giao diện giống app đã quen?
   - Thứ tự CAB cho P3 thử đầu tiên. Chưa loại được việc tester chọn P3 một phần vì đó là bản thấy đầu tiên.

---

## Ghi chung cho 2 phiên của Huy

- **Lặp lại:** cả Tâm và P-03924-2 đều chọn **C (P3)**.
  - Phiên 1 của Phong, Hoàn chọn **P2**, dù README đoán Hoàn hợp P3.
  - Cả 3 tester đều chọn khác với dự đoán "hợp với ai" trong README của Huy.
- **Đối lập:** người quen To Do đánh giá tốt; Tâm thấy dễ nhìn nhưng dùng thì hơi khó và cần giải thích.
- **Giới hạn dữ liệu:**
  - 2 phiên chỉ khoảng 10 phút.
  - Không có ghi chép nguyên văn, First Action, hay số liệu đủ việc / đúng hạn.
  - Phiếu này chỉ dùng được cho **lựa chọn option** và **mức cần hướng dẫn**, chưa đủ để kết luận P3 giúp gom việc tốt hơn.
