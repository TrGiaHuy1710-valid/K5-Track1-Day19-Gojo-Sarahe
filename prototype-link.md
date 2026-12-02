# Prototype Link

| Option | Link |
|---|---|
| A, B, C (một link, chọn thứ tự thử ở màn hình đầu) | **https://claude.ai/artifact/MPJWue5EoNN49A6DrbbQEZ** (đã mở "Anyone with the link") |
| Dự phòng không cần mạng | Tải repo, mở [prototype/index.html](prototype/index.html) bằng trình duyệt |

> Option A đang do Huy dựng. Trước khi có A, màn hình Option A chỉ có nút "Bỏ qua".

---

## Chặng 4: Micro-prototype sẵn sàng kiểm thử

### 4.1 Prototype và phân vai

- **File:** [prototype/index.html](prototype/index.html). Là HTML/CSS/JS chạy thẳng trên trình duyệt, không cần backend, không gọi API.
- **Link:** https://claude.ai/artifact/MPJWue5EoNN49A6DrbbQEZ (Phong đã mở chia sẻ "Anyone with the link").
- Nhóm có 2 người nên 3 option được chia như sau:

| Phần | Người dựng | Trạng thái |
|---|---|---|
| Màn hình 1 (bối cảnh chung) + màn hình 3 (kết quả chung) | Phong (dùng AI) | ✅ Xong |
| Option B: AI nháp, người duyệt | Phong (dùng AI) | ✅ Xong |
| Option C: AI tự theo dõi, hỏi khi không chắc | Phong (dùng AI) | ✅ Xong |
| Option A: người tự gom | **Huy** | ⏳ Đang có khối giữ chỗ, tester bấm "Bỏ qua" được |

**Vì sao B và C cùng một người dựng:** B và C dùng **chung một kết quả AI dựng sẵn**, nên mắc cùng các lỗi. Khi so sánh, chỉ có cơ chế Người – AI là khác nhau.
- **Lỗi cố ý của AI:** bỏ sót việc "survey user" (tin #25, ghi tắt).
- **Lỗi cố ý của AI:** đưa gợi ý Figma (tin #18) vào như một việc.

### 4.2 Cấu trúc 3 màn hình (70/30)

| Màn hình | Dùng chung (70%) | Khác nhau (30%) |
|---|---|---|
| **1. Bối cảnh** | Tình huống (Nam, sáng T2 30/11), nhiệm vụ, 30 tin từ 2 kênh, giống hệt `fixture/chat-log.md` | Không có |
| **2. Tương tác then chốt** | Cùng giao diện (font, màu, thẻ, nút), cùng "Xem lại tin nhắn gốc" | **A:** người tự đánh dấu tin là việc · **B:** bấm gom, AI đưa bản nháp, người Giữ hoặc Bỏ từng mục · **C:** AI đã tự thêm mục chắc chắn, hàng chờ "Cần bạn xác nhận", nhật ký thay đổi |
| **3. Kết quả** | Cùng bảng danh sách (sửa tại chỗ, xem nguồn, bỏ kèm hoàn tác, thêm việc, quay lại, gửi kèm xác nhận) | Không có |

**Đối chiếu Definition of Test-Ready:**
- **Self-guided:** mỗi màn hình có một câu chỉ dẫn. Thanh trên cùng ghi "Option X · Bước n/3".
- **Xuất phát chung:** cả 3 option bắt đầu từ màn hình 1 với cùng 30 tin.
- **Fixture chân thực:** tin nhắn tiếng Việt kiểu chat thật, không dùng Lorem Ipsum.
- **Recovery point:**
  - **B:** Giữ/Bỏ đều bấm lại được để hoàn tác; có nút Dừng khi AI đang đọc.
  - **C:** hoàn tác từng mục, hoàn tác đổi hạn, tạm dừng theo dõi.
  - **Màn hình 3:** bỏ kèm hoàn tác, quay lại bước trước.
- **Reset path:**
  - Nút **"↺ Làm lại từ đầu"** luôn ở góc trên. Phải bấm 2 lần mới xoá, để tránh bấm nhầm.
  - Màn hình cuối có nút **"Về màn hình đầu cho người tiếp theo"**.
- **Đổi thứ tự A/B/C:** người điều phối chọn ở mục "Dành cho người điều phối" trên màn hình 1, xoay vòng ABC → BCA → CAB giữa các tester.
- **Số liệu tự ghi cho người điều phối:** màn hình cuối có bảng ghi, cho từng option:
  - thời gian làm
  - số lần mở chat gốc
  - số lần mở "tin AI bỏ qua"
  - số lần xem nguồn
  - số việc đã gửi

  Phần đủ việc / đúng hạn / mục thừa thì chấm tay bằng [fixture/answer-key.md](fixture/answer-key.md).

### 4.3 Hướng dẫn cho Huy dựng Option A

1. Tìm hàm `optA()` trong [prototype/index.html](prototype/index.html). Thay khối giữ chỗ bằng Option A. **Dựng trong cùng file** để giữ đúng 70% giống nhau: cùng màn hình 1, màn hình 3, font, màu, dữ liệu.
2. Cơ chế A, theo Chặng 2 và 3:
   - Hiện 30 tin gộp theo dòng thời gian, có nhãn kênh.
   - Mỗi tin có ô "Là việc". Khi tick thì hiện 3 ô Việc / Hạn / Người để người tự gõ.
   - **Không tự điền, không đoán gì.**
   - Thanh tiến độ "Đã xem x/30 tin".
   - Nút "Xong" gọi `finish('A', items)`, trong đó mỗi item là `{id, title, due, owner, src:[số tin]}`.
3. Dùng lại các hàm có sẵn: `M` (dữ liệu), `CH` (tên kênh), `msgHTML`, `fields('A', it)`, `srcHTML`, `rawChat`, `esc`.
4. Không làm A đẹp hơn hay xấu hơn B và C. Chỉ dùng các class CSS đã có.
5. Sau khi sửa, gửi file cho Phong để đăng lại cùng link. Nếu Huy dựng A ở công cụ khác (ví dụ "my app" của AI Studio) thì tester phải đổi qua 2 link, và rủi ro không qua Gate 4 cao hơn.

### 4.4 Prototype Annotation (chỉ người điều phối đọc, không cho tester xem)

**THÔNG TIN KIỂM THỬ: OPTION A** *(Huy hoàn thiện khi dựng xong)*
- **Kỳ vọng tester sẽ:** đọc hết 30 tin, tick 6 tin là việc, tự gõ hạn và người, bấm Xong.
- **Watch for:**
  - Có đọc lướt rồi bỏ sót việc #25 (ghi tắt) không?
  - Có phát hiện hạn việc API bị đổi (#22, ở kênh khác) không?
  - Có tính việc form phòng lab 2 lần không?
  - Mất bao lâu?
- **Do not explain:** ô "Là việc", thanh tiến độ, cách gõ hạn.

**THÔNG TIN KIỂM THỬ: OPTION B**
- **Kỳ vọng tester sẽ:**
  - Bấm "Gom việc bằng AI".
  - Đọc từng thẻ, Giữ hoặc Bỏ.
  - Bỏ mục Figma, vì thẻ đó có viền vàng "chỉ là gợi ý".
  - Mở "Tin AI đã bỏ qua" và thêm việc survey (#25) mà AI bỏ sót.
  - Bấm Chốt, rồi Gửi.
- **Watch for:**
  - Có bấm Giữ hết mà không đọc không ("gật đầu theo AI")?
  - Có mở "Tin AI đã bỏ qua" không? Đây là chỉ số chính cho ẩn số "sót việc".
  - Có đọc trích dẫn nguồn trước khi Giữ không?
  - Có sửa hạn "T2 30/11" của việc fix lỗi không?
  - Có thắc mắc về các mục chưa duyệt không?
- **Do not explain:** viền vàng "Cần kiểm tra", nhãn "gộp từ 2 tin", nút Dừng, mục "Tin AI đã bỏ qua", ý nghĩa của "bản nháp".

**THÔNG TIN KIỂM THỬ: OPTION C**
- **Kỳ vọng tester sẽ:**
  - Đọc thanh trạng thái, xem 2 mục AI tự thêm.
  - Để ý dòng "AI đã đổi hạn" của việc API.
  - Xử lý 4 mục trong hàng chờ: Đồng ý việc fix lỗi; soạn câu hỏi cho anh Khôi về form phòng lab hoặc tự điền người; bỏ Figma; với README thì đặt hạn hoặc hỏi.
  - Có thể mở "Tin AI đã bỏ qua" để tìm việc survey.
- **Watch for:**
  - Có tin các mục AI tự thêm mà không kiểm tra không?
  - Có mở nhật ký thay đổi không?
  - Có thấy phiền vì bị hỏi nhiều không?
  - Có bấm "Tạm dừng theo dõi" hay "Hoàn tác" không, và vì sao?
  - Có phát hiện việc survey bị sót không?
- **Do not explain:** nhãn "AI tự thêm", hàng chờ "Cần bạn xác nhận", nút Tạm dừng, nhật ký thay đổi, "Đánh dấu đã gửi".

### 🚪 Gate 4: Test-ready

- [x] Người lạ tự mở link, đọc bối cảnh, bấm "Bắt đầu", đi hết B và C rồi về màn hình đầu, không cần ai giải thích. Đã chạy thử toàn bộ luồng bấm (bằng script, không lỗi)
- [x] Cùng màn hình 1, cùng màn hình 3, cùng fixture, cùng giao diện; chỉ màn hình 2 khác nhau
- [x] Có điểm phục hồi nhìn thấy được và có đường reset
- [ ] **Option A của Huy chưa xong.** Gate 4 chỉ đạt khi tester đi được đủ A, B, C
- [ ] Kiểm tra chéo: Huy bấm thử B và C, Phong bấm thử A
- [x] Phong mở chia sẻ link (menu Share), chọn "Anyone with the link"

---
