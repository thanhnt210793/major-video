# Nhật ký 10 vòng viết và rà soát — it/tester-truoc-ngay-phat-hanh

Mỗi vòng có hai người rà soát:
- **Biên tập truyện / người xem 15 tuổi:** có xem tiếp không? Chấm mở đầu theo thang 12 điểm của `hook-patterns.md`, chấm truyện /10 (căng thẳng, cú ngoặt, cảm xúc, rõ ràng, kết thoả mãn, câu hỏi cuối).
- **Rà soát tiếng Việt + kiểm chứng:** nhịp đọc theo âm tiết (≈4,4–5,0 âm tiết/giây), dấu, từ chuyên môn, cách đọc cho TTS, thông tin chưa có nguồn, an toàn và độ tuổi.

| Vòng | Mở đầu /12 | Truyện /10 | Lý do một dòng |
|---|---|---|---|
| 1 | 8 | 5 | Đúng chủ đề nhưng 12 cảnh, 66 s, lỗi trừu tượng ("một ô đỏ"), không có khoảnh khắc cảm xúc. |
| 2 | 11 | 6 | Mở đầu "bỏ kèo trà sữa" rất cuốn, nhưng vòng mở đóng ở giây 9; đoạn giữa hụt hơi. |
| 3 | 10 | 6 | Thử mở đầu "lờ đi nhỉ?": có căng thẳng, nhưng người xem chưa biết lỗi gì nên không thấy được điều đang bị đe doạ. |
| 4 | 9 | 7 | Thử `pov-stakes` + câu nhân vật chốt; truyện chặt hơn nhưng câu mở đầu 15 âm tiết, quá chậm. |
| 5 | 11 | 7 | Chọn "gõ ổn hay nói ra" làm xương sống; "bỏ kèo" xuống cảnh 3 thành móc thứ hai. Còn thiếu lý do vì sao mình quyết định nói. |
| 6 | 11 | 8 | Thêm lý do ("người mất tiền là khách thật") và ba câu hỏi rủi ro; còn câu của chị Mai giọng giảng bài. |
| 7 | 11 | 8 | Kiểm chứng: bỏ mọi câu khẳng định chung "người kiểm thử không quyết định"; thêm nguồn công tắc tính năng. |
| 8 | 11 | 9 | Cú ngoặt ấm: chị Mai đã thấy mình gõ rồi xoá; câu đùa "bỏ kèo một tuần" khép vòng; không tăng ca. |
| 9 | 11 | 9 | Bản đầy đủ trong tệp JSON: hai cảnh vượt thời lượng, nhầm "tiền thật/tiền thử", "gõ ổn" dễ nghe nhầm. |
| 10 | 11 | 9 | Đã sửa hết; validator `--strict` đạt; 57,4 s, 11 cảnh, mọi cảnh còn dư ≥ 0,4 s so với tốc độ đọc chậm nhất. |

## Vòng 1 — bản nháp đầu

**Cấu trúc:** 12 cảnh tuyến tính. 17:40 → danh sách kiểm tra 119/120 → thấy lỗi ở tính năng mới → nhóm chat giục → do dự → ba câu hỏi rủi ro → gửi → họp nhanh → anh Quân chốt → chị Mai nói → sáng hôm sau → bật lại tuần sau → bài học → câu hỏi.
**Mở đầu:** `countdown` "16 giờ 30. Sáng mai phát hành… và ô cuối cùng đỏ."

Rà soát:
- Người xem: "ô đỏ" chẳng nói lên gì; 12 cảnh, tổng 66 s, vượt 60 s. Lỗi "tính toán chia tiền sai" khó hình dung. Không có lúc nào tim đập nhanh.
- Tiếng Việt/kiểm chứng: lời cảnh họp nhanh có ba người nói (một cảnh chỉ có một giọng); 17:40 gần giờ về, dễ hiểu là tăng ca.

Sửa: tìm lỗi cụ thể, dễ thấy với học sinh; chuyển giờ về 16:30.

## Vòng 2 — thử mở đầu "bỏ kèo"

**Mở đầu:** `relatable` "Bỏ kèo trà sữa rồi… mà vẫn bị trừ tiền?" + chữ "16:30 · Sáng mai phát hành".
**Lỗi mới:** tính năng "Chia tiền nhóm"; bạn rời nhóm phút chót vẫn bị trừ tiền. Lúc đầu viết "rời nhóm sau khi đặt", rồi nhận ra sau khi đặt mà vẫn phải trả là hợp lý, nên đổi thành "phút chót" (trước khi đặt).

Rà soát:
- Người xem: dừng lướt rất tốt, gần gũi, có chút hài. Nhưng câu hỏi chính của tập (nói hay im?) không có trong 3 s đầu; vòng mở về lỗi được trả lời ở giây 9, sau đó không còn gì kéo người xem.
- Kiểm chứng: lỗi là chi tiết truyện, cần ghi rõ "bản thử · tiền thử".

Sửa: giữ "bỏ kèo" nhưng tìm mở đầu mang được câu hỏi "nói hay im".

## Vòng 3 — thử `wrong-move` kiểu "lờ đi"

**Mở đầu:** con trỏ trên nút "Bỏ qua" cạnh ô đỏ: "Lỗi hiếm thôi… mình cứ lờ đi nhỉ?"

Rà soát:
- Người xem: có căng thẳng, nhưng chưa biết lỗi gì nên không thấy cái giá của việc lờ đi; "Bỏ qua" là nút giao diện xa lạ với học sinh.
- Tiếng Việt: "lờ đi nhỉ" nghe hơi gian, có thể làm nhân vật thành người xấu ngay giây đầu.

Sửa: giữ ý "làm sai trước mắt", nhưng đổi hành động sai thành điều ai cũng từng làm.

## Vòng 4 — thử `pov-stakes` và cấu trúc kể lùi

**Mở đầu:** chữ "POV: bạn là người kiểm thử, sáng mai phát hành"; lời "Cả nhóm chờ mình nói ổn… nhưng mình vừa thấy lỗi."

Rà soát:
- Người xem: ý hay nhất từ trước tới giờ là "cả nhóm chờ mình nói ổn". Nhưng câu 15 âm tiết, chữ chốt rơi sau 3 s; chữ trên màn hình lặp lại lời đọc.
- Tiếng Việt: "POV: bạn là…" trộn ngôi "bạn" và "mình".

Sửa: biến "cả nhóm chờ mình nói ổn" thành hình ảnh (ô soạn tin đã gõ "Ổn ạ"), lời đọc ngắn lại.

## Vòng 5 — chọn xương sống

**Mở đầu:** `wrong-move` khung chat, ô soạn tin "Ổn ạ", ngón tay trên Enter. Lời: "Chỉ cần gõ ổn… là sáng mai phát hành." Chữ: "Nhưng mình vừa thấy một lỗi…".
**Cấu trúc:** mở đầu (16:30) → quay lại 15:00, phần cũ xanh hết → lỗi "bỏ kèo" → về 16:30, gõ rồi xoá → nói ra → quyết định → sáng hôm sau.

Rà soát:
- Người xem: hai cái móc (gõ ổn? lỗi gì?), cái thứ hai trả lời ở giây 8–14 nên giữ người xem qua đoạn giữa. Nhưng chưa rõ vì sao mình đổi ý từ im sang nói: thiếu động lực.
- Tiếng Việt: còn 12 cảnh, cảnh "họp nhanh" chỉ là cảnh chuyển.

Sửa: gộp "họp nhanh" vào cảnh anh Quân chốt (thẻ ba lựa chọn hiện trên hình); bỏ cảnh "bật lại tuần sau", đưa vào lời cảnh sáng hôm sau.

## Vòng 6 — động lực và kỹ năng nghề

Thêm câu ngoặt "Nhưng nếu im, người mất tiền là khách thật", rồi tờ ghi chú ba dòng: ai bị, có hay gặp không, nặng cỡ nào.

Rà soát:
- Người xem: kỹ năng nghề giờ cụ thể, nhìn thấy được. Câu chị Mai "Em không cần chặn cửa, em chỉ cần bật đèn…" nghe như giảng bài, xuất hiện từ trên trời.
- Tiếng Việt: "rủi ro" là từ thường, học sinh hiểu; không cần dịch "risk". Tránh "×" trên màn hình vì có vẻ như công thức nhân.

Sửa: chữ trên màn hình "Rủi ro: hay gặp không? nặng cỡ nào?".

## Vòng 7 — kiểm chứng

Mở lại nguồn trong phiên này: ISTQB CTFL v4.0.1 (§1.1.1, §1.2.1, §1.4.3, §1.5.2, §2.2.3, §5.1.3, §5.2.1, §5.2.4, §5.3.2, §5.5) và bài "Feature Toggles" của Pete Hodgson trên martinfowler.com.

Rà soát:
- Câu "người kiểm thử không phải người quyết định phát hành" không có nguồn nói như quy tắc chung (có công ty giao quyền ký duyệt cho bộ phận kiểm thử). Đã bỏ khỏi lời kể; ý này chỉ còn trong lời của chị Mai, dưới dạng quan điểm của nhân vật, dựa trên mục tiêu "đưa thông tin để người liên quan quyết định khi đã nắm rõ".
- "Tạm tắt riêng phần chia tiền" và "tắt mà không sửa code" có nguồn (fact-005).
- "Sửa xong, thử lại mới bật" có nguồn kiểm thử xác nhận (fact-008).
- Ba lựa chọn trên thẻ là minh hoạ; để fact-004 ở mức medium.

## Vòng 8 — cảm xúc và cú ngoặt

Rà soát người xem: điểm cảm xúc còn phẳng; người xem đoán được "nói ra thì tốt".

Sửa:
- Cú ngoặt: chị Mai ngồi bàn bên **đã thấy mình gõ rồi xoá**. Câu mới: "Chị thấy em gõ rồi xoá mãi đấy. Tụi mình không đứng chặn cửa. Tụi mình bật đèn, để cả nhóm thấy rõ." Ấm, hơi trêu, không giảng.
- Anh Quân mở bằng "Cảm ơn em báo rõ": người xem chờ bị trách, nhưng được cảm ơn.
- Câu đùa khép vòng: tính năng chia tiền "xin bỏ kèo một tuần".
- Câu hỏi cuối dùng lại hình ô soạn tin: "gõ ổn… hay gõ khoan đã?", hai nút để bình luận.
- Không tăng ca: mọi việc xong trước giờ về.

## Vòng 9 — rà bản đầy đủ trong `storyboard.json`

Đếm âm tiết từng cảnh (tốc độ chậm nhất 4,4/giây + 0,3 s đầu cảnh):
- `next-day` 26 âm tiết / 6,2 s và `takeaway` 26 / 6,2 s: vượt.
- `chieu-nay` là cảnh dựng bối cảnh dài 5,8 s ngay sau mở đầu: chỗ dễ mất người xem nhất.
- `send`: "Ít gặp, nhưng là tiền thật" mâu thuẫn với nhãn "Bản thử · tiền thử".
- Mở đầu: TTS đọc "gõ ổn" không có ngoặc kép, dễ nghe thành "gõ giỏi".
- `takeaway`: "nói rõ… nắm rõ" lặp chữ.

## Vòng 10 — sửa và chốt

- `chieu-nay` rút còn 18 âm tiết / 5,0 s ("Phần cũ kiểm tra lại: xanh hết…"); nhãn giờ 15:00 thay cho "cả chiều nay".
- `send`: "Ít gặp, nhưng khách sẽ mất tiền thật."; bỏ "Rồi nín thở" (để âm thanh im bặt làm việc đó).
- `next-day`: bỏ "Chín giờ" khỏi lời (đã có trên nhãn), còn 24 âm tiết.
- `takeaway`: "Trước ngày phát hành, người kiểm thử không chỉ tìm lỗi. Mình nói rõ rủi ro, để cả nhóm cùng quyết." (21 âm tiết); thêm fact-006.
- Mở đầu và câu hỏi cuối: "gõ **chữ** ổn".
- Kết quả: 57,4 s, 11 cảnh; `node scripts/validate-storyboard.mjs … --strict` đạt, không cảnh báo.

Còn để người duyệt quyết: giữ hay bỏ từ lóng "bỏ kèo"; vẽ nhân vật anh Quân cho thư viện chung (xem `script.md`, mục Vấn đề còn mở).

## Kéo dài lên 75–90 giây

Lý do: người duyệt thấy dưới một phút câu chuyện chưa nói hết; giới hạn của kênh vừa nâng lên 30–90 s, và quá 60 s thì cần cú ngoặt thứ hai ở giữa. Giữ nguyên mở đầu, mạch chính (gõ "ổn ạ" hay nói → nói rõ rủi ro → anh Quân cảm ơn, phát hành và tạm tắt tính năng → cú ngoặt ấm của chị Mai → câu đùa "bỏ kèo") và những câu đã qua soát độc lập. Nhịp đọc lần này tính chặt hơn: 4,4 âm tiết/giây + 0,3 s cho mỗi "…", ".", "?", ":", "," + 0,3 s đầu cảnh.

| Vòng | Mở đầu /12 | Truyện /10 | Thời lượng | Lý do một dòng |
|---|---|---|---|---|
| K1 | 11 | 8 | ≈ 87,6 s, 16 cảnh | Thêm năm cảnh (chờ, cân nhắc, anh Tú, thử lại, bật lại); quá nhiều sau đỉnh truyện, hai lựa chọn chỉ được liệt kê. |
| K2 | 11 | 9 | 83,4 s, 15 cảnh | Gộp thử lại + bật lại; anh Tú mở "đường thứ ba" thành cú ngoặt; thử lại gọi lại Lan và 5/5. |
| K3 | 11 | 9 | 86,8 s, 15 cảnh | Đo lại nhịp theo luật chặt: bảy cảnh cũ bị thiếu 0,1–1,1 s → nới thời lượng; cắt chữ thừa ở cảnh mới để giữ dưới 90 s. |

### Vòng K1 — bản nháp kéo dài

**Thêm sau `send`:** `wait` (hai phút im lặng, anh Quân nhắn "Họp nhanh 5 phút nhé"), `weigh` (bàn họp: hoãn hay cứ lên), `tu` (anh Tú nhắc có công tắc), `confirm` (vài hôm sau thử lại đúng cảnh Lan) và `switch-on` (bật lại, Lan "bỏ kèo" không mất tiền oan). `next-day` thêm "Mình mở thử: phần cũ chạy êm".

Rà soát:
- Người xem 15 tuổi: `wait` là đoạn hồi hộp nhất của bản mới ("mình sắp bị mắng à?"), đáng giữ. Nhưng sau cú ngoặt của chị Mai còn tới bốn cảnh (sáng hôm sau, thử lại, bật lại, bài học) — đã biết kết rồi mà phim chưa hết. `weigh` mới chỉ đọc tên hai lựa chọn, chưa thấy cái giá của từng đường.
- Tiếng Việt + kiểm chứng: vượt giới hạn "thêm 2–4 cảnh"; `switch-on` lặp ý với `confirm`. "Hoãn cả bản" dễ hiểu nhầm là "hoãn cả bản sửa", cần "cả bản cập nhật". Lời anh Tú về công tắc dùng được fact-005 đã có; việc bật lại sau khi thử cần nguồn riêng.

### Vòng K2 — gọn lại, tìm cú ngoặt giữa

Sửa:
- Gộp `confirm` + `switch-on` thành một cảnh `confirm`: "Vài hôm sau, bản sửa tới. Mình thử lại đúng cảnh Lan rời nhóm… không bị trừ nữa. Lúc đó mới bật công tắc." Thứ tự "thử lại rồi mới bật" là điều người xem học được; chữ trên màn hình gọi lại 5/5.
- `weigh` viết theo cái giá của mỗi đường: "Hoãn cả bản cập nhật, phần đã xong cũng phải chờ. Cứ lên, khách có thể mất tiền. Cả bàn im lặng." Chữ trên màn hình: "Đường nào cũng có giá".
- `tu` thành cú ngoặt thứ hai: "Còn đường thứ ba: phần chia tiền anh có làm sẵn công tắc. Tắt riêng nó, các phần khác vẫn lên." (giọng Quốc Tuấn, một giọng một cảnh). Ý "làm sẵn công tắc · không cần sửa code" chuyển từ chữ trên màn hình cảnh `decide` sang đây; `decide` giữ nguyên lời anh Quân, chữ đổi thành "Chốt: 9:00 lên đúng giờ · Chia tiền nhóm: Tắt".
- `wait`: chữ "Mình làm hỏng ngày vui rồi sao?" mở câu hỏi mới ở khoảng 37 s; câu "Cảm ơn em báo rõ" ở `decide` trả lời nó.
- Kiểm chứng: mở lại bài "Feature Toggles" (Pete Hodgson, martinfowler.com) và ISTQB CTFL v4.0.1 (§1.1.1, §2.2.3, §5.1.3, §5.2.4) trong phiên này. Thêm **fact-009** (verified): bật công tắc khi nhóm đã tin tính năng không gây hại — "Once the team are confident that the new feature has no ill effects they modify their Toggle Configuration to turn it on". Bổ sung chi tiết truyện mới vào fact-007 (16:34, tin "Họp nhanh", hai lựa chọn và cái giá, công tắc của anh Tú, lần mở thử sáng phát hành, thử lại không bị trừ, bật sau đó).

Rà soát:
- Người xem: giữa video giờ có câu hỏi mới (họp rồi, bị trách không? hoãn hay lên?) và lời giải bất ngờ (đường thứ ba) — không còn đoạn hụt hơi. Phần sau chị Mai vẫn hơi dài.
- Tiếng Việt: lời mới đều là câu nói thường, không thuật ngữ; "code" chỉ ở chữ trên màn hình. Tin nhắn "Họp nhanh 5 phút nhé" cần viết "năm phút" trong lời đọc.

### Vòng K3 — đo nhịp chặt và chốt

- Đo lại cả 15 cảnh theo luật mới; bảy cảnh cũ vốn được tính bằng luật lỏng hơn nên thiếu: `takeaway` (24 âm tiết, cần 6,7 s, có 5,6 s), `chieu-nay`, `speak-up`, `mai`, `hook`, `bug`, `decide`. Nới thời lượng cho vừa, không đổi chữ nào của các cảnh đã duyệt. Mở đầu 3,6 s (vẫn dưới 4 s).
- Để tổng không sát 90 s: bỏ "Mình mở thử" khỏi lời `next-day` (lần mở thử sáng phát hành chỉ còn trên hình, chữ "Mở thử: phần cũ chạy · Chia tiền: "Sắp có""), bỏ "phút chót" ở `confirm`, `wait` còn 5,8 s.
- Kết quả: 86,8 s, 15 cảnh; cú ngoặt giữa ở 37–51 s (`wait` → `weigh` → `tu`); mọi cảnh dư 0–0,6 s; `node scripts/validate-storyboard.mjs … --strict` đạt.

Còn để người duyệt quyết: xem `script.md`, mục Vấn đề còn mở (vẽ anh Quân và anh Tú; "bỏ kèo"; cảnh `confirm` gần với tập `tester-loi-he-thong-that`). Bản kéo dài cần chạy lại `fact-checker` và `vi-script-reviewer`, rồi tạo lại tệp kichban.
