---
format: 1080x1920
duration: 406.4s
message: "Người xem hiểu một ngày làm việc thật của lập trình viên (phân tích yêu cầu, đưa ra giải pháp, viết code, rồi tự kiểm thử và gỡ lỗi; viết code chỉ là một phần), những khó khăn và thuận lợi của nghề, ở mỗi bậc công việc và lương thay đổi ra sao, và cần học ngành gì, rèn kỹ năng gì để vào nghề."
arc: Câu hỏi mở đầu (lương trăm triệu: thật hay đùa?) → bản đồ 4 phần (câu trả lời ở phần 3) → Một ngày (đi làm chia đôi màn hình, vòng đời phần mềm 7 bước, 9:00 → 17:30: phân tích, thiết kế, viết code, tự kiểm thử và gỡ lỗi, khách báo lỗi 120 nghìn thành 120 triệu) → Khó khăn, thuận lợi (chat với em họ) → Lương từng bậc (bảng trắng, gọi video; trăm triệu ở vị trí cao nhất, công ty nước ngoài, làm ở nước ngoài) → Học gì (chat) → Câu hỏi
audience: Học sinh THCS/THPT
mode: autonomous
music: none
---

## Video direction

- **Bảng màu (assets/style.json):** nền #0F1E33, navy nhạt #1B2E4A, chữ #F5EFE4, nhấn #14B8A6; cảnh báo #F2A93B, lỗi #E5534B, thành công #3FB68B. Phông Be Vietnam Pro, code JetBrains Mono.
- **Năm thế giới, một bộ dựng (tools/gen-frames.mjs + tools/p1-*.mjs):** đường đi làm và phòng ở nhà (chia đôi màn hình, khung 3–4), văn phòng (bàn mình, màn hình, bàn phím, ly cà phê sáng / trà sữa chiều, điện thoại trên bàn; bàn chị Mai có anh Quân đứng cạnh; máy quay lia x = 0 / 1320, tường parallax 55%), phòng họp (khung 20), điện thoại chat với em họ buổi tối (phần 2 và 4), bảng trắng vẽ bậc thang khi gọi video với em họ (phần 3).
- **Dải bốn phần ở góc trên:** từ cuối khung 2 tới hết video, ô của phần đang xem sáng màu cam. Đầu khung 30, 37, 51: tờ giấy nhớ lớn "Phần n" hiện 1,5 giây trên hình đang chạy rồi bay về ô của nó; lời đọc chạy ngay bên dưới.
- **Chuyển động (assets/style.json → motion):** vào power3.out, ra power2.in, máy quay sine.inOut, pop back.out(1.6) chỉ cho thẻ, sticker, dấu tick; số và biểu đồ không nảy. Mỗi phần tử hiện đúng lúc lời đọc nhắc tới (thời điểm từng chữ trong audio_meta.json).
- **Chuyển cảnh:** cắt trong cùng một thế giới (trạng thái khung trước mang sang khung sau); đổi thế giới thì mờ chéo 0,4 giây. Nhảy giờ là một cái chớp mắt: khung trước nhắm mắt ở cuối, khung sau mở mắt ở đầu (kể cả 17:30 ở công ty → 21:00 ở nhà).
- **Góc nhìn thứ nhất (tools/pov.mjs):** cẳng tay, bàn tay theo phối cảnh; máy quay rung nhẹ theo nhịp thở (tính theo thời gian tuyệt đối nên không giật ở chỗ cắt); quay đầu có chúi và nghiêng nhẹ; nền xa hơi mờ, góc khung hơi tối; chuột bấm, kéo bôi vàng; nhấp cà phê; đồng nghiệp vỗ vai, nhìn thẳng vào mình khi nói. Điện thoại cầm bằng hai tay, nghiêng nhẹ, thấy phòng phía sau, ngón cái lướt khi tin nhắn cuộn. Bảng trắng: cánh tay mình cầm bút viết từ góc dưới phải.
- **Không có:** 3D, ảnh thật, emoji (biểu tượng vẽ SVG), thương hiệu thật, tên trường.

## Frame 1 — POV: bạn là lập trình viên

- scene: Mở đầu · Khung đầu tiên (0,0 s)
- duration: 2.9s
- poster: 1.74
- transition_in: cut
- status: animated
- voiceover: "Nghe nói làm IT lương trăm triệu… thật hay đùa?"
- src: compositions/frames/01-hook.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Khung đầu tiên (0,0 s): bàn làm việc buổi sáng, ly cà phê, tay POV trên bàn phím; trên màn hình là một bài đăng mạng xã hội chung chung (không logo, không tên thật): dòng "Nghe nói: làm IT lương" và con số "100.000.000 đ/tháng?" rất to (dấu hỏi nằm ngay trong bài đăng), chữ xanh ngọc hoặc trắng ngà trên nền navy, tương phản cao nhất khung hình; chữ "POV: bạn là lập trình viên" đã hiện sẵn. Từ 0,0 s máy quay đẩy vào bài đăng thật chậm (động tác duy nhất); con số đọc được trước 1,0 s. Tới "thật hay đùa?", hai nút bình chọn "Thật" và "Đùa" bật lên một lần dưới con số (không ghi phần trăm, không nảy); sau đó con trỏ chuột mới vào, dừng lưỡng lự giữa hai nút.

Chữ trên màn hình: POV: bạn là lập trình viên

Âm thanh: Một tiếng "pốp" duy nhất khi hai nút bình chọn bật lên; nhạc nền vui, nhịp nhanh vào ngay từ đầu.

## Frame 2 — Video có 4 phần

- scene: Mở đầu · Bài đăng của cảnh mở đầu thu nhỏ lại
- duration: 6.1s
- poster: 3.66
- transition_in: cut
- status: animated
- voiceover: "Câu trả lời ở phần ba. Bốn phần nhé: một ngày làm việc, khó khăn, thuận lợi, lương từng bậc, và học gì."
- src: compositions/frames/02-ban-do.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Bài đăng của cảnh mở đầu thu nhỏ lại. Máy quay lùi nhẹ: trên viền màn hình dán bốn tờ giấy nhớ "1 · Một ngày", "2 · Khó khăn, thuận lợi", "3 · Lương từng bậc", "4 · Học gì". Khi lời đọc tới "phần ba", tờ 3 bật lên trước, kèm nhãn nhỏ "100 triệu?"; các tờ còn lại bật lên theo lời đọc, tới "lương từng bậc" tờ 3 chỉ sáng nhẹ, không bật lại. Chữ "Video có 4 phần" chỉ ở lại tới khi tờ giấy nhớ thứ hai bật lên. Cuối cảnh, bốn tờ thu nhỏ thành một dải ở góc trên, ô 1 sáng; dải này ở lại suốt video như thanh tiến độ. Từ cuối cảnh này tới cảnh tram-trieu, ô 3 của dải bốn phần ở góc trên mang một nhãn nhỏ "100 triệu?" (chữ trắng ngà trên nền navy, không dùng màu cảnh báo); tới tram-trieu nhãn đổi thành dấu tick.

Chữ trên màn hình: Video có 4 phần

Âm thanh: Bốn tiếng bật nhẹ cho bốn tờ giấy nhớ; nhạc nền vui tiếp tục.

## Frame 3 — 7:30 · Đi làm

- scene: Phần 1 · Một ngày · Mở cảnh, trong 0,5 giây đầu
- duration: 6.7s
- poster: 4.02
- transition_in: crossfade 0.4s
- status: animated
- voiceover: "Bảy rưỡi sáng. Hôm nào lên văn phòng, mình chạy xe máy đi làm. Hôm nào công ty cho làm ở nhà, mình dậy, pha ly cà phê."
- src: compositions/frames/03-di-lam.html
- blueprint: compose
- sfx: alarm

Hình ảnh: Mở cảnh, trong 0,5 giây đầu: một đồng hồ lớn hiện 7:30 rồi thu vào góc thành đồng hồ góc; màn hình chia đôi trái, phải mở ra đúng lúc lời đọc tới "Bảy rưỡi sáng", cả hai nửa cùng sáng. Nửa trái "Lên văn phòng": góc nhìn của người lái xe máy, viền mũ bảo hiểm ở mép trên khung, hai tay luôn trên tay lái; gương chiếu hậu, hàng cây, nhà phố và những xe máy khác vẽ đơn giản, đứng yên; phần chính là cột đèn giao thông: xe dừng sau vạch, đèn đỏ đếm giây (số nhỏ, không phóng to), đèn xanh thì xe từ từ chạy tiếp. Nửa phải "Làm ở nhà (nếu công ty cho)", phòng buổi sáng (vẽ mới, không dùng nền bàn học ban đêm): hai nhịp, tay POV tắt chuông báo thức 7:30 trên điện thoại đầu giường, rồi cà phê phin nhỏ giọt vào ly. Khi lời đọc tới "Hôm nào lên văn phòng", nửa trái sáng, nửa phải tối đi còn khoảng một nửa; tới "Hôm nào công ty cho làm ở nhà" thì đổi lại. Phần chính của nửa phải đặt lệch sang trái, tránh chỗ các nút của TikTok và Shorts. Nhãn nhỏ góc dưới suốt Phần 1: "Một ngày minh hoạ · mỗi nơi mỗi khác".

Chữ trên màn hình: 7:30 · Đi làm

Âm thanh: Chuông báo thức nhỏ ở nửa phải; nhạc nền vui tiếp tục. Tiếng xe máy và tiếng phố chỉ thêm nếu tìm được âm thanh có giấy phép CC0.

## Frame 4 — 8:20 · Mở máy

- scene: Phần 1 · Một ngày · Đồng hồ góc 8
- duration: 7.3s
- poster: 4.38
- transition_in: cut
- status: animated
- voiceover: "Tám giờ hai mươi, dù ở đâu, mình cũng đã ngồi vào máy. Làm ở đâu là tuỳ công ty. Hôm nay, mình lên văn phòng."
- src: compositions/frames/04-vao-may.html
- blueprint: compose
- sfx: tap, whoosh

Hình ảnh: Đồng hồ góc 8:20, màn hình vẫn chia đôi. Nửa trái: mũ bảo hiểm đặt trên bàn làm việc ở văn phòng, tay bấm nút mở máy. Nửa phải: ly cà phê cạnh máy tính xách tay ở nhà, tay mở máy. Hai nửa bật máy cùng lúc, đúng lúc lời đọc tới "ngồi vào máy". Rồi hai nửa tối đi, một thẻ hiện giữa: "Văn phòng, ở nhà hay xen kẽ: tuỳ công ty", dòng nhỏ bên dưới "Ở Việt Nam, nhiều công ty hơn trước yêu cầu làm toàn thời gian ở văn phòng", nhãn nguồn "Nguồn: ITviec, 5/2025". Khi lời đọc tới "Hôm nay, mình lên văn phòng", thẻ tắt, đường chia trượt sang phải, nửa văn phòng mở ra đầy khung hình; đồng hồ góc chạy 8:20 → 8:25.

Chữ trên màn hình: 8:20 · Mở máy

Âm thanh: Tiếng bấm nút mở máy; tiếng vút nhẹ khi đường chia trượt sang.

## Frame 5 — Vòng đời phát triển phần mềm (SDLC)

- scene: Phần 1 · Một ngày · Đồng hồ góc 8
- duration: 8.8s
- poster: 5.28
- transition_in: crossfade 0.4s
- status: animated
- voiceover: "Làm phần mềm thường đi theo một vòng: lập kế hoạch, phân tích yêu cầu, thiết kế, lập trình, kiểm thử, triển khai, bảo trì. Ở mỗi bước, lập trình viên làm gì?"
- src: compositions/frames/05-vong-doi.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Đồng hồ góc 8:25, đã ngồi ở bàn văn phòng, máy vừa khởi động xong, chưa vào việc. Một thẻ lớn phủ lên màn hình: vòng tròn bảy bước hiện lần lượt theo lời đọc (1 Lập kế hoạch · 2 Phân tích yêu cầu · 3 Thiết kế · 4 Lập trình · 5 Kiểm thử · 6 Triển khai · 7 Bảo trì), đường vòng và mũi tên cho thấy vòng này lặp lại. Nhãn nguồn: 'Các bước theo IBM · mỗi mô hình gọi tên, chia bước khác nhau'. Cuối cảnh, vòng tròn ở lại giữa màn hình cho ba cảnh sau. Chữ "(SDLC)" nhỏ hơn, chỉ hiện trên màn hình, không đọc. Nhãn nguồn IBM chỉ ở cảnh này. Từ cảnh này tới hết buoc-5-7, nhãn "Một ngày minh hoạ · mỗi nơi mỗi khác" ẩn đi (phần này là kiến thức có nguồn, không phải ngày minh hoạ); hiện lại từ den-noi.

Chữ trên màn hình: Vòng đời phát triển phần mềm (SDLC)

Âm thanh: Tiếng bật nhẹ cho từng bước; nhạc nền vui tiếp tục.

## Frame 6 — Bước 1–2 · Lập trình viên làm gì?

- scene: Phần 1 · Một ngày · Đồng hồ góc vẫn 8
- duration: 7.7s
- poster: 4.62
- transition_in: cut
- status: animated
- voiceover: "Đầu tiên, lập kế hoạch: cùng nhóm ước lượng công việc, chọn việc làm trước. Chín giờ, mình sẽ phân tích yêu cầu: đọc kỹ, chưa rõ thì hỏi."
- src: compositions/frames/06-buoc-1-2.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Đồng hồ góc vẫn 8:25. Máy quay đẩy vào vòng tròn bảy bước, tới ô 1 rồi ô 2 (ô 2 sáng đúng lúc lời đọc tới "phân tích yêu cầu"); ô đang nói sáng lên, các ô khác mờ đi; thẻ của ô trước mờ đi cùng ô đó, mỗi lúc chỉ một thẻ sáng. Cạnh mỗi ô bật ra một thẻ nhỏ có biểu tượng: ô 1 "Ước lượng, chọn việc làm trước" (danh sách việc có số thứ tự), ô 2 "Đọc kỹ, hỏi cho rõ" (tờ giấy và bong bóng hỏi đáp). Dòng nhỏ dưới vòng tròn, ở lại suốt ba cảnh: "Mỗi công ty chia việc khác nhau".

Chữ trên màn hình: Bước 1–2 · Lập trình viên làm gì?

Âm thanh: Tiếng bật nhẹ khi từng thẻ nhỏ hiện ra; nhạc nền vui tiếp tục.

## Frame 7 — Bước 3–4 · Lập trình viên làm gì?

- scene: Phần 1 · Một ngày · Máy quay đi tiếp trên vòng tròn tới ô 3 rồi ô 4 (ô 4 sáng đúng lúc lời đọc tới "bước bốn")
- duration: 7.7s
- poster: 4.62
- transition_in: cut
- status: animated
- voiceover: "Thiết kế: chọn cách làm, phác thảo những phần cần sửa. Tới bước bốn mới là lập trình: viết code, nhiều nơi còn nhờ đồng nghiệp xem lại."
- src: compositions/frames/07-buoc-3-4.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Máy quay đi tiếp trên vòng tròn tới ô 3 rồi ô 4 (ô 4 sáng đúng lúc lời đọc tới "bước bốn"); thẻ của ô trước mờ đi cùng ô đó. Ô 3 "Chọn cách làm, phác thảo" (các ô vuông nối bằng mũi tên và một ô lưu dữ liệu), ô 4 "Viết code, nhờ xem lại" (dấu </> và bong bóng góp ý). Dòng nhỏ dưới vòng tròn, ở lại suốt ba cảnh: "Mỗi công ty chia việc khác nhau".

Chữ trên màn hình: Bước 3–4 · Lập trình viên làm gì?

Âm thanh: Tiếng bật nhẹ khi từng thẻ nhỏ hiện ra; nhạc nền vui tiếp tục.

## Frame 8 — Bước 5–7 · Lập trình viên làm gì?

- scene: Phần 1 · Một ngày · Máy quay đi tiếp tới ô 5, 6, 7
- duration: 8.8s
- poster: 5.28
- transition_in: cut
- status: animated
- voiceover: "Kiểm thử: nhiều nơi tự thử trước, rồi sửa các lỗi tìm ra. Cùng nhóm triển khai, đưa bản mới tới người dùng. Bảo trì: sửa lỗi khách báo. Chờ tới chiều nhé!"
- src: compositions/frames/08-buoc-5-7.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Máy quay đi tiếp tới ô 5, 6, 7; thẻ của ô trước mờ đi cùng ô đó. Ô 5 "Thử, sửa lỗi tìm ra" (con bọ và dấu tích), ô 6 "Đưa bản mới tới người dùng" (mũi tên vào điện thoại), ô 7 "Sửa lỗi, làm tốt hơn" (cờ lê). Khi lời đọc xong, máy quay lùi ra thấy cả vòng; sáu ô 1, 2, 3, 4, 5, 7 cùng hiện một chấm nhỏ, chú thích chung một lần "• hôm nay" (ô 6 không có chấm). Dòng nhỏ dưới vòng tròn, ở lại suốt ba cảnh: "Mỗi công ty chia việc khác nhau". Không thu thẻ thành nhãn. Từ doc-yeu-cau (9:00), nhãn nhỏ dưới dòng giờ có biểu tượng vòng tròn nhỏ, ghi số và tên bước của việc đang làm (ví dụ 'Bước 4 · Lập trình'); cảnh không thuộc bước nào thì ẩn nhãn.

Chữ trên màn hình: Bước 5–7 · Lập trình viên làm gì?

Âm thanh: Tiếng bật nhẹ khi từng thẻ nhỏ hiện ra; nhạc nền vui tiếp tục.

## Frame 9 — 8:25 · Đọc tin nhắn nhóm

- scene: Phần 1 · Một ngày · Mở cảnh (0,4 s)
- duration: 5s
- poster: 3
- transition_in: cut
- status: animated
- voiceover: "Mới tám giờ hai lăm. Chưa code vội, đọc tin nhắn nhóm đã, xem hôm nay được giao gì."
- src: compositions/frames/09-den-noi.html
- blueprint: compose
- sfx: notification

Hình ảnh: Mở cảnh (0,4 s): thẻ vòng tròn trượt xuống khỏi khung, bàn văn phòng hiện lại đầy đủ; nhãn "Một ngày minh hoạ · mỗi nơi mỗi khác" hiện lại. Nhãn bước ẩn. Tay POV mở ứng dụng nhắn tin của nhóm: ba tin nhắn chưa đọc, một phiếu việc mới gắn "@minh".

Chữ trên màn hình: 8:25 · Đọc tin nhắn nhóm

Âm thanh: Tiếng thông báo tin nhắn.

## Frame 10 — 8:30 · Họp đầu ngày, 15 phút

- scene: Phần 1 · Một ngày · Đồng hồ góc màn hình nhảy 8
- duration: 4.6s
- poster: 2.76
- transition_in: cut
- status: animated
- voiceover: "Tám rưỡi, nhóm mình họp nhanh 15 phút: ai làm gì hôm nay, ai đang vướng."
- src: compositions/frames/10-sang.html
- blueprint: compose
- sfx: whoosh, clock-tick

Hình ảnh: Đồng hồ góc màn hình nhảy 8:25 → 8:30. Máy quay xoay ghế sang: cả nhóm đứng họp cạnh bàn (chị Mai cầm cốc, anh Quân cầm bút), đồng hồ đếm ngược 15:00 trên màn hình lớn chạy nhanh. Mỗi người một bong bóng ngắn: "Hôm nay: trang đăng nhập", "Vướng: chờ thiết kế". Nhãn bước ẩn.

Chữ trên màn hình: 8:30 · Họp đầu ngày, 15 phút

Âm thanh: Tiếng vút khi xoay ghế; tiếng tích tắc nhẹ của đồng hồ đếm ngược.

## Frame 11 — 9:00 · Phân tích yêu cầu

- scene: Phần 1 · Một ngày · 9
- duration: 8.1s
- poster: 4.86
- transition_in: cut
- status: animated
- voiceover: "Chín giờ, phân tích yêu cầu tính năng mới: đăng nhập bằng số điện thoại. Người dùng sẽ gặp những trường hợp nào? Chỗ nào chưa rõ, hỏi ngay người phụ trách sản phẩm."
- src: compositions/frames/11-doc-yeu-cau.html
- blueprint: compose
- sfx: tap, notification

Hình ảnh: 9:00. Màn hình mở phiếu yêu cầu "Thêm đăng nhập bằng số điện thoại" kèm hình phác giao diện và dòng "Số điện thoại: 10 chữ số". Tay POV gõ dần danh sách trường hợp bên cạnh: "Số đúng", "Số sai", "Không nhận được mã"; dòng thứ ba được tô vàng có dấu hỏi, mình gõ câu hỏi gửi anh phụ trách sản phẩm "Không nhận được mã thì cho gửi lại không anh?", câu trả lời hiện lên ngay: "Có, cho gửi lại." Nhãn bước dưới dòng giờ: 'Bước 2 · Phân tích yêu cầu'.

Chữ trên màn hình: 9:00 · Phân tích yêu cầu

Âm thanh: Tiếng gõ ngắn; tiếng thông báo khi có câu trả lời.

## Frame 12 — 9:30 · Đưa ra giải pháp

- scene: Phần 1 · Một ngày · 9
- duration: 7.3s
- poster: 4.38
- transition_in: cut
- status: animated
- voiceover: "Chín rưỡi, nghĩ giải pháp trước khi code: dữ liệu đi qua những đâu, phần nào phải sửa? Vẽ phác ra rồi hỏi anh Quân cho chắc."
- src: compositions/frames/12-giai-phap.html
- blueprint: compose
- sfx: tap, soft-pop

Hình ảnh: 9:30. Màn hình mở một bảng vẽ trắng, tiêu đề "Luồng đăng nhập"; con trỏ kéo ra sáu ô nối nhau bằng mũi tên: "Giao diện → Cổng kết nối → Đăng nhập → Gửi mã → Tài khoản → Thông báo". Ô "Đăng nhập", "Gửi mã" và "Tài khoản" được khoanh xanh ngọc, ghi "sửa ở đây". Anh Quân ghé sang (thẻ tên "Anh Quân · trưởng nhóm"), nhìn sơ đồ rồi gật đầu, bong bóng "Ổn, làm đi!". Nhãn bước dưới dòng giờ: 'Bước 3 · Thiết kế'.

Chữ trên màn hình: 9:30 · Đưa ra giải pháp

Âm thanh: Tiếng bấm chuột nhẹ khi kéo từng ô; tiếng bật nhẹ khi anh Quân gật đầu.

## Frame 13 — Có AI gợi ý, vẫn phải tự kiểm tra

- scene: Phần 1 · Một ngày · 10
- duration: 6.3s
- poster: 3.78
- transition_in: cut
- status: animated
- voiceover: "Rồi viết code. Trợ lý AI gợi ý từng đoạn, nhưng mình vẫn phải đọc kỹ, vì gợi ý không phải lúc nào cũng đúng."
- src: compositions/frames/13-viet-code.html
- blueprint: compose
- sfx: typing-fast

Hình ảnh: 10:00. Tay POV gõ code, dòng chữ xám mờ của trợ lý AI hiện ra gợi ý cả đoạn. Mình dừng lại, đọc, sửa một chỗ sai rồi mới nhận (trợ lý gợi ý số điện thoại 9 chữ số, mình sửa thành 10; sticker "Yêu cầu ghi 10 số mà!", nối với dòng trong phiếu yêu cầu lúc 9:00). Nhãn nhỏ: "Hơn 93% người làm IT – phần mềm được hỏi có dùng AI trong công việc (ở các mức khác nhau) · TopCV 2025–2026". Đồng hồ góc chạy 10:00 → 10:50 trong khi code dài dần. Nhãn bước dưới dòng giờ: 'Bước 4 · Lập trình'.

Chữ trên màn hình: Có AI gợi ý, vẫn phải tự kiểm tra

Âm thanh: Tiếng gõ phím dồn dập, khựng lại một nhịp khi mình sửa gợi ý sai.

## Frame 14 — 11:00 · Tự kiểm thử: bật 6 ứng dụng

- scene: Phần 1 · Một ngày · 11
- duration: 7.5s
- poster: 4.5
- transition_in: cut
- status: animated
- voiceover: "Mười một giờ, tự kiểm thử. Phần mềm này chia thành nhiều ứng dụng nhỏ; để thử cả luồng, mình bật cả sáu cái trên máy, cho chúng nối với nhau."
- src: compositions/frames/14-tu-kiem-thu.html
- blueprint: compose
- sfx: tap, soft-pop, whoosh

Hình ảnh: 11:00. Màn hình chia thành sáu ô cửa sổ lệnh xếp 3×2, mỗi ô là một ứng dụng của "Luồng đăng nhập" lúc 9:30 (Giao diện, Cổng kết nối, Đăng nhập, Gửi mã, Tài khoản, Thông báo). Con trỏ bấm "▶ Chạy" lần lượt từng ô; mỗi ô chuyển chấm xanh "đang chạy" (riêng ô đầu có chữ nhỏ "localhost:3000"). Rồi các đường nối sáng lên giữa các ô theo đúng thứ tự sơ đồ. Khi cả sáu ô đã xanh, hiện nhãn nhỏ: "Chia phần mềm thành nhiều dịch vụ nhỏ, chạy riêng như vậy gọi là kiến trúc microservices". Nhãn bước dưới dòng giờ: 'Bước 5 · Kiểm thử'.

Chữ trên màn hình: 11:00 · Tự kiểm thử: bật 6 ứng dụng

Âm thanh: Sáu tiếng bấm chuột, mỗi ô bật lên một tiếng "pốp" nhỏ; tiếng vút nhẹ khi các đường nối sáng lên.

## Frame 15 — 11:10 · Lỗi ở bước 3!

- scene: Phần 1 · Một ngày · 11
- duration: 7.8s
- poster: 4.68
- transition_in: cut
- status: animated
- voiceover: "Đặt điểm dừng ở từng ứng dụng, để code tạm dừng cho mình soi, rồi cho dữ liệu chạy qua. Bước một, ổn. Bước hai, ổn. Bước ba… bùm!"
- src: compositions/frames/15-debug-buoc-3.html
- blueprint: compose
- sfx: tap, error-beep

Hình ảnh: 11:10. Sáu ô của cảnh trước thu lại thành dải trên cùng màn hình, nối nhau, đánh số 1–6. Bên dưới là khung code có chấm đỏ ở lề, nhãn nhỏ "điểm dừng (breakpoint)". Theo lời đọc, dấu ⏸ nhảy từ ô 1 sang ô 2, mỗi ô sáng tick xanh; tới ô 3 "Đăng nhập" thì ô chuyển đỏ, khung code hiện dòng đỏ "Lỗi: thiếu số điện thoại", sticker "Bùm!" (không rung mạnh). Nhãn bước dưới dòng giờ ẩn đi trong cảnh này, để không lẫn với bước 1–6 của luồng.

Chữ trên màn hình: 11:10 · Lỗi ở bước 3!

Âm thanh: Tiếng "tách" nhỏ mỗi lần dừng ở một bước; tiếng báo lỗi ở bước 3.

## Frame 16 — 11:15 · Biến trống: gọi nhầm tên

- scene: Phần 1 · Một ngày · 11
- duration: 7.2s
- poster: 4.32
- transition_in: cut
- status: animated
- voiceover: "Soi giá trị thật của biến: số điện thoại trống trơn! Hoá ra mình gọi nhầm tên biến. Sửa xong, lại phải chạy từ bước một."
- src: compositions/frames/16-soi-bien.html
- blueprint: compose
- sfx: comedic-huh, typing-fast

Hình ảnh: 11:15. Khung "Biến (ô chứa dữ liệu)" của trình gỡ lỗi mở bên phải, hai dòng: "soDienThoai = "0912 xxx xxx"" có nhãn "gửi sang", và "so = undefined" nền đỏ có nhãn "mình đọc · trống". Hai tên được nối bằng đường vàng; tay POV sửa "so" thành "soDienThoai", dòng chuyển xanh. Sticker nhỏ "Sai tên, chẳng ai thưa!". Nhãn bước dưới dòng giờ ẩn đi trong cảnh này, để không lẫn với bước 1–6 của luồng.

Chữ trên màn hình: 11:15 · Biến trống: gọi nhầm tên

Âm thanh: Tiếng "hử?" hài hước khi thấy biến trống; tiếng gõ phím ngắn khi sửa.

## Frame 17 — 11:25 · Chạy lại từ bước 1

- scene: Phần 1 · Một ngày · 11
- duration: 7.9s
- poster: 4.74
- transition_in: cut
- status: animated
- voiceover: "Một, hai, ba, bốn… bước năm lại lỗi, cũng gọi nhầm tên y như vậy! Sửa tiếp, chạy lại từ đầu lần nữa… sáu bước xanh hết!"
- src: compositions/frames/17-chay-lai.html
- blueprint: compose
- sfx: tap, error-beep, success-chime, relief-sigh

Hình ảnh: 11:25. Dải sáu ô: dấu ⏸ chạy lại từ ô 1; ô 1–4 tick xanh theo lời đếm, ô 5 "Tài khoản" chuyển đỏ (cùng lỗi gọi nhầm tên biến ở chỗ thứ hai), bộ đếm ở góc ghi "Lần chạy 2". Sửa một dòng, bộ đếm thành "Lần chạy 3", cả sáu ô lần lượt tick xanh, rồi "6/6 ✓" thay chỗ bộ đếm. Đồng hồ góc nhảy 11:25 → 11:40. Tay POV thả chuột, ngả người ra sau một chút. Nhãn bước dưới dòng giờ ẩn đi trong cảnh này, để không lẫn với bước 1–6 của luồng.

Chữ trên màn hình: 11:25 · Chạy lại từ bước 1

Âm thanh: Tiếng "tách" nhanh dần theo từng bước; tiếng báo lỗi ở bước 5; tiếng "ting" khi cả sáu bước xanh, rồi tiếng thở phào.

## Frame 18 — Đâu chỉ có viết code

- scene: Phần 1 · Một ngày · 11
- duration: 6.9s
- poster: 4.14
- transition_in: cut
- status: animated
- voiceover: "Nhìn lại mới thấy: viết code chỉ là một phần. Còn có gỡ lỗi, xem lại code, trả lời câu hỏi…"
- src: compositions/frames/18-nhin-lai.html
- blueprint: compose
- sfx: whoosh, soft-pop

Hình ảnh: 11:45. Máy quay đẩy vào khung bên phải màn hình, tiêu đề "Một tuần bình thường, cứ 10 người thì…"; bốn hàng, mỗi hàng 10 hình người, lần lượt sáng theo lời đọc, không nảy: "Viết code 9/10", "Gỡ lỗi 8/10", "Xem lại code 7/10", "Trả lời đồng nghiệp, khách hàng 6/10". Nhãn nguồn: "Khảo sát Stack Overflow 2026 ở 169 nước · câu này có 24.714 người trả lời" và dòng "Tính số người, không phải số giờ" cỡ chữ bằng nhãn nguồn. Khi máy quay đẩy vào bảng, nhãn bước dưới dòng giờ ẩn đi; bảng đứng yên khoảng 2 giây sau câu cuối cho kịp đọc.

Chữ trên màn hình: Đâu chỉ có viết code

Âm thanh: Tiếng vút nhẹ khi máy quay đẩy vào bảng; tiếng bật nhẹ khi từng hàng sáng lên.

## Frame 19 — 14:00 · 8 góp ý → 8 dấu tích

- scene: Phần 1 · Một ngày · 14
- duration: 5s
- poster: 3
- transition_in: cut
- status: animated
- voiceover: "Hai giờ chiều, gửi code cho đồng nghiệp xem lại. Được góp ý 8 chỗ… sửa từng chỗ một."
- src: compositions/frames/19-trao-doi.html
- blueprint: compose
- sfx: notification, tap

Hình ảnh: 14:00. Màn hình mở trang xem lại code: đồng nghiệp để các bình luận vàng cạnh từng dòng, ô đếm góp ý tăng lên 8. Tay POV sửa từng chỗ, mỗi bình luận được tick xanh. Anh Quân ló đầu từ bàn bên giơ ngón cái. Nhãn bước dưới dòng giờ: 'Bước 4 · Lập trình'.

Chữ trên màn hình: 14:00 · 8 góp ý → 8 dấu tích

Âm thanh: Tiếng thông báo mỗi khi có góp ý mới; tiếng bấm nhẹ khi tick xong từng chỗ.

## Frame 20 — 15:00 · Họp chốt việc

- scene: Phần 1 · Một ngày · 15
- duration: 5.6s
- poster: 3.36
- transition_in: crossfade 0.4s
- status: animated
- voiceover: "Ba giờ, họp với chị Mai bên kiểm thử và anh Quân, chốt việc nào làm trước, việc nào để tuần sau."
- src: compositions/frames/20-hop-nhom.html
- blueprint: compose
- sfx: whoosh, tap

Hình ảnh: 15:00. Phòng họp nhỏ (dùng lại phòng họp của video trước): chị Mai và anh Quân cùng nhìn bảng việc trên màn hình lớn, ba thẻ việc được kéo qua lại để xếp thứ tự. Tay POV ghi chú vào sổ. Nhãn nhỏ dưới chị Mai: "Kiểm thử · tìm lỗi trước khi phát hành". Nhãn bước dưới dòng giờ: 'Bước 1 · Lập kế hoạch'.

Chữ trên màn hình: 15:00 · Họp chốt việc

Âm thanh: Tiếng vút khi chuyển cảnh sang phòng họp; tiếng kéo thẻ việc lách cách.

## Frame 21 — 16:00 · Khách báo lỗi!

- scene: Phần 1 · Một ngày · 16
- duration: 7.2s
- poster: 4.32
- transition_in: crossfade 0.4s
- status: animated
- voiceover: "Bốn giờ chiều, khách báo lỗi: đơn 120 nghìn, tới bước thanh toán lại hiện 120 triệu! Lỗi từ đâu ra nhỉ?"
- src: compositions/frames/21-khach-bao.html
- blueprint: compose
- sfx: error-beep, comedic-huh

Hình ảnh: 16:00. Về chỗ ngồi, ly trà sữa đá trên bàn. Phiếu báo lỗi nền đỏ bật lên, tiêu đề "Khách báo: số tiền sai!"; vai chính là ảnh chụp màn hình của khách: giỏ hàng "1 áo · 120.000 đ", màn hình thanh toán "120.000.000 đ" với ba số 0 thừa tô đỏ, dòng nhỏ "Khách đã dừng lại, chưa trả tiền". Khi lời đọc tới "Lỗi từ đâu ra nhỉ?", sơ đồ "Luồng đặt hàng" hiện bên cạnh: "Giao diện → Cổng kết nối → Giỏ hàng → Đặt hàng → Thanh toán → Hoá đơn" (hai ô đầu cùng tên, cùng chỗ với "Luồng đăng nhập" buổi sáng), dấu hỏi hiện trên vài ô. Nhãn bước dưới dòng giờ: 'Bước 7 · Bảo trì'.

Chữ trên màn hình: 16:00 · Khách báo lỗi!

Âm thanh: Tiếng báo lỗi khi phiếu đỏ bật lên; tiếng "hử?" hài hước khi thấy 120 triệu.

## Frame 22 — 16:10 · Xem log, khoanh vùng

- scene: Phần 1 · Một ngày · 16
- duration: 7s
- poster: 4.2
- transition_in: cut
- status: animated
- voiceover: "Mở nhật ký hệ thống, lọc theo mã đơn của khách. Các dòng cảnh báo đều chỉ về một chỗ: dịch vụ thanh toán. Nghi nó trước."
- src: compositions/frames/22-xem-log.html
- blueprint: compose
- sfx: scroll-ticks, typing-fast

Hình ảnh: 16:10. Cửa sổ nhật ký (log) cuộn rất nhiều dòng của mọi dịch vụ. Tay POV gõ mã đơn "DH-0412" vào ô lọc: chỉ còn vài dòng; các dòng vàng, đỏ đều mang nhãn [thanh-toan], ví dụ "CẢNH BÁO thanh-toan: số tiền vượt hạn mức 120000000". Trên sơ đồ "Luồng đặt hàng", ô "Thanh toán" được khoanh đỏ bằng nét vẽ tay, ô "Đặt hàng" bên cạnh có dấu hỏi nhỏ. Ly trà sữa bắt đầu tan đá. Nhãn bước dưới dòng giờ: 'Bước 7 · Bảo trì'.

Chữ trên màn hình: 16:10 · Xem log, khoanh vùng

Âm thanh: Tiếng cuộn nhật ký nhanh, dừng lại khi lọc xong; tiếng gõ ngắn khi nhập mã đơn.

## Frame 23 — 16:20 · Làm lại y như khách

- scene: Phần 1 · Một ngày · 16
- duration: 7.2s
- poster: 4.32
- transition_in: cut
- status: animated
- voiceover: "Bật các dịch vụ trên máy, làm lại y như khách: một chiếc áo, 120 nghìn. Điểm dừng ở dịch vụ đặt hàng: tổng tiền vẫn đúng."
- src: compositions/frames/23-chay-nhu-khach.html
- blueprint: compose
- sfx: tap, soft-pop

Hình ảnh: 16:20. Sáu ô cửa sổ lệnh của "Luồng đặt hàng" bật xanh trong khoảng 1 giây (đã quen từ buổi sáng). Trang thử trên máy: giỏ hàng 1 áo · 120.000 đ, con trỏ bấm "Đặt hàng". Trình gỡ lỗi dừng ở ô 4 "Đặt hàng": khung Biến hiện "tongTien = 120000" với tick xanh "đúng". Nhãn bước dưới dòng giờ: 'Bước 7 · Bảo trì'.

Chữ trên màn hình: 16:20 · Làm lại y như khách

Âm thanh: Tiếng bấm chuột khi đặt hàng thử; tiếng "tách" khi trình gỡ lỗi dừng lại.

## Frame 24 — 16:30 · Thủ phạm: nhân 1000

- scene: Phần 1 · Một ngày · 16
- duration: 6.8s
- poster: 4.08
- transition_in: cut
- status: animated
- voiceover: "Bước sang thanh toán… số tiền thành 120 triệu! Dòng này nhân thêm một nghìn, như thể tiền vẫn tính bằng nghìn đồng."
- src: compositions/frames/24-ra-thu-pham.html
- blueprint: compose
- sfx: record-scratch

Hình ảnh: 16:30. Dấu ⏸ nhảy sang ô 5 "Thanh toán": khung Biến hiện "soTien = 120000000" nền đỏ. Khung code tô vàng dòng "soTien = tongTien * 1000 // đổi nghìn đồng → đồng"; vai chính là phần "* 1000" được khoanh đỏ bằng nét vẽ tay. Nhãn bước dưới dòng giờ: 'Bước 7 · Bảo trì'.

Chữ trên màn hình: 16:30 · Thủ phạm: nhân 1000

Âm thanh: Một tiếng "rẹt" hài hước khi số 120 triệu hiện ra.

## Frame 25 — 16:40 · Kiểm chứng phán đoán

- scene: Phần 1 · Một ngày · 16
- duration: 7s
- poster: 4.2
- transition_in: cut
- status: animated
- voiceover: "Đoán vậy có chắc không? Thử thêm đơn 50 nghìn: thành 50 triệu. Cả hai đơn đều gấp đúng một nghìn lần. Đúng là nó!"
- src: compositions/frames/25-kiem-chung.html
- blueprint: compose
- sfx: soft-pop, success-chime

Hình ảnh: 16:40. Bảng nhỏ hai cột "Đơn → Thanh toán" điền dần theo lời đọc: "120.000 → 120.000.000", "50.000 → 50.000.000"; bên phải mỗi dòng hiện "×1000". Khi đọc "Đúng là nó!", phần "* 1000" trong dòng code sáng lên lần nữa và hiện tick "Phán đoán đúng". Nhãn bước dưới dòng giờ: 'Bước 7 · Bảo trì'.

Chữ trên màn hình: 16:40 · Kiểm chứng phán đoán

Âm thanh: Tiếng bật nhẹ khi từng dòng của bảng hiện ra; tiếng "tinh" nhỏ ở "Đúng là nó!".

## Frame 26 — 16:50 · Sửa và chạy lại

- scene: Phần 1 · Một ngày · 16
- duration: 6.3s
- poster: 3.78
- transition_in: cut
- status: animated
- voiceover: "Bỏ phép nhân thừa, chạy lại một đơn y hệt của khách: 120 nghìn. Chuẩn rồi! May mà đoán đúng."
- src: compositions/frames/26-sua-loi.html
- blueprint: compose
- sfx: typing-fast, success-chime, relief-sigh

Hình ảnh: 16:50. Tay POV xoá "* 1000", dòng code thành "soTien = tongTien" nền xanh. Chạy lại cùng đơn: màn hình thanh toán hiện "120.000 đ" với tick xanh; sáu ô của luồng đặt hàng tick xanh lần lượt. Hai tay POV nắm lại giơ lên mừng nhẹ; chị Mai ở bàn bên nói vọng sang, bong bóng "Để chị kiểm thử lại!". Nhãn bước dưới dòng giờ: 'Bước 7 · Bảo trì'.

Chữ trên màn hình: 16:50 · Sửa và chạy lại

Âm thanh: Tiếng gõ phím ngắn; tiếng "ting" khi số tiền đúng; tiếng thở phào.

## Frame 27 — 16:55 · Tạo Pull Request

- scene: Phần 1 · Một ngày · 16
- duration: 7.7s
- poster: 4.62
- transition_in: cut
- status: animated
- voiceover: "Kiểm tra thêm những chỗ liên quan, như hoàn tiền và hoá đơn. Ổn cả thì tạo yêu cầu gộp code, nhờ anh Quân, trưởng nhóm, xem lại."
- src: compositions/frames/27-tao-pr.html
- blueprint: compose
- sfx: tap, notification

Hình ảnh: 16:55. Danh sách kiểm tra hiện bên phải: "Hoàn tiền ✓", "Hoá đơn ✓" (hai chỗ cùng dùng số tiền, mình chạy thử từng chỗ). Rồi trang yêu cầu gộp code mở ra (không có logo thật): tiêu đề "Sửa lỗi số tiền bị nhân 1000 ở thanh toán", hai dòng mô tả là vạch xám (không cần đọc), ô người xem lại "Anh Quân · trưởng nhóm", trạng thái "Đang chờ xem lại". Nhãn nhỏ: "Pull Request: nhờ xem lại code trước khi gộp vào code chung". Anh Quân ló đầu từ bàn bên: "Để anh xem!". Nhãn bước dưới dòng giờ: 'Bước 7 · Bảo trì'.

Chữ trên màn hình: 16:55 · Tạo Pull Request

Âm thanh: Tiếng bấm nhẹ khi tick từng mục; tiếng thông báo khi gửi yêu cầu gộp code.

## Frame 28 — 17:00 · Học thêm

- scene: Phần 1 · Một ngày · 17
- duration: 6.2s
- poster: 3.72
- transition_in: cut
- status: animated
- voiceover: "Năm giờ, dành ít phút đọc tài liệu về một công cụ mới. Công nghệ đổi nhanh, nên nghề này phải học thêm thường xuyên."
- src: compositions/frames/28-tu-hoc.html
- blueprint: compose
- sfx: scroll-ticks

Hình ảnh: 17:00. Màn hình mở trang tài liệu chính thức của một công cụ mới, tay POV kéo đọc, đánh dấu vài dòng. Nhãn nhỏ: "Học kỹ năng AI liên tục: 55,6% người làm IT được hỏi thấy ngày càng cần · ITviec 2025". Nhãn bước ẩn.

Chữ trên màn hình: 17:00 · Học thêm

Âm thanh: Tiếng cuộn trang nhẹ; nhạc dịu lại.

## Frame 29 — Giờ làm bình thường: không quá 8 giờ/ngày

- scene: Phần 1 · Một ngày · 17
- duration: 7.1s
- poster: 4.26
- transition_in: cut
- status: animated
- voiceover: "Năm rưỡi, tắt máy. Theo luật, giờ làm bình thường không quá 8 tiếng một ngày. Làm thêm phải được mình đồng ý."
- src: compositions/frames/29-cuoi-ngay.html
- blueprint: compose
- sfx: tap, soft-pop, phone-buzz

Hình ảnh: 17:30. Tay POV gõ ba dòng "Việc ngày mai" (chữ nguệch ngoạc, không cần đọc) vào ghi chú rồi tắt màn hình. Khi dòng chữ chính đã đứng yên, thẻ nhỏ hiện lên: "Làm thêm: phải được người lao động đồng ý · Bộ luật Lao động 2019". Màn hình tối đi thì điện thoại trên bàn sáng lên, xem trước tin nhắn của em họ: "Làm lập trình viên khó không ạ?". Nhãn bước ẩn.

Chữ trên màn hình: Giờ làm bình thường: không quá 8 giờ/ngày

Âm thanh: Tiếng bấm tắt máy; tiếng bật nhẹ khi thẻ hiện lên; tiếng điện thoại rung ở cuối cảnh.

## Frame 30 — Khó khăn 1/4 · Công nghệ đổi nhanh

- scene: Phần 2 · Khó khăn, thuận lợi · Dải bốn giấy nhớ ở góc trên sáng ô 2, kèm lớp chữ 1,5 giây "2 · Khó khăn, thuận lợi" chạy đè lên hình đang chuyển động
- duration: 7s
- poster: 4.2
- transition_in: cut
- status: animated
- voiceover: "Khó khăn? Công nghệ đổi nhanh: trên một trang việc làm, số tin tuyển IT cần kỹ năng AI đã tăng gần gấp đôi so với năm trước."
- src: compositions/frames/30-kho-khan-1.html
- blueprint: compose
- sfx: whoosh, phone-buzz, soft-pop

Hình ảnh: Dải bốn giấy nhớ ở góc trên sáng ô 2, kèm lớp chữ 1,5 giây "2 · Khó khăn, thuận lợi" chạy đè lên hình đang chuyển động; lời đọc bắt đầu ngay dưới lớp chữ. Tối ở nhà, điện thoại trong tay POV, đồng hồ 21:00, khung chat "Em họ": "Làm lập trình viên khó không ạ?". Thẻ khó khăn 1 trượt lên: con chip đổi màu liên tục, "Tin tuyển dụng IT cần kỹ năng AI: +94,4%", dòng nhỏ "6 tháng đầu 2026 so với 6 tháng đầu 2025 · Saramin Vietnam (TopDev)".

Chữ trên màn hình: Khó khăn 1/4 · Công nghệ đổi nhanh

Âm thanh: Tiếng vút cho thẻ tiêu đề; tiếng rung khi em họ nhắn; tiếng bật nhẹ khi thẻ hiện lên.

## Frame 31 — Khó khăn 2/4 · Cạnh tranh cao

- scene: Phần 2 · Khó khăn, thuận lợi · Thẻ 2
- duration: 10.1s
- poster: 6.06
- transition_in: cut
- status: animated
- voiceover: "Cạnh tranh cũng cao: cũng trên trang đó, nửa đầu năm 2026, việc làm IT chỉ tăng khoảng 2,6%, còn số đơn xin việc tăng hơn 21%."
- src: compositions/frames/31-kho-khan-2.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Thẻ 2: cánh cửa hẹp với hàng người xếp hàng, hai dòng "Việc làm IT +2,58%" và "Đơn xin việc +21,3%", nguồn "Saramin Vietnam (TopDev) · 6 tháng đầu 2026".

Chữ trên màn hình: Khó khăn 2/4 · Cạnh tranh cao

Âm thanh: Tiếng bật nhẹ khi thẻ hiện lên.

## Frame 32 — Khó khăn 3/4 · Code theo mẫu ít được cần

- scene: Phần 2 · Khó khăn, thuận lợi · Thẻ 3
- duration: 7.8s
- poster: 4.68
- transition_in: cut
- status: animated
- voiceover: "Và theo một khảo sát, nhiều người làm IT thấy việc viết code lặp lại theo mẫu đang ít được cần đến, từ khi công ty dùng AI."
- src: compositions/frames/32-kho-khan-3.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Thẻ 3: những khối code giống hệt nhau mờ dần, một khối được tô sáng: "Người làm IT có dùng AI hằng ngày: viết code lặp lại theo mẫu ít được cần hơn sau khi công ty dùng AI · khảo sát ITviec 2025". Em họ thả biểu tượng mặt ngạc nhiên.

Chữ trên màn hình: Khó khăn 3/4 · Code theo mẫu ít được cần

Âm thanh: Tiếng bật nhẹ khi thẻ hiện lên; nhạc trầm xuống một chút.

## Frame 33 — Khó khăn 4/4 · Sức khoẻ khi ngồi lâu

- scene: Phần 2 · Khó khăn, thuận lợi · Thẻ khó khăn 4 trượt lên, cùng kiểu ba thẻ trước
- duration: 9s
- poster: 5.4
- transition_in: cut
- status: animated
- voiceover: "Cuối cùng là sức khoẻ. Ngồi lâu, sai tư thế dễ đau cổ, đau lưng. Gù lưng cũng hay do sai tư thế. Nhớ đứng dậy đi lại, và chơi thể thao cho thư giãn."
- src: compositions/frames/33-kho-khan-4.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Thẻ khó khăn 4 trượt lên, cùng kiểu ba thẻ trước. Hình người nhìn nghiêng ngồi trước máy tính, lưng cong, đầu đưa ra trước; hai chấm đỏ nhẹ sáng lần lượt theo lời đọc, ở cổ (tới "đau cổ") và lưng dưới (tới "đau lưng"), cạnh mỗi chấm có nhãn nhỏ "cổ", "lưng". Tới "đứng dậy đi lại", hình người đứng thẳng dậy, bước một bước; hai chấm đỏ tắt, đường lưng chuyển màu trắng ngà (không dùng màu xanh ngọc của thẻ thuận lợi, và không vẽ như lưng được chữa thẳng); một dòng chữ hiện: "Cứ ngồi 40–50 phút: đứng dậy đi lại 5 phút". Nhãn nguồn nhỏ: "NHS · CCOHS · WHO 2020". Cuối cảnh, em họ thả biểu tượng giơ ngón cái.

Chữ trên màn hình: Khó khăn 4/4 · Sức khoẻ khi ngồi lâu

Âm thanh: Tiếng bật nhẹ khi thẻ hiện lên và khi hình người đứng dậy; nhạc vẫn trầm, để phần tươi lại dành cho thuan-loi-1.

## Frame 34 — Thuận lợi 1/3 · Lương cao

- scene: Phần 2 · Khó khăn, thuận lợi · Đổi sang thẻ màu xanh ngọc
- duration: 5.4s
- poster: 3.24
- transition_in: cut
- status: animated
- voiceover: "Còn thuận lợi? Ngành IT, phần mềm có lương cao nhất trong các ngành, theo một báo cáo tuyển dụng."
- src: compositions/frames/34-thuan-loi-1.html
- blueprint: compose
- sfx: success-chime

Hình ảnh: Đổi sang thẻ màu xanh ngọc. Biểu tượng chiếc cúp: "Lương cao nhất các ngành · TopCV 2025–2026". Không vẽ biểu đồ so sánh các ngành, vì nguồn chỉ nêu thứ hạng.

Chữ trên màn hình: Thuận lợi 1/3 · Lương cao

Âm thanh: Tiếng "ting" vui khi đổi sang thẻ xanh; nhạc tươi lại.

## Frame 35 — Thuận lợi 2/3 · Người giỏi vẫn thiếu

- scene: Phần 2 · Khó khăn, thuận lợi · Thẻ 2
- duration: 6.8s
- poster: 4.08
- transition_in: cut
- status: animated
- voiceover: "Dù cạnh tranh cao, nhiều công ty vẫn khó tuyển người giỏi, trong đó có người làm ứng dụng điện thoại và thiết kế hệ thống phần mềm."
- src: compositions/frames/35-thuan-loi-2.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Thẻ 2: kính lúp trên tờ hồ sơ, "Khó tuyển nhất: kỹ sư AI, lập trình ứng dụng di động, kiến trúc sư phần mềm… · TopCV 2025–2026".

Chữ trên màn hình: Thuận lợi 2/3 · Người giỏi vẫn thiếu

Âm thanh: Tiếng bật nhẹ khi thẻ hiện lên.

## Frame 36 — Thuận lợi 3/3 · AI, dữ liệu được săn đón

- scene: Phần 2 · Khó khăn, thuận lợi · Thẻ 3
- duration: 9.5s
- poster: 5.7
- transition_in: cut
- status: animated
- voiceover: "AI vừa là khó khăn, vừa là cơ hội: nhu cầu tuyển kỹ sư AI, khoa học dữ liệu, an ninh mạng tăng mạnh, có trường hợp lương tăng tới 30%."
- src: compositions/frames/36-thuan-loi-3.html
- blueprint: compose
- sfx: soft-pop, phone-buzz

Hình ảnh: Thẻ 3: các cột tăng dần cạnh biểu tượng AI: "Kỹ sư AI, khoa học dữ liệu, an ninh mạng được săn đón; có trường hợp lương các mảng này tăng tới 30% · Adecco Việt Nam 2026". Cuối cảnh, khung chat hiện bong bóng đang gõ của em họ: "Thế lương trăm triệu… thật hay đùa ạ?".

Chữ trên màn hình: Thuận lợi 3/3 · AI, dữ liệu được săn đón

Âm thanh: Tiếng bật nhẹ khi thẻ hiện lên; tiếng rung khi em họ đang gõ.

## Frame 37 — Bậc thang lương · trung vị

- scene: Phần 3 · Lương từng bậc · Dải bốn giấy nhớ ở góc trên sáng ô 3, kèm lớp chữ 1,5 giây "3 · Lương từng bậc" chạy đè lên hình đang chuyển động
- duration: 7s
- poster: 4.2
- transition_in: crossfade 0.4s
- status: animated
- voiceover: "Trăm triệu à? Để mình vẽ từng bậc nhé. Mình lấy mức đứng giữa của một khảo sát: một nửa số người cao hơn, một nửa thấp hơn."
- src: compositions/frames/37-luong-mo.html
- blueprint: compose
- sfx: whoosh, phone-buzz

Hình ảnh: Dải bốn giấy nhớ ở góc trên sáng ô 3, kèm lớp chữ 1,5 giây "3 · Lương từng bậc" chạy đè lên hình đang chuyển động; lời đọc bắt đầu ngay dưới lớp chữ. Đổi bối cảnh: mình gọi video cho em họ, cầm bút vẽ một bậc thang lên tấm bảng trắng nhỏ trên bàn (máy quay nhìn qua vai, điện thoại dựng bên cạnh). Dòng chữ nhỏ: "Trung vị = mức đứng giữa: một nửa cao hơn, một nửa thấp hơn · khảo sát ITviec 2025–2026".

Chữ trên màn hình: Bậc thang lương · trung vị

Âm thanh: Tiếng chuông gọi video; tiếng bút dạ kẽo kẹt trên bảng.

## Frame 38 — Thực tập · học việc

- scene: Phần 3 · Lương từng bậc · Bậc đầu được vẽ lên bảng
- duration: 4.6s
- poster: 2.76
- transition_in: cut
- status: animated
- voiceover: "Thực tập: như thợ học việc, chủ yếu là học. Nên chọn nơi có người kèm."
- src: compositions/frames/38-bac-thuc-tap.html
- blueprint: compose
- sfx: tap

Hình ảnh: Bậc đầu được vẽ lên bảng: "Thực tập (Intern) · học việc · chọn nơi có người kèm", không ghi lương vì chưa có số liệu mới. Từ bậc này, dòng nhỏ cố định ở đầu bảng: "Tên cấp bậc và việc từng bậc theo blog TopDev, ITviec · mỗi công ty mỗi khác".

Chữ trên màn hình: Thực tập · học việc

Âm thanh: Tiếng bút dạ khi vẽ thêm bậc.

## Frame 39 — Dưới 1 năm · ~12 triệu

- scene: Phần 3 · Lương từng bậc · Bậc 2
- duration: 6.1s
- poster: 3.66
- transition_in: cut
- status: animated
- voiceover: "Dưới một năm kinh nghiệm: khoảng 12 triệu một tháng. Làm việc được giao, gặp chỗ khó thì hỏi anh chị đi trước."
- src: compositions/frames/39-bac-moi.html
- blueprint: compose
- sfx: tap

Hình ảnh: Bậc 2: "Dưới 1 năm (Fresher) · ~12 triệu". Từ bậc này, nhãn nguồn cố định ở đầu bảng: "Lương trung vị lập trình viên back-end (phần chạy trên máy chủ) · ITviec 2025–2026 · triệu đồng/tháng". Số hiện ra đều, không nảy.

Chữ trên màn hình: Dưới 1 năm · ~12 triệu

Âm thanh: Tiếng bút dạ khi vẽ thêm bậc; số hiện ra đều, không nảy.

## Frame 40 — 1–2 năm · ~25 triệu

- scene: Phần 3 · Lương từng bậc · Bậc 3
- duration: 5.7s
- poster: 3.42
- transition_in: cut
- status: animated
- voiceover: "Một đến hai năm: khoảng 25 triệu. Tự làm được việc đơn giản, việc phức tạp vẫn cần người hướng dẫn."
- src: compositions/frames/40-bac-junior.html
- blueprint: compose
- sfx: tap

Hình ảnh: Bậc 3: "1–2 năm (Junior) · ~25 triệu". Hình người nhỏ tự cầm một hộp việc nhỏ, hộp việc lớn vẫn có người lớn đỡ cùng.

Chữ trên màn hình: 1–2 năm · ~25 triệu

Âm thanh: Tiếng bút dạ khi vẽ thêm bậc; số hiện ra đều, không nảy.

## Frame 41 — 3–4 năm · ~30 triệu

- scene: Phần 3 · Lương từng bậc · Bậc 4
- duration: 5.6s
- poster: 3.36
- transition_in: cut
- status: animated
- voiceover: "Ba đến bốn năm: khoảng 30 triệu. Làm độc lập, không cần kèm sát, bắt đầu chỉ việc cho người mới."
- src: compositions/frames/41-bac-middle.html
- blueprint: compose
- sfx: tap

Hình ảnh: Bậc 4: "3–4 năm (Middle) · ~30 triệu". Hình người tự làm, quay sang chỉ cho một người nhỏ hơn.

Chữ trên màn hình: 3–4 năm · ~30 triệu

Âm thanh: Tiếng bút dạ khi vẽ thêm bậc; số hiện ra đều, không nảy.

## Frame 42 — 5–8 năm · ~40 triệu

- scene: Phần 3 · Lương từng bậc · Bậc 5
- duration: 5.4s
- poster: 3.24
- transition_in: cut
- status: animated
- voiceover: "Năm đến tám năm: khoảng 40 triệu. Nhận bài toán khó, tìm giải pháp, xem lại code và kèm người khác."
- src: compositions/frames/42-bac-senior.html
- blueprint: compose
- sfx: tap

Hình ảnh: Bậc 5: "5–8 năm (Senior) · ~40 triệu". Hình người đứng cạnh một bản vẽ hệ thống, vài người nhỏ quanh đó.

Chữ trên màn hình: 5–8 năm · ~40 triệu

Âm thanh: Tiếng bút dạ khi vẽ thêm bậc; số hiện ra đều, không nảy.

## Frame 43 — Trên 8 năm · ~55 triệu

- scene: Phần 3 · Lương từng bậc · Bậc trên cùng
- duration: 4.6s
- poster: 2.76
- transition_in: cut
- status: animated
- voiceover: "Trên tám năm: khoảng 55 triệu một tháng. Nhưng khoan, đừng chỉ nhìn con số."
- src: compositions/frames/43-bac-tren-8.html
- blueprint: compose
- sfx: tap

Hình ảnh: Bậc trên cùng: "Trên 8 năm · ~55 triệu". Hình người leo tới bậc trên cùng, em họ trong khung gọi video tròn mắt. Cuối cảnh, em họ trong khung gọi video giơ một tờ giấy nhỏ: "Chưa tới 100 triệu ạ?".

Chữ trên màn hình: Trên 8 năm · ~55 triệu

Âm thanh: Tiếng bút dạ khi vẽ thêm bậc; số hiện ra đều, không nảy.

## Frame 44 — Mỗi báo cáo một số · mỗi nơi một mức

- scene: Phần 3 · Lương từng bậc · Bậc thang mờ đi, một thẻ vàng nhạt phủ lên, hai dòng
- duration: 9.4s
- poster: 5.64
- transition_in: cut
- status: animated
- voiceover: "Các số trên bậc thang là mức đứng giữa của một khảo sát. Báo cáo khác ghi người mới ra trường từ 13 đến 32 triệu. Lương còn tuỳ công ty, thành phố và tay nghề."
- src: compositions/frames/44-luu-y-luong.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Bậc thang mờ đi, một thẻ vàng nhạt phủ lên, hai dòng: "ITviec 2025–2026 (back-end, trung vị) · dưới 1 năm: ~12,4 triệu" và "Navigos 2026 (phát triển phần mềm, trước thuế) · mới ra trường: 13–32 triệu". Rồi thẻ lùi xuống, ba biểu tượng nhỏ hiện lần lượt: toà nhà (công ty), ghim bản đồ (thành phố), cờ lê (tay nghề). Dòng chữ nhỏ: "Tên cấp bậc và số năm mỗi công ty mỗi khác." Mỗi lúc chỉ một khối chữ.

Chữ trên màn hình: Mỗi báo cáo một số · mỗi nơi một mức

Âm thanh: Nhạc nhỏ lại cho phần lưu ý; tiếng bật nhẹ khi từng biểu tượng hiện.

## Frame 45 — Dưới 5 năm kinh nghiệm: 23–82 triệu

- scene: Phần 3 · Lương từng bậc · Trên bảng, dòng chữ "Đi làm dưới 5 năm", bút dạ kẻ một thanh dài
- duration: 9.1s
- poster: 5.46
- transition_in: cut
- status: animated
- voiceover: "Chênh lệch bao nhiêu? Dưới 5 năm trong nghề, báo cáo đó ghi từ 23 đến 82 triệu một tháng, tuỳ kinh nghiệm, kỹ năng, trách nhiệm công việc và công ty."
- src: compositions/frames/45-gioi-do-1.html
- blueprint: compose
- sfx: tap

Hình ảnh: Trên bảng, dòng chữ "Đi làm dưới 5 năm", bút dạ kẻ một thanh dài: đầu trái "23 triệu" có hình người cầm một hộp việc nhỏ, đầu phải "82 triệu" có hình người cầm một hộp việc lớn; thanh tô dần từ trái sang phải, không nảy. Dưới thanh: "tuỳ kinh nghiệm · kỹ năng · trách nhiệm · công ty". Nhãn nguồn: "Phát triển phần mềm · dưới 5 năm kinh nghiệm · lương trung bình trước thuế, chưa gồm thưởng (mức thấp – mức cao) · Navigos Group 2026". Em họ tròn mắt.

Chữ trên màn hình: Dưới 5 năm kinh nghiệm: 23–82 triệu

Âm thanh: Tiếng bút dạ kẻ thanh; số hiện ra đều.

## Frame 46 — Lên cấp: không chỉ nhờ số năm

- scene: Phần 3 · Lương từng bậc · Trên bảng, hai hình người cầm cùng một tấm thẻ "3 năm" nhưng đứng ở hai bậc khác nhau
- duration: 7.4s
- poster: 4.44
- transition_in: cut
- status: animated
- voiceover: "Lên cấp cũng vậy: số năm không quyết định tất cả. Nhà tuyển dụng ngày càng coi trọng người đã chứng tỏ được khả năng giải quyết vấn đề."
- src: compositions/frames/46-gioi-do-2.html
- blueprint: compose
- sfx: success-chime

Hình ảnh: Trên bảng, hai hình người cầm cùng một tấm thẻ "3 năm" nhưng đứng ở hai bậc khác nhau. Bên cạnh, một dấu tick hiện lên: "Giải quyết vấn đề". Nhãn nguồn: "Số năm không quyết định tất cả · blog ITviec" và "Nhà tuyển dụng coi trọng khả năng giải quyết vấn đề · Adecco Việt Nam 2026".

Chữ trên màn hình: Lên cấp: không chỉ nhờ số năm

Âm thanh: Tiếng 'ting' nhẹ khi dấu tick hiện lên.

## Frame 47 — Hai hướng phổ biến: chuyên gia hoặc quản lý

- scene: Phần 3 · Lương từng bậc · Bảng thu nhỏ lại cho cả thang, từ giữa thang rẽ ra hai nhánh, không ghi lương
- duration: 9.4s
- poster: 5.64
- transition_in: cut
- status: animated
- voiceover: "Leo thêm một đoạn sẽ gặp ngã rẽ: làm chuyên gia, thiết kế hệ thống cho cả nhóm, hay làm quản lý, dẫn dắt và giúp mọi người tiến bộ. Chọn chưa hợp thường vẫn đổi được."
- src: compositions/frames/47-hai-huong.html
- blueprint: compose
- sfx: whoosh

Hình ảnh: Bảng thu nhỏ lại cho cả thang, từ giữa thang rẽ ra hai nhánh, không ghi lương: "Chuyên gia · thiết kế hệ thống" và "Quản lý · dẫn dắt nhóm", tên chức danh viết nhỏ bên dưới (Tech Lead, Kiến trúc sư phần mềm / Trưởng nhóm, Quản lý kỹ thuật). Một mũi tên nhỏ nối hai nhánh: "Đổi hướng được".

Chữ trên màn hình: Hai hướng phổ biến: chuyên gia hoặc quản lý

Âm thanh: Tiếng bút dạ vẽ hai nhánh; tiếng vút nhẹ khi nhánh rẽ ra.

## Frame 48 — 100 triệu: có thật, ở vị trí cao nhất

- scene: Phần 3 · Lương từng bậc · Trên bảng trắng, hai nhánh vừa vẽ được nối lên một đỉnh chung phía trên
- duration: 9.3s
- poster: 5.58
- transition_in: cut
- status: animated
- voiceover: "Vậy lương trăm triệu: thật hay đùa? Thật, nhưng thường ở vị trí cao nhất: giám đốc công nghệ, mức đứng giữa nhỉnh hơn trăm triệu một tháng. Còn mới vào nghề, khoảng 12 triệu."
- src: compositions/frames/48-tram-trieu.html
- blueprint: compose
- sfx: pen-strike, success-chime

Hình ảnh: Trên bảng trắng, hai nhánh vừa vẽ được nối lên một đỉnh chung phía trên: "Giám đốc công nghệ (CTO) · ~101 triệu" (mức đứng giữa); đỉnh riêng của hai nhánh ghi "Kiến trúc sư phần mềm" và "Quản lý", không ghi số. Ở chân thang, dòng "Mới vào nghề: ~12 triệu" cùng cỡ chữ với dòng CTO, sáng lên đúng lúc lời đọc tới "mới vào nghề". Thẻ bình chọn của cảnh mở đầu hiện lại nhỏ ở góc trên: nút "Thật" được tick, kèm chữ "ở vị trí cao nhất"; nhãn "100 triệu?" trên dải góc đổi thành dấu tick. Nhãn nguồn: "ITviec 2025–2026 (trung vị)". Dòng nhỏ dưới cùng, nói thẳng chỗ các báo cáo vênh nhau: "Báo cáo khác · Adecco 2026, TP.HCM, trên 5 năm, lương cơ bản trước thuế (thấp–cao): CTO 270–350 triệu · mỗi báo cáo một cách tính".

Chữ trên màn hình: 100 triệu: có thật, ở vị trí cao nhất

Âm thanh: Tiếng bút dạ vẽ nối thang; tiếng "ting" khi nút "Thật" được tick.

## Frame 49 — Lương trung bình theo gốc công ty · khảo sát 2024

- scene: Phần 3 · Lương từng bậc · Bảng xoá phần thang, vẽ bốn cột lương trung bình theo gốc công ty, từ trái sang phải, cột lớn dần đều, không nảy
- duration: 7.6s
- poster: 4.56
- transition_in: cut
- status: animated
- voiceover: "Ở công ty nước ngoài, lương trung bình cũng cao hơn. Tính chung mọi bậc: công ty gốc Việt khoảng 37 triệu, gốc Mỹ, Canada khoảng 59 triệu."
- src: compositions/frames/49-cong-ty-nuoc-ngoai.html
- blueprint: compose
- sfx: pen-strike

Hình ảnh: Bảng xoá phần thang, vẽ bốn cột lương trung bình theo gốc công ty, từ trái sang phải, cột lớn dần đều, không nảy: "Gốc Việt ~37", "Gốc Nhật ~41", "Gốc châu Âu ~55", "Gốc Mỹ, Canada ~59" (triệu/tháng); cột gốc Việt rồi cột gốc Mỹ, Canada sáng theo lời đọc. Dòng nhỏ: "Lương trung bình, tính chung mọi bậc, chưa tách theo kinh nghiệm · ITviec, khảo sát 9–10/2024". Em họ trong khung gọi video gật đầu, ghi chép (không tròn mắt).

Chữ trên màn hình: Lương trung bình theo gốc công ty · khảo sát 2024

Âm thanh: Tiếng bút dạ tô cột.

## Frame 50 — Làm ở nước ngoài · lương chưa trừ thuế

- scene: Phần 3 · Lương từng bậc · Bảng xoá, vẽ nhanh bản đồ thế giới đơn giản, ghim hai nước kèm con số (triệu đồng/tháng)
- duration: 12.6s
- poster: 7.56
- transition_in: cut
- status: animated
- voiceover: "Còn làm ở nước ngoài? Ở Mỹ, mức đứng giữa khoảng 290 triệu một tháng; ở Nhật, trung bình khoảng 76 triệu, tính cả thưởng. Nhưng đó là lương chưa trừ thuế, và giá cả bên đó cũng gấp vài lần ở mình."
- src: compositions/frames/50-ra-nuoc-ngoai.html
- blueprint: compose
- sfx: pen-strike, soft-pop

Hình ảnh: Bảng xoá, vẽ nhanh bản đồ thế giới đơn giản, ghim hai nước kèm con số (triệu đồng/tháng): "Mỹ ~290" (mức đứng giữa) và "Nhật ~76" (trung bình, gồm thưởng); mỗi ghim sáng theo lời đọc. Dòng nhỏ: "Lương chưa trừ thuế, quy ra tháng · tỷ giá Vietcombank 20/11/2026 · Mỹ: BLS 5/2025 · Nhật: Bộ Y tế, Lao động và Phúc lợi, khảo sát 2025". Tới "giá cả", một nhãn hiện: "Mặt bằng giá chung: gấp khoảng 2–3,5 lần Việt Nam · World Bank, số liệu 2024". Cuối cảnh, em họ trong khung gọi video hỏi (bong bóng lời nói): "Vậy em nên học ngành gì ạ?".

Chữ trên màn hình: Làm ở nước ngoài · lương chưa trừ thuế

Âm thanh: Tiếng bút dạ cắm ghim; tiếng bật nhẹ khi em họ hỏi.

## Frame 51 — Ngành đại học (danh mục từ 2027)

- scene: Phần 4 · Học gì · Dải bốn giấy nhớ ở góc trên sáng ô 4, kèm lớp chữ 1,5 giây "4 · Học gì" chạy đè lên hình đang chuyển động
- duration: 6.2s
- poster: 3.72
- transition_in: crossfade 0.4s
- status: animated
- voiceover: "Học gì? Ở đại học có các ngành như Khoa học máy tính, Kỹ thuật phần mềm, Công nghệ thông tin, Hệ thống thông tin."
- src: compositions/frames/51-hoc-dai-hoc.html
- blueprint: compose
- sfx: whoosh, phone-buzz, tap

Hình ảnh: Dải bốn giấy nhớ ở góc trên sáng ô 4, kèm lớp chữ 1,5 giây "4 · Học gì" chạy đè lên hình đang chuyển động; lời đọc bắt đầu ngay dưới lớp chữ. Quay lại khung chat, em họ: "Vậy em nên học ngành gì ạ?". Bốn tên ngành hiện lần lượt như các thẻ tab: Khoa học máy tính · Kỹ thuật phần mềm · Công nghệ thông tin · Hệ thống thông tin, nhãn "Danh mục ngành của Bộ Giáo dục và Đào tạo, áp dụng tuyển sinh từ 2027". Không có tên trường, không có mã ngành.

Chữ trên màn hình: Ngành đại học (danh mục từ 2027)

Âm thanh: Tiếng vút cho thẻ tiêu đề; tiếng rung khi em họ hỏi; tiếng gõ nhẹ cho mỗi tên ngành.

## Frame 52 — Thích AI, dữ liệu?

- scene: Phần 4 · Học gì · Hai thẻ tab nữa trượt vào
- duration: 5.4s
- poster: 3.24
- transition_in: cut
- status: animated
- voiceover: "Nếu thích AI hay dữ liệu, có ngành Trí tuệ nhân tạo và Khoa học dữ liệu."
- src: compositions/frames/52-hoc-ai-du-lieu.html
- blueprint: compose
- sfx: tap

Hình ảnh: Hai thẻ tab nữa trượt vào: "Trí tuệ nhân tạo", "Khoa học dữ liệu" (nhãn nhỏ: cùng danh mục ngành).

Chữ trên màn hình: Thích AI, dữ liệu?

Âm thanh: Tiếng gõ nhẹ cho mỗi thẻ.

## Frame 53 — Cao đẳng, trung cấp: Lập trình máy tính

- scene: Phần 4 · Học gì · Thẻ "Cao đẳng, trung cấp
- duration: 8s
- poster: 4.8
- transition_in: cut
- status: animated
- voiceover: "Cao đẳng, trung cấp cũng có ngành Lập trình máy tính. Theo một báo cáo, gần 8 trong 10 người làm IT được hỏi học đại học, hơn 1 trong 10 học cao đẳng."
- src: compositions/frames/53-hoc-cao-dang.html
- blueprint: compose
- sfx: soft-pop

Hình ảnh: Thẻ "Cao đẳng, trung cấp: Lập trình máy tính" (nhãn Thông tư 77/2026) và ba thanh ngang: "Đại học 77,4% · Cao đẳng 13,4% · Chuyển từ ngành khác 11,3% · TopCV 2025–2026" (tổng hơn 100%).

Chữ trên màn hình: Cao đẳng, trung cấp: Lập trình máy tính

Âm thanh: Tiếng bật nhẹ khi các thanh hiện lên.

## Frame 54 — Kỹ năng 1/3 · Tiếng Anh

- scene: Phần 4 · Học gì · Thẻ "Kỹ năng" với ba ô tick
- duration: 5.5s
- poster: 3.3
- transition_in: cut
- status: animated
- voiceover: "Kỹ năng thì sao? Ngoài chuyên môn, tiếng Anh là tiêu chí tuyển dụng quan trọng, theo một báo cáo lương mới đây."
- src: compositions/frames/54-ky-nang-1.html
- blueprint: compose
- sfx: success-chime

Hình ảnh: Thẻ "Kỹ năng" với ba ô tick. Ô 1 sáng lên: bong bóng chữ "Tiếng Anh · tiêu chí tuyển dụng quan trọng, bên cạnh chuyên môn · Adecco Việt Nam 2026".

Chữ trên màn hình: Kỹ năng 1/3 · Tiếng Anh

Âm thanh: Tiếng "ting" khi ô đầu tiên được tick.

## Frame 55 — Kỹ năng 2/3 · Giao tiếp, làm việc nhóm

- scene: Phần 4 · Học gì · Ô 2
- duration: 5.4s
- poster: 3.24
- transition_in: cut
- status: animated
- voiceover: "Rồi giao tiếp và làm việc nhóm. Theo một báo cáo, nhiều ứng viên IT còn thiếu kỹ năng giao tiếp."
- src: compositions/frames/55-ky-nang-2.html
- blueprint: compose
- sfx: success-chime

Hình ảnh: Ô 2: ba người cùng nhóm, một bong bóng chung: "Ứng viên IT hay thiếu: giao tiếp, truyền đạt · TopCV 2025–2026" và "Nhà tuyển dụng coi trọng giao tiếp, làm việc nhóm · Adecco Việt Nam 2026".

Chữ trên màn hình: Kỹ năng 2/3 · Giao tiếp, làm việc nhóm

Âm thanh: Tiếng "ting" khi ô thứ hai được tick.

## Frame 56 — Kỹ năng 3/3 · Làm dự án thật

- scene: Phần 4 · Học gì · Ô 3
- duration: 5.4s
- poster: 3.24
- transition_in: cut
- status: animated
- voiceover: "Và dự án thật: nhà tuyển dụng ngày càng coi trọng sản phẩm bạn đã làm được."
- src: compositions/frames/56-ky-nang-3.html
- blueprint: compose
- sfx: success-chime

Hình ảnh: Ô 3: thư mục "Dự án thật" và tấm thẻ: "Nhà tuyển dụng ngày càng coi trọng sản phẩm đã làm (portfolio) · Adecco Việt Nam 2026" và "Doanh nghiệp IT ưu tiên ứng viên có dự án cụ thể · TopCV 2025–2026".

Chữ trên màn hình: Kỹ năng 3/3 · Làm dự án thật

Âm thanh: Tiếng "ting" khi ô thứ ba được tick.

## Frame 57 — Bắt đầu: tiếng Anh + 1 dự án nhỏ

- scene: Phần 4 · Học gì · Em họ gửi biểu tượng mắt sáng
- duration: 6s
- poster: 3.6
- transition_in: cut
- status: animated
- voiceover: "Còn đang đi học? Bắt đầu từ tiếng Anh, và thử làm một dự án nhỏ, như trang web giới thiệu lớp bạn."
- src: compositions/frames/57-bat-dau.html
- blueprint: compose
- sfx: phone-buzz, soft-pop

Hình ảnh: Em họ gửi biểu tượng mắt sáng. Thẻ cuối là hình phác một trang web giới thiệu lớp học, dòng nhắc nhỏ "Nhớ xin phép trước khi đăng ảnh bạn bè".

Chữ trên màn hình: Bắt đầu: tiếng Anh + 1 dự án nhỏ

Âm thanh: Tiếng tin nhắn đến; tiếng bật nhẹ khi thẻ hiện lên.

## Frame 58 — Muốn xem nghề nào tiếp theo?

- scene: Kết · Màn hình chat
- duration: 7.4s
- poster: 4.44
- transition_in: cut
- status: animated
- voiceover: "Viết code chỉ là một phần của nghề này. Bạn muốn xem một ngày của nghề nào tiếp theo? Bình luận cho mình nhé!"
- src: compositions/frames/58-question.html
- blueprint: compose
- sfx: notification

Hình ảnh: Màn hình chat: em họ gửi "Em cảm ơn ạ! Còn nghề khác thì sao?". Thẻ câu hỏi lớn hiện lên kèm biểu tượng bình luận nhấp nháy. Khung cuối giữ rõ câu hỏi.

Chữ trên màn hình: Muốn xem nghề nào tiếp theo?

Âm thanh: Tiếng tin nhắn đến; nhạc vui khép lại.
