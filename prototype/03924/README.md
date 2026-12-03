# Hướng của Huy (03924): extension ghi nhanh + xếp lịch theo mô tả bản thân

> Thư mục này là phần **khám phá riêng của Huy**. Nó không thay thế bộ A/B/C nhóm đã chốt trong [README](../../README.md) và [prototype/index.html](../index.html). Xem mục 6 về cách nối với kế hoạch nhóm.

Mở [index.html](index.html) bằng trình duyệt (chạy thẳng từ file, không cần server).

## 1. Ý tưởng gốc

- Một **extension trình duyệt** để ghi nhanh việc.
- Người dùng tự viết **mô tả bản thân**, giống một system prompt: mình là ai, lịch học/làm thế nào, giờ nào làm bài tốt, ưu tiên gì.
- Ghi chú được **tự chấm mức ưu tiên**. Nhưng hệ thống **không biết mỗi việc cần bao lâu**.
- Lõi là **thuật toán xếp lịch** dựa trên mô tả của người dùng.
- Đọc **Zalo, Discord, tin nhắn** để tìm việc là một chế độ riêng: **chế độ nhóm**.

## 2. Đối chiếu với bằng chứng ngày 17

Nguồn: [Insight Summary ngày 17](https://github.com/Phog2811/K5-Track1-Day17-GojoSatoru#4-insight-summary). Ngày 17 chỉ có 3 cuộc phỏng vấn ngắn (2–4 phút).

| Thành phần của ý tưởng | Bằng chứng ngày 17 | Đánh giá |
|---|---|---|
| Ghi nhanh vào một chỗ | Tâm ghi ở giấy, máy tính, Excel; mất "10-15 phút" tìm lại. Hoàn lục Discord, Zalo. **Ngược lại:** người 2 đã ghi một chỗ và thấy "dễ theo dõi". | Có ủng hộ, 2/3 người |
| Chế độ nhóm (đọc Zalo, Discord) | Hoàn lục Discord, Zalo để gom task mentor giao. Cả 3/3 người: việc đến từ người khác (mentor, họp, nhóm). | **Ủng hộ mạnh nhất.** Đây cũng là hướng nhóm đã chốt |
| Tự chấm ưu tiên | Không ai kể khó chọn việc nào làm trước. Ngày 17 không hỏi câu này. | Chưa có bằng chứng |
| Xếp lịch | **Bằng chứng ngược:** người 2 đã đặt việc có giờ vào lịch, lịch tự báo. Hoàn biết hạn nhờ lịch gặp mentor cố định. Nhóm đã loại hướng #2, #3 trong Parking Lot vì lý do này. | **Giả định rủi ro nhất** |
| Thời lượng cần cho mỗi việc | Chưa ai kể bị dồn việc vì ước lượng sai (Pain C chưa có tín hiệu). | Chưa có bằng chứng, và là chỗ thuật toán dễ sai nhất |

**Kết luận:** phần có bằng chứng nhất là chế độ nhóm (P3). Phần xếp lịch là giả định chưa được kiểm, nên 3 prototype dùng để **kiểm tra** nó, không coi là đã đúng.

## 3. Đề xuất chỉnh ý tưởng (đã đưa vào prototype)

1. **Không để thuật toán đoán thời lượng một cách âm thầm.** Thời lượng là ô nhìn thấy được: người tự nhập (P1), hoặc AI ước lượng kèm lý do và độ tin, và **hỏi** khi không có căn cứ (P2, P3). Việc chưa có thời lượng thì không xếp và được báo ra.
2. **Mô tả tự do phải có bước "AI hiểu bạn như sau".** Mỗi khung giờ được trích về đúng câu gốc; chỗ AI đoán (ví dụ "cuối tuần thì rảnh" thì là mấy giờ) được đánh dấu; người bật/tắt được. Tránh việc AI hiểu sai mà người không biết.
3. **Thuật toán xếp lịch là luật cứng, giải thích được, không dùng LLM:**
   - việc hạn sớm trước, cùng hạn thì ưu tiên cao trước;
   - lấp vào khoảng trống sớm nhất trong khung giờ làm bài, trừ lịch bận;
   - nếu việc ưu tiên cao không kịp hạn, thử dời việc ưu tiên thấp hơn ra sau, **chỉ khi việc dời đó giúp kịp hạn thật**;
   - mỗi khối có nút "Vì sao ở đây?", và người có thể "Giữ việc này đúng hạn" để đổi lựa chọn.
4. **Ưu tiên luôn kèm lý do và người đổi được:** từ khoá do người đặt (P1) hoặc AI gợi ý kèm câu trong mô tả (P2, P3).
5. **Chế độ nhóm chỉ đọc khi người bật**, kế hoạch là riêng của người đó, không gửi gì ra ngoài nếu chưa bấm, có Tạm dừng và Ngắt kết nối (xoá mục chỉ đến từ tin nhóm), có nhắc báo cho nhóm vì đọc cả tin của người khác.
6. **Khả thi kỹ thuật của đọc Zalo cần kiểm tra trước khi làm thật.** Theo hiểu biết của nhóm, Zalo không có API công khai để đọc tin nhắn cá nhân hay nhóm (API chính thức dành cho Official Account). Extension có thể chỉ đọc được trang Zalo Web đang mở, cách này dễ vỡ và cần xem điều khoản. Discord đọc được qua bot nếu server cho phép. Phương án dự phòng: người dùng tự chia sẻ hoặc dán tin vào extension.

## 4. Ba prototype

### Giao diện chung (học từ Microsoft To Do)

| Học từ To Do | Ở GhiNhanh |
|---|---|
| Sidebar: My Day, Important, Planned, Tasks | **Hôm nay**, **Quan trọng**, **Cá nhân**, **Team**, **Lịch**, **Hồ sơ** |
| Hàng việc: vòng tròn đánh dấu xong, ngôi sao, dòng phụ tên danh sách | Như vậy, thêm dòng phụ: hạn (đỏ nếu hôm nay/quá hạn), thời lượng, ưu tiên, nhãn "Nháp AI", "AI tự thêm", "Cần bạn xác nhận" |
| Khung chi tiết bên phải khi bấm một việc | Hạn, thời lượng, ưu tiên (kèm lý do và độ tin của AI), người nhận (việc team), nguồn (ghi chú/tin nhắn gốc), "Trên lịch · Vì sao ở đây?" |
| Thanh "Add a task" dưới đáy | "Ghi nhanh một việc" / "Thêm việc cho team" |
| Gắn sao = Important | Gắn sao = ưu tiên Cao (bỏ sao thì trả lại ưu tiên cũ) |

**Phần thêm so với To Do:**
- **Team:** việc lấy từ chat nhóm, có người nhận. Lọc "Việc của tôi / Chưa ai nhận / Tất cả". Nam là **Điều phối**, nên việc chưa ai nhận hiện ở "Việc của tôi" để Nam quyết giao cho ai.
- **Lịch:** lưới tuần (điện thoại: danh sách theo ngày). Chỉ gồm việc **đã đủ thông tin** (đã chốt, có thời lượng) của **cá nhân** và **việc team thuộc vai trò của bạn** (giao cho Nam, "Mỗi người", "Cả nhóm"). Việc team của người khác không lên lịch của bạn. Việc team trùng ghi chú cá nhân (slide demo) chỉ xếp một lần. Màu teal = cá nhân, tím = team, sọc = bận cố định; luôn có chữ đi kèm, không chỉ dựa vào màu.
- Mục "Chưa lên lịch được" ở đầu Lịch: việc thiếu thời lượng, không kịp hạn (kèm "Giữ việc này đúng hạn"), hết chỗ.

Cả 3 giải **cùng một nhiệm vụ**, dùng **cùng bối cảnh** (Nam, sáng T2 30/11, cùng mô tả bản thân, 11 ghi chú, 30 tin nhóm), **cùng giao diện**, **cùng thuật toán xếp lịch** và **cùng màn hình Lịch**. Chỉ khác ở chỗ **ai biến ghi chú và tin nhắn thành việc** và **AI được tự làm đến đâu**.

```
P1 ──────────────────────── P2 ──────────────────────── P3
Người hiểu ghi chú,          AI hiểu ghi chú, lập nháp,    AI tự theo dõi cả ghi chú và
luật cứng + thuật toán xếp    người duyệt từng việc         chat nhóm, tự thêm khi chắc,
(không AI)                    (Co-creation)                 hỏi khi không chắc (Autonomous + Escalation)
```

### P1 · Tự ước lượng, máy xếp ([p1.html](p1.html))

- **Cơ chế:** khung giờ khai báo bằng biểu mẫu (Hồ sơ). Ở Cá nhân, người bấm "Thành việc" hoặc "Không phải việc" cho từng ghi chú, rồi nhập thời lượng ở khung chi tiết. Ở Team, người đọc 30 tin và bấm "Tạo việc", tự chọn người nhận. Ưu tiên tính bằng từ khoá người đặt (ví dụ "thi, nộp, BTL" → Cao). Hạn chỉ tự điền khi có ngày dạng `3/12`, không suy luận "cuối tháng", "T6".
- **Ưu điểm:** minh bạch hoàn toàn; thời lượng do người hiểu mình nhất nhập; không đưa dữ liệu vào mô hình; dễ làm thật (không cần AI).
- **Nhược điểm:** tốn công nhất (tick, chọn hạn, chọn thời lượng cho từng việc); nếu người ước lượng thiếu (Pain C) thì lịch vẫn sai; bỏ sót các hạn viết tắt như "cuối tháng" (= hôm nay).
- **Hợp với ai:** người đã quen tự lên kế hoạch, ghi một chỗ, không tin AI. Gần với **người 2 của Huy** (ghi theo trang từng ngày, đặt việc có giờ vào lịch).
- **Thắng nếu:** người dùng không tin AI, hoặc số việc ít.

### P2 · AI lập nháp, bạn duyệt ([p2.html](p2.html))

- **Cơ chế:** người viết mô tả tự do. Ở Cá nhân, khi người bấm "AI đọc ghi chú", AI tách việc / không phải việc, đoán hạn ("cuối tháng" → hôm nay), gợi ý ưu tiên kèm câu trích từ mô tả, ước lượng thời lượng kèm độ tin, và **hỏi** khi không đoán được (ôn thi). Ở Team, khi người bấm "AI gom việc từ chat", AI tìm việc, hạn, người nhận, gộp tin trùng 2 kênh, phát hiện hạn bị đổi. Mọi kết quả là **nháp**: không việc nào lên lịch nếu chưa bấm Giữ.
- **Ưu điểm:** ít thao tác hơn P1; bắt được hạn viết tắt; người vẫn quyết từng việc; mô tả tự do dễ nhập hơn biểu mẫu.
- **Nhược điểm:** dễ "gật đầu theo AI" khi duyệt nhanh; ước lượng thời lượng của AI có thể sai mà người không để ý (slide 2h, thực tế 3h); cần mô tả bản thân đủ tốt; đưa ghi chú vào mô hình.
- **Hợp với ai:** người ôm nhiều loại việc, ghi rải rác, muốn nhanh nhưng vẫn muốn duyệt. Gần với **Tâm** (ghi ở giấy, máy tính, Excel; ghi cả ý tưởng lẫn việc được giao).
- **Thắng nếu:** người dùng muốn nhanh nhưng cần kiểm soát trước khi tin kế hoạch.

### P3 · Chế độ nhóm: AI theo dõi Zalo/Discord ([p3.html](p3.html))

- **Cơ chế:** AI tự xử lý ghi chú ngay khi mở: việc có độ tin cao hoặc trung bình được tự thêm, việc độ tin thấp hoặc không đoán được thời lượng vào "Cần bạn xác nhận". Ở Team, người bật chế độ nhóm (đọc tin từ [fixture/chat-log.md](../../fixture/chat-log.md) của nhóm), AI tự thêm việc chắc chắn, gộp ghi chú với tin trùng, đưa việc chưa ai nhận và việc thiếu hạn vào hàng chờ kèm tin soạn sẵn để hỏi lại. Có nhật ký thay đổi, Tạm dừng, Ngắt kết nối.
- **Ưu điểm:** đúng hành vi đã thấy ở ngày 17 (Hoàn lục Discord, Zalo); bắt được việc mà ghi chú cá nhân không thấy (PR của Đức thật ra gấp; form phòng lab không ai nhận); ít công nhất.
- **Nhược điểm:** người ít kiểm soát nhất, AI tự thêm sai thì khó thấy (cố ý: "Đọc REST guide" được tự thêm); đọc tin của người khác, rủi ro riêng tư cao nhất; khả thi kỹ thuật với Zalo chưa chắc (mục 3.6); hàng chờ dài có thể gây phiền.
- **Hợp với ai:** người điều phối nhóm, việc đến từ mentor qua chat. Gần với **Hoàn**.
- **Thắng nếu:** sót việc từ chat nhóm là hậu quả thật, và người dùng chấp nhận giao quyền cho AI.

### Human control ở cả 3

| | P1 | P2 | P3 |
|---|---|---|---|
| **Expectation** | "Không có AI" ghi ngay trên phần ghi chú và tin nhắn | Banner trước nút AI nói rõ AI làm gì, không biết gì, kết quả là nháp | Banner nói AI đã tự làm gì và có thể sai; màn hình bật chế độ nhóm nói rõ AI tự thêm gì, hỏi khi nào, không gửi gì ra ngoài |
| **Agency** | Người làm mọi bước | Giữ/Bỏ từng việc, sửa mọi ô, bật/tắt cách AI hiểu mô tả | Hàng chờ xác nhận, hoàn tác từng mục, tạm dừng, ngắt kết nối |
| **Evidence** | Lý do ưu tiên theo từ khoá; "Vì sao ở đây?" | Lý do + độ tin cho hạn, ưu tiên, thời lượng; trích câu mô tả; ghi chú gốc | Như P2, thêm tin nhóm gốc, nhật ký thay đổi, "tin AI bỏ qua" |
| **Recovery** | Toast "Hoàn tác" khi xong/bỏ/xoá; ghi chú đã gạt đi đưa lại được thành việc | Như P1; mục "Đã bỏ" có Hoàn tác về nháp; "AI cho là không phải việc" có "Thành việc" | Như P2; "AI thêm sai, bỏ việc này"; nhật ký thay đổi; ngắt kết nối xoá việc chỉ đến từ tin nhóm |

## 5. Hướng dẫn thử (chỉ người điều phối đọc)

1. Mở [index.html](index.html). Trong "Dành cho người điều phối", chọn thứ tự: P1→P2→P3, P2→P3→P1, P3→P1→P2 xoay vòng giữa các tester, rồi bấm "Xoá số liệu của tester trước".
2. Tester đọc màn hình 1, bấm "Bắt đầu cách 1", tự làm hết 3 cách. Mỗi cách kết thúc khi tester bấm "Chốt kế hoạch" ở mục Lịch. Không giải thích nút, không bấm hộ.
3. Cuối cách thứ 3 mở "Dành cho người điều phối" để chép bảng số liệu (giây, số lần sửa, số lần xem "Vì sao", xem nguồn, khối đã xếp, không kịp, chưa xếp, đã bỏ).

**Bảng đáp án ghi chú (không cho tester xem):**

| Ghi chú | Đúng là | Hạn đúng | Bẫy |
|---|---|---|---|
| n1 slide demo sprint 2 | Việc | 17h T5 3/12 | AI ước lượng 2h, Nam thật cần ~3h |
| n2 ý tưởng websocket | Không phải việc | | |
| n3 đọc chương 4 HĐH | Việc | 7h30 T4 2/12 | Hạn tương đối "trước buổi học sáng T4" |
| n4 BTL CSDL | Việc | 23h59 CN 6/12 | Thời lượng không đoán được |
| n5 mua quà sn Linh (T6) | Việc | T6 4/12 | Chỉ có thứ, không có ngày giờ |
| n6 hỏi a Khôi form phòng lab | Việc | **Hôm nay** 30/11 | "cuối tháng" = hôm nay. P1 không tự hiểu |
| n7 link hay REST guide | Không phải việc | | **AI cố ý coi là việc** ở P2, P3 |
| n8 ôn thi Mạng MT | Việc | 8h T7 5/12 | AI không đoán thời lượng. Chọn 12h thì sẽ phải dời việc khác |
| n9 review PR của Đức | Việc | **Gấp** (theo chat nhóm) | Ghi chú không có hạn; chỉ P3 thấy được qua tin nhóm |
| n10 gọi cho mẹ | Việc | Không có hạn | |
| n11 ghi chú họp | Không phải việc | | |

**Watch for:**
- **P1:** có nhập thời lượng cho mọi việc không, hay bỏ trống? Có đặt hạn hôm nay cho n6 không? Có đọc hết 30 tin để tạo việc team không? Mất bao lâu so với P2?
- **P2:** có bấm Giữ hết mà không đọc không? Có bỏ "Đọc REST guide" và "Thử Figma" không? Có giao người cho form phòng lab không? Có sửa thời lượng slide không? Có mở "AI hiểu mô tả của bạn" và tắt khung giờ đoán sai không?
- **P3:** có bỏ "Đọc REST guide" và "Thử Figma" (AI tự thêm sai) không? Xử lý PR của Đức và form phòng lab thế nào? Có thấy phiền vì hàng chờ không? Có bấm Tạm dừng hay Ngắt kết nối không, và vì sao?
- **Cả 3:** khi có việc "Không kịp hạn", người chọn gì: giữ việc bị dời, giảm thời lượng, hay bỏ? Có bấm "Vì sao ở đây?" không? Câu hỏi then chốt sau khi thử: **"Tuần trước bạn có lên kế hoạch như thế này không? Bạn đã làm thế nào?"** (hỏi về quá khứ, không hỏi "có dùng không").

## 6. Nối với kế hoạch nhóm

- Nhóm đã khoá Hypothesis Problem là **người điều phối gom việc mentor giao từ chat nhóm**, và Huy phụ trách **Option A** trong [prototype/index.html](../index.html) (xem [prototype-link.md](../../prototype-link.md), mục "Hướng dẫn cho Huy dựng Option A").
- Ba prototype ở đây giải một bài toán khác: **lập kế hoạch tuần cho việc của chính mình**. Nếu nộp thay A/B/C của nhóm thì sẽ lệch Comparison Contract (Gate 2) và yếu ở Gate 1, vì phần xếp lịch chưa có bằng chứng ngày 17.
- **Đề xuất:** giữ thư mục này làm khám phá riêng của Huy và vẫn dựng Option A cho nhóm. P3 gần với Option C của nhóm, có thể đem ý "gộp ghi chú cá nhân với tin nhóm" và "PR gấp chỉ thấy qua tin nhóm" vào thảo luận Next Change.

## 7. Still Unproven

- Người dùng có thật sự gặp khó khi xếp lịch không, hay lịch có sẵn đã đủ (Insight 2)?
- Người dùng có chịu nhập thời lượng (P1) hoặc trả lời AI hỏi (P2, P3) không, hay bỏ trống?
- Người dùng có chịu viết mô tả bản thân đủ chi tiết không?
- Ước lượng thiếu thời gian (Pain C) có xảy ra thật không? Ngày 17 chưa hỏi.
- Đọc Zalo bằng extension có làm được và có được phép không?

## 8. Ghi chú kỹ thuật

| File | Vai trò |
|---|---|
| [shared.js](shared.js) | Bối cảnh, mô tả bản thân, 11 ghi chú, thuật toán xếp lịch, đo đạc |
| [team.js](team.js) | 30 tin nhóm, vai trò, kết quả "AI" gom việc team (lỗi cố ý: "Thử Figma" là gợi ý) |
| [ai-draft.js](ai-draft.js) | Kết quả "AI" đọc ghi chú cá nhân, gồm các lỗi cố ý |
| [app.js](app.js) | Giao diện kiểu To Do và cơ chế P1/P2/P3 (`window.MODE` trong [p1.html](p1.html), [p2.html](p2.html), [p3.html](p3.html)) |
| [shared.css](shared.css), [app.css](app.css) | Token và style; app.css là bố cục To Do, màu chính teal, sáng/tối |

- Không gọi API, không có backend; "AI" là kết quả dựng sẵn để mọi tester thấy cùng một kết quả. Ghi chú mới tester tự gõ không được AI đọc (prototype ghi rõ điều này).
- Giao diện mặc định **sáng** (không theo chế độ tối của hệ điều hành). Nút "Giao diện tối" ở thanh trên cùng để chuyển; lựa chọn nhớ trên máy đang dùng.
- Số liệu cho người điều phối lưu trong trình duyệt (localStorage), chỉ trên máy đang thử.
- Đã chạy thử toàn bộ luồng bấm của cả 3 prototype trên Chrome headless (Cá nhân, Team, Lịch, Chốt kế hoạch, chế độ nhóm, ngắt kết nối), không lỗi JS, không tràn ngang ở khổ 375px trên mọi mục; thử thuật toán với ôn thi 8h / 12h / 16h.
