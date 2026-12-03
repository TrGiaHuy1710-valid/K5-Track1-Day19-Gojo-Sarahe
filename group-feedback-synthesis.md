# Group Feedback Synthesis

Kịch bản thử (Chặng 5) và tổng hợp 3 phiên thử, Next Change (Chặng 6).

---

## Chặng 5: Kịch bản thử nghiệm

Phiếu ghi cho từng phiên: [prototype-feedback-04090.md](prototype-feedback-04090.md) (phiên 1, Phong), [prototype-feedback-03924.md](prototype-feedback-03924.md) (phiên 2 và 3, Huy). Mỗi phiếu gồm phần ghi trong phiên và phần Feedback Note của Chặng 6.

### 5.1 Câu hỏi bối cảnh và nhiệm vụ

**Relevant Context Question** (một câu duy nhất, tối đa 2 phút đầu):

> "Gần đây bạn có từng gặp khó khăn khi phải **gom lại những việc người khác giao cho bạn hoặc nhóm bạn qua tin nhắn, như Discord hay Zalo, để biết việc gì, ai làm, hạn khi nào** không?"

- **Nếu "có":** hỏi thêm một câu neo vào chuyện đã xảy ra: "Lần gần nhất là khi nào?" (bài học ngày 17: không có câu neo thì user kể chung chung).
- **Nếu "chưa":** vẫn cho thử để tìm chỗ luồng tương tác bị gãy, nhưng **không** dùng phản hồi của người đó làm bằng chứng giải pháp có giá trị.

**Outcome Task** (nói đích đến, không chỉ nút):

> "Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để **lập danh sách đủ các việc anh Khôi đã giao trong tuần, mỗi việc có hạn và người phụ trách, sao cho bạn đủ yên tâm để gửi cho team trước buổi họp 9 giờ.**"

Nhiệm vụ này giống hệt cho A, B và C, và cũng đã in sẵn ở màn hình 1 của prototype.

### 5.2 Kịch bản một buổi thử

Theo timeline chuẩn 20 phút của Chặng 6 (xem mục 6.2 bên dưới). Không cần Wizard of Oz vì kết quả AI đã dựng sẵn trong prototype.

**Thứ tự thử:** tester 1 làm ABC, tester 2 làm BCA, tester 3 làm CAB. Mục đích là để không option nào luôn được lợi vì "làm lần sau quen hơn".

### 5.3 Quan sát 7 hành vi, áp vào prototype này

| Hành vi | Cụ thể trong prototype của nhóm |
|---|---|
| **First Action** | Ở màn hình 2 của mỗi option, tester bấm gì đầu tiên? Ở B: có bấm "Gom việc bằng AI" ngay không? Ở C: có đọc thanh trạng thái "AI đang theo dõi" không, hay nhìn thẳng vào hàng chờ? |
| **Hesitation** | Các chỗ dễ dừng: các mục chưa duyệt ở B; nút "Đánh dấu đã gửi" ở C; ô "Hạn" khi AI ghi "T2 30/11" cho câu "trước buổi họp tới" |
| **Evidence read / ignored** | Có đọc khối trích dẫn tin gốc không? Có đọc viền vàng "Cần kiểm tra" và "Vì sao hỏi bạn" không? Có mở "Tin AI đã bỏ qua" không? **Đây là chỉ số chính cho ẩn số "sót việc" ở Chặng 1** |
| **Misunderstanding** | Có tưởng Giữ là gửi luôn không? Có tưởng ở C anh Khôi đã thật sự nhận được câu hỏi không? Có tưởng mục chưa duyệt vẫn vào danh sách không? |
| **Help needed** | Đếm số lần tester hỏi người điều phối, ghi nguyên văn câu hỏi |
| **Correction / Recovery** | Khi thấy mục Figma, tester bỏ bằng cách nào? Khi thấy thiếu việc survey, tester tự thêm hay bỏ qua? Có dùng hoàn tác ở C không? Có bế tắc rồi tải lại trang không? |
| **Selected Option & Trade-offs** | Câu hỏi 1–2 sau khi thử. Ghi nguyên văn **điều tester chấp nhận bỏ** |

**Hai nguồn số liệu khách quan, không phụ thuộc vào lời kể của tester:**
- **Bảng số liệu ở màn hình cuối:** thời gian làm; số lần mở chat gốc, mở "Tin AI đã bỏ qua", xem nguồn.
- **Chấm theo [fixture/answer-key.md](fixture/answer-key.md):** đủ việc, đúng hạn, mục thừa.

### 5.4 Quy tắc điều phối áp vào prototype này

1. **Chỉ tester chạm chuột.** Kể cả bước chọn thứ tự thử, người điều phối làm **trước** khi đưa máy.
2. **Cùng một nhiệm vụ** cho A, B và C. Không nhắc lại nhiệm vụ theo cách khác giữa các option.
3. **Không giải thích:**
   - viền vàng "Cần kiểm tra" và "Vì sao hỏi bạn"
   - nhãn "AI đề xuất", "AI tự thêm", "gộp từ 2 tin"
   - các nút Giữ, Bỏ, Dừng, Tạm dừng theo dõi, Hoàn tác, Đánh dấu đã gửi
   - các mục "Tin AI đã bỏ qua" và "Nhật ký thay đổi"
4. **Không lấp khoảng lặng.** Tester dừng thì người điều phối chờ, người ghi chép ghi lại chỗ dừng.
5. **Không hỏi "Bạn có thích không?".** Chỉ dùng các câu hỏi so sánh trong Feedback Note.
6. **Hỏi dội ngược.** Ví dụ tester hỏi "AI đã gửi câu hỏi cho anh Khôi chưa?" thì đáp: "Theo bạn, nó nên hoạt động thế nào thì hợp lý?"

**Ba câu hỏi cứu hộ** (chỉ dùng khi tester bế tắc quá khoảng 20 giây):
- "Bạn cứ thoải mái nói to những gì đang nghĩ nhé."
- "Bạn định làm gì tiếp theo trên màn hình này?"
- "Theo bạn, hệ thống nên phản hồi thế nào thì bạn thấy yên tâm nhất?"

### 5.5 Trước buổi thử: còn thiếu gì

- [x] **Option A:** đã có trong prototype, đủ A, B, C
- [x] Hẹn lịch với tester phiên 1: Hoàn (Phong đã hẹn)
- [ ] Hẹn lịch với tester phiên 2 và 3: Tâm và P-03924-2 (Huy hẹn)
- [ ] Mở sẵn Feedback Note của phiên mình (`prototype-feedback-<mã học viên>.md`)

---

## Chặng 6: Kiểm thử thực địa và Next Change

> ⚠️ **Phần kết quả do nhóm điền sau khi thử thật.** AI chỉ chuẩn bị khung, không được viết thay hành vi hay câu nói của tester.

### 6.1 Phân vai (nhóm 2 người, 3 tester là người đã phỏng vấn ngày 17)

| Phiên | Người dẫn | Tester | Thứ tự | Feedback Note |
|---|---|---|---|---|
| 1 | Phong | Nguyễn Công Hoàn | ABC | [prototype-feedback-04090.md](prototype-feedback-04090.md) |
| 2 | Huy | Nguyễn Văn Tâm | BCA | [prototype-feedback-03924.md](prototype-feedback-03924.md), phiên 2 |
| 3 | Huy | P-03924-2 (người thứ hai Huy phỏng vấn) | CAB | [prototype-feedback-03924.md](prototype-feedback-03924.md), phiên 3 |

- Huy dẫn 2 phiên vì ngày 17 Huy đã phỏng vấn 2 người.
- Phiên 1 và 2 có thể chạy **song song** trên 2 máy, vì link prototype mở độc lập trên từng máy.
- **Rủi ro phiên 3:** ngày 17 chưa hỏi tên và chưa xin liên hệ của P-03924-2. Nếu không tìm lại được, Huy thay bằng một sinh viên điều phối việc nhóm và ghi rõ là người thay thế. Theo ngày 17, người này ghi chú gọn và đã dùng lịch, nên là tester tốt để **tìm bằng chứng ngược**.
- Tester nào cũng thử đủ A, B và C.

### 6.2 Timeline 20 phút một phiên

| Phút | Việc |
|---|---|
| 0–2 | Câu nói mở đầu chuẩn (đã in trong Feedback Note). Xin phép ghi âm. Hỏi câu bối cảnh |
| 2–14 | Đưa chuột cho tester, đọc nhiệm vụ. Tester làm A, B, C, khoảng 4 phút mỗi option. Người dẫn **chỉ ghi, không nói** |
| 14–18 | 3 câu hỏi so sánh của đề, cộng 1 câu nối với ẩn số Chặng 1. Chụp bảng "Dành cho người điều phối" ở màn hình cuối |
| 18–20 | Viết phần B trong Feedback Note (4 tầng tư duy). Bấm "Về màn hình đầu" |

### 6.3 Bảng tổng hợp toàn đội (20 phút, điền sau 3 phiên)

| Nội dung | Feedback 1 (Hoàn) | Feedback 2 (Tâm) | Feedback 3 (P-03924-2) | Pattern hoặc điểm đối lập |
|---|---|---|---|---|
| **First Action** | Ở P1 bấm "Thành việc" đầu tiên, rồi đọc tin nhắn trong nhóm | Không ghi | Không ghi | Chỉ phiên 1 có ghi, chưa so sánh được |
| **Major Breakdown** | Tưởng nút tick là để thêm thành việc, hoá ra là để đánh dấu hoàn thành việc | Huy phải giải thích kỹ cách dùng. Tâm nói giao diện đơn giản, dễ dùng, nhưng dùng thì hơi khó | Không ghi | Ở 2/3 phiên, thao tác không tự giải thích được (nút tick; cách dùng nói chung). Ở phiên 2, "dễ nhìn" và "dễ dùng" tách nhau |
| **Control Taken** | Xem nguồn và tin gốc; chưa ưng thì sửa và bỏ. Hỏi 1 lần về nút "Chốt kế hoạch" | Không ghi | Không ghi | Chỉ phiên 1 có ghi |
| **Selected Option** | Option B (P2) | Option C (P3) | Option C (P3) | 2 người chọn C, 1 người chọn B. Cả 3 đều chọn khác dự đoán "hợp với ai" trong README của Huy (Hoàn → P3, Tâm → P2, P-03924-2 → P1) |
| **Key Trade-off** | Chấp nhận AI có thể xếp nhầm mục không phải việc, để chỉ cần Giữ hoặc Bỏ | Chấp nhận phải học cách dùng (hơi khó), để có cách trình bày trực quan | Không ghi. Tester đã quen Microsoft To Do | Người quen To Do đánh giá tốt; Tâm cần hướng dẫn. Độ dễ dùng có thể phụ thuộc vào việc đã quen To Do |
| **Bắt được việc survey bị sót?** (ẩn số Chặng 1) | P1: không ghi / P2: không ghi / P3: không ghi | Không ghi | Không ghi | Chưa phiên nào trả lời được ẩn số này |

**Quyết định của cả nhóm:**
- **Đúng MỘT Next Change:** Sửa nút tick, để người dùng không hiểu nhầm nút "hoàn thành việc" thành nút "thêm thành việc".
- **Dữ kiện từ 3 phiên dẫn tới quyết định này:**
  - Phiên 1 (Hoàn): tưởng nút tick là để thêm thành việc, hoá ra là để đánh dấu hoàn thành việc.
  - Phiên 2 (Tâm): không ghi thao tác từng bước, nên không xác nhận cũng không bác bỏ lỗi nút tick. Tâm cần được giải thích kỹ mới dùng được, cùng hướng với phiên 1: giao diện chưa tự giải thích được thao tác.
  - Phiên 3 (P-03924-2): không ghi thao tác từng bước, không có dữ kiện về nút tick.
- **Điều vẫn chưa chứng minh được sau 3 phiên:** Hoàn có thật sự bị sót việc khi gom từ chat nhóm không (ẩn số Chặng 1). Phiên 1 cho thấy Hoàn phải lục nhiều app, nhưng chưa thấy một việc cụ thể nào đã bị sót.

### 6.4 Cách đọc kết quả (nhóm thống nhất **trước** khi thử, để không giải thích theo ý mình sau khi thử)

| Nếu thấy | Thì Next Change có thể là | Vì sao |
|---|---|---|
| Ở B và C, tester **không mở "Tin AI đã bỏ qua"** và **không bắt được** việc survey bị sót | Đưa lỗi bỏ sót ra trước mắt: ví dụ ghi "AI có thể đã bỏ sót: 1 tin có dạng giao việc" ngay đầu danh sách | Chỗ yếu nhất ở Chặng 3 là lỗi bỏ sót không hiện ra. Nếu tester không tự tìm thì chỗ đó chưa được xử lý |
| Ở B, tester **bấm Giữ hết** mà không đọc viền vàng | Đổi cách duyệt: chỉ bắt duyệt các mục có viền vàng, mục chắc chắn thì tự giữ | Duyệt mọi mục đang gây "gật đầu theo AI" |
| Ở C, tester **không tin** các mục AI tự thêm và mở nhật ký kiểm tra lại từng mục | Bỏ Act ở C, chuyển về mô hình B | Tự động không tiết kiệm được công nếu user vẫn kiểm tra lại hết |
| Ở A, tester tự tìm **đủ 6 việc** và nhanh gần bằng B | Xem lại cả bài toán: sót việc có thể không phải pain thật | Đây là bằng chứng ngược cho Consequence ở Chặng 1 |

Bảng trên là **giả định chuẩn bị trước**, không phải kết quả.

**Không được làm:**
- Kết luận chỉ bằng đếm phiếu kiểu "3/3 chọn B". Mỗi lựa chọn phải kèm hành vi và lý do.
- Nói "giải pháp đã thành công" hay "sẵn sàng ra thị trường" sau 3 phiên.

### 🚪 Gate 5: Learning, Not Praise

- [ ] 3 Feedback Note độc lập, mỗi người dẫn tự viết phần của phiên mình
- [ ] Chỉ ra được pattern lặp lại hoặc mâu thuẫn giữa 3 tester (cột cuối của 6.3)
- [ ] Chốt đúng 1 Next Change, có dẫn hành vi cụ thể
- [ ] Nêu 1 ẩn số vẫn chưa chứng minh được

---
