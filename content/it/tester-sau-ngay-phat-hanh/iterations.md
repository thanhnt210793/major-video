# Nhật ký 10 vòng viết – duyệt – sửa — it/tester-sau-ngay-phat-hanh

Mỗi vòng có hai người duyệt: **(A) biên tập câu chuyện / người xem 15 tuổi** (mở đầu, căng thẳng, cú ngoặt, cảm xúc, rõ ràng, phần trả lời, câu hỏi kết) và **(B) duyệt tiếng Việt + kiểm chứng** (nhịp âm tiết mỗi cảnh, dấu, từ chuyên môn, cách đọc TTS, thông tin chưa có nguồn, an toàn và độ tuổi). Điểm mở đầu chấm theo thang /12 của `hook-patterns.md`; điểm câu chuyện /10.

| Vòng | Mở đầu /12 | Câu chuyện /10 | Lý do một dòng |
|---|---|---|---|
| 1 | 7 | 5 | Kể theo giờ, 20 s đầu chỉ là kiểm tra suôn sẻ |
| 2 | 9 | 6 | Mở đầu bằng kết quả, nhưng lộ đáp án và có nguy cơ chê người già |
| 3 | 11 | 7 | Câu hỏi "xanh hết mà khách không thấy nút?" giữ được tò mò; phần điều tra đoán trúng quá dễ |
| 4 | 11 | 8 | Thêm năm máy thử đều thấy nút + ảnh khách gửi: có ngõ cụt rồi mới có manh mối; video dài 66 s |
| 5 | 11 | 8 | Cắt còn 59 s; thay từ tiếng Anh; nhịp đều hơn |
| 6 | 11 | 8,5 | Thêm cảnh thở phào và tin nhắn gõ dở để có cú rơi cảm xúc |
| 7 | 11 | 8,5 | Kiểm chứng: viết lại mọi câu về nghề cho khớp nguồn; bỏ câu tuyệt đối |
| 8 | 11 | 9 | Phần kết: tin nhắn cảm ơn "tự đặt được cháo rồi"; đổi câu hỏi kết |
| 9 | 11 | 9 | Sửa cách đọc TTS, số, dấu ngoặc; cân lại thời lượng |
| 10 | 11 | 9 | Đọc lại toàn bộ; câu hỏi kết quá dài so với cảnh, rút gọn và kéo cảnh dài thêm |

## Vòng 1 — bản nháp đầu

- **Cấu trúc:** 8:00 mở ứng dụng thật → thử nhanh đăng nhập, tìm món, đặt hàng → xanh hết → uống cà phê → góp ý của khách "không thấy nút Đặt hàng" (giây 21) → mình đoán ngay do cỡ chữ → báo lỗi → bài học "người dùng là bài kiểm tra cuối cùng".
- **Mở đầu:** `pov-stakes`, chữ "POV: bạn kiểm tra app sáng sau ngày phát hành", lời "Sáng sau ngày phát hành, mình mở ứng dụng thật đầu tiên." **7/12** (Dừng lướt 0, Cụ thể 1, Vòng mở 1, Gần gũi 1, Nhanh 2, Khớp 2).
- **(A):** khung đầu chỉ là chuẩn bị; vấn đề tới quá muộn; mình đoán ra nguyên nhân không cần manh mối, nên không có cú "à ra thế"; không có khoảnh khắc cảm xúc.
- **(B):** dùng "app", "smoke test", "feedback" trong lời đọc; câu "người dùng là bài kiểm tra cuối cùng" là khẳng định chưa có nguồn; cảnh 2 có 31 âm tiết trong 6 s (quá nhanh).

## Vòng 2 — thử mở đầu bằng kết quả

- **Đổi:** mở bằng `result-first`: "Lỗi hôm nay… do một bà cụ bảy mươi tuổi tìm ra." Cảnh 2 quay lại "8 giờ sáng".
- **Điểm:** mở đầu **9/12**, câu chuyện **6/10**.
- **(A):** tò mò hơn, nhưng nói luôn "bà cụ" là lộ một nửa đáp án; câu chữ có thể nghe như đem người lớn tuổi ra làm trò cười.
- **(B):** vi phạm tinh thần luật 5 (không chế giễu nhóm người); "bảy mươi tuổi" là chi tiết thừa; vẫn chưa có nguồn cho việc chữ to làm hỏng bố cục.
- **Sửa hướng:** bỏ ý "bà cụ tìm ra lỗi"; người tìm ra lỗi phải là người kiểm thử, người dùng chỉ là người gặp khó.

## Vòng 3 — câu hỏi khoảng trống

- **Đổi:** mở đầu `curiosity-question`: khung đầu là danh sách 5/5 xanh + thẻ góp ý "Mẹ tôi tìm mãi không thấy nút Đặt hàng"; lời "Xanh hết cả… mà khách không thấy nút Đặt hàng?" (10 âm tiết). Cảnh 2 thành "Mười lăm phút trước…".
- **Điểm:** mở đầu **11/12**, câu chuyện **7/10**.
- **(A):** câu hỏi cụ thể, không đoán được. Nhưng phần giữa vẫn phẳng: mình nhìn là biết ngay. Cần một ngõ cụt rồi một manh mối.
- **(B):** "Đặt hàng" trong lời đọc không cần ngoặc kép (TTS ngắt lạ); đã tìm được nguồn Microsoft Learn (kiểm tra trên hệ thống thật) và Fowler/Wilsenach (người dùng khó đoán, kiểm tra không bao hết).

## Vòng 4 — thêm ngõ cụt và manh mối

- **Đổi:** cảnh `puzzle`: năm máy thử đều thấy nút ("Máy thử 5/5 · Máy khách: không"), rồi phóng to ảnh khách gửi thấy chữ to bất thường. Cảnh `insight`: nhớ ra điện thoại của bà nội mình lúc nào cũng để chữ to hết cỡ, thử y vậy → `found`.
- Thử thêm hai mở đầu khác: `myth-vs-reality` (8/12) và `relatable` "Điện thoại ông bà bạn có để chữ to hết cỡ không?" (9/12, lộ nguyên nhân). Giữ bản vòng 3.
- **Điểm:** mở đầu **11/12**, câu chuyện **8/10**.
- **(A):** giờ có điều tra thật và cú ngoặt ấm áp (bà nội của chính mình). Nhưng 13 cảnh, 66 s, quá 60 s.
- **(B):** cảnh `insight` 27 âm tiết trong 5 s (5,4 âm tiết/giây, quá nhanh). Cần nguồn cho "chỉnh cỡ chữ" và "chữ to làm khuất nút".

## Vòng 5 — cắt cho gọn

- **Đổi:** bỏ cảnh "anh Tú sửa lỗi" riêng (gộp vào nhãn trong cảnh `report` và câu "Hai hôm sau có bản sửa"); gộp hai cảnh bài học thành một `takeaway`. Còn 12 cảnh, 59 s.
- Thay từ: "app" → "ứng dụng", "smoke test" → "thử nhanh / kiểm tra nhanh các chức năng chính", "feedback" → "góp ý", "bug" → "lỗi", "release" → "phát hành".
- **Điểm:** mở đầu **11/12**, câu chuyện **8/10**.
- **(A):** nhịp nhanh hơn, mỗi 5–6 s có một thay đổi. Cảm xúc "thở phào" vẫn mỏng, cú rơi ở góp ý chưa đủ đau.
- **(B):** `insight` còn 20 âm tiết / 5,6 s (ổn). Đã có nguồn Android (cỡ chữ tới 200%) và W3C WCAG 1.4.4 (chữ to 200% không được mất chức năng; điều khiển bị che khuất là lỗi).

## Vòng 6 — cú rơi cảm xúc

- **Đổi:** cảnh `relief`: mình thở phào, đang gõ dở "Ổn hết rồi chị ơi"… thì góp ý hiện lên (chút hài nhẹ, tự cười mình). Cảnh `feedback` thêm câu "Bà chỉ muốn tự đặt một bát cháo." để người xem thương người dùng chứ không cười họ.
- **Điểm:** mở đầu **11/12**, câu chuyện **8,5/10**.
- **(A):** đã có đường cảm xúc: nhẹ nhõm → hụt hẫng → tò mò → thương người dùng. Thiếu một câu "chốt" từ người có kinh nghiệm để biến chuyện thành bài học nghề.
- **(B):** `relief` 21 âm tiết / 4,6 s quá sát; kéo cảnh lên 5 s. Không nêu tên, số sao của khách để tránh chê khách.

## Vòng 7 — kiểm chứng

- **Đổi:** thêm cảnh `mai` (giọng Trúc Ly): "Người dùng thật hay dùng theo cách mình chưa nghĩ tới đấy em." Chữ "Mình không phải người dùng" (nguồn Nielsen Norman Group, "You Are Not the User").
- Rà mọi câu về nghề: bỏ "người dùng là bài kiểm tra cuối cùng" (quá tuyệt đối) → "Phát hành chưa phải vạch đích. Người dùng thật cho mình thêm bài kiểm tra mới." (Microsoft Learn: "Full deployment doesn't mean that testing is over"; Wilsenach: theo dõi hệ thống thật cho phản hồi về tình huống chưa lường trước). Bỏ ý "người già hay để chữ to" khỏi lời đọc, chỉ giữ chi tiết truyện về bà nội của mình.
- **Điểm:** mở đầu **11/12**, câu chuyện **8,5/10**.
- **(A):** câu của chị Mai gọn và dễ nhớ.
- **(B):** 9 thông tin có nguồn, đều đã mở trang trong phiên này; 1 mục tình huống giả lập. Không còn mục "chưa kiểm chứng".

## Vòng 8 — phần trả lời và câu hỏi kết

- **Đổi:** cảnh `payoff`: "Hai hôm sau có bản sửa. Khách nhắn lại: "Mẹ tôi tự đặt được cháo rồi." Vui hơn cả hôm phát hành." — nối lại bát cháo ở cảnh `feedback` và câu thở phào ở cảnh `relief`.
- Câu hỏi kết cũ "Bạn nghĩ người dùng nào khó đoán nhất?" (chung chung) → "Nếu kiểm thử một ứng dụng, bạn sẽ nhờ ai trong nhà dùng thử đầu tiên?" (gắn với nghề, dễ trả lời, gợi đúng bài học). Phương án dự phòng: "Ở nhà bạn, ai để chữ điện thoại to nhất?"
- **Điểm:** mở đầu **11/12**, câu chuyện **9/10**.
- **(A):** kết có hậu, ấm, đúng lời hứa. Một học sinh 15 tuổi có lý do để bình luận (kể về ông bà mình).
- **(B):** cảnh `payoff` 22 âm tiết / 5,4 s (4,1/s) ổn.

## Vòng 9 — sẵn sàng cho TTS

- **Đổi:** thêm `ttsNarration` bỏ dấu ngoặc kép trong các câu trích (relief, feedback, mai, report, payoff); không có số nào trong lời đọc (đã viết bằng chữ: "Mười lăm phút", "Năm máy", "Hai hôm"). Chữ trên màn hình giữ số (8:15, 5/5, 200%).
- Giữ "Đặt hàng" viết hoa trong phụ đề (tên nút), TTS đọc "đặt hàng".
- **Điểm:** mở đầu **11/12**, câu chuyện **9/10**.
- **(B):** thêm `sound` và `sfx` khớp cho từng cảnh, chỉ dùng hiệu ứng có sẵn trong `assets/audio/sfx/`.

## Vòng 10 — đọc lại toàn bộ

- **(A):** mở đầu, ngõ cụt, manh mối, cú ngoặt, cảm xúc, kết đều có; không chê ai; không nói về lương hay nỗi sợ tương lai. Khác các tập còn lại: không có sự cố nghiêm trọng, không có buổi tối trước phát hành, không có họp đứng buổi sáng.
- **(B):** đếm lại âm tiết: câu hỏi kết 17 âm tiết / 3,6 s (4,7/s) quá nhanh → rút còn "Nếu kiểm thử một ứng dụng, bạn sẽ nhờ ai trong nhà dùng thử?" (14 âm tiết) và kéo cảnh lên 4 s, bớt 0,4 s ở cảnh `smoke` (19 âm tiết / 5,6 s). Mục tiêu học tập bỏ chữ "luôn" (khẳng định tuyệt đối).
- `node scripts/validate-storyboard.mjs … --strict`: đạt.
- **Điểm cuối:** mở đầu **11/12**, câu chuyện **9/10**. Điểm trừ còn lại: "Gần gũi" của câu mở đầu chỉ 1/2 (chữ "khách" chưa gắn với đời học sinh; chi tiết bà nội đến sau).

# Kéo dài lên 75–90 giây (2026-11-19)

Người duyệt thấy dưới 1 phút câu chuyện chưa nói hết; giới hạn kênh nay là 30–90 s, và quá 60 s cần một cú ngoặt thứ hai quanh giữa video. Giữ nguyên mở đầu, mạch chính và các câu đã qua duyệt độc lập (câu chị Mai, "Mẹ tôi tự đặt được cháo rồi", "có thể thành bài kiểm tra mới"). Nhịp tính an toàn: 4,4 âm tiết/giây + ~0,3 s cho mỗi "…", ".", "?", "!", ":". Hai vai duyệt như cũ: **(A)** người xem 15 tuổi / biên tập câu chuyện, **(B)** tiếng Việt + kiểm chứng.

| Vòng | Thời lượng | Số cảnh | Câu chuyện /10 | Lý do một dòng |
|---|---|---|---|---|
| K1 | 86 s | 16 | 8,5 | Thêm cú ngoặt `why`, cảnh thử lại, cảnh thử thêm, cảnh bà nội; cảnh thử thêm còn rời rạc |
| K2 | 86,4 s | 16 | 9 | Cảnh thử thêm gọi lại câu chị Mai; bỏ chi tiết "bà đang tìm nút" |
| K3 | 86,4 s | 16 | 9 | Soát TTS, chữ trên màn hình, nguồn mới; `--strict` đạt |

## Vòng K1 — bản nháp 86 s

- **Thêm 4 cảnh:**
  - `why` (37 s, cú ngoặt giữa video): "Nhưng khoan… sao năm máy thử không bắt được? Vì máy nào cũng để chữ mặc định, giống hệt máy tụi mình." Đặt *trước* câu chị Mai, để câu "đừng đoán thay họ" trả lời đúng câu hỏi này.
  - `confirm`: hai hôm sau có bản sửa, thử lại đúng máy chữ to nhất (kiểm thử xác nhận, fact-011, ISTQB §2.2.3).
  - `more`: thử thêm máy nhỏ nhất, giao diện tối, chữ đậm (fact-012, trợ giúp Android).
  - `ba-noi`: bản sửa phát hành, gọi điện có hình nhờ bà nội đặt thử, mình chỉ ngồi nhìn, bà tự bấm được.
- **Sửa cảnh cũ:** `payoff` bỏ "Hai hôm sau có bản sửa" (đã sang `confirm`), mở bằng "Đúng lúc ấy, khách nhắn:…" để nối với cuộc gọi bà nội; `mai` nhìn hàng máy thử "Mặc định". Kéo dài các cảnh cũ vốn vượt nhịp 4,4/s (smoke, relief, puzzle, report, takeaway) và cho `feedback` thêm chỗ thở.
- Bản nháp đầu đặt `more` *trước* `confirm`; (B) bắt lỗi logic: trước khi sửa, chữ to nhất trên máy nào cũng mất nút, nên "nút vẫn còn" là sai. Chuyển `more` ra sau `confirm`.
- **(A):** cú ngoặt đến đúng lúc người xem vừa có đáp án, nên giữ được tò mò; thứ tự bà nội → tin nhắn của khách giữ vòng mở "mẹ của khách đặt được chưa?" tới 71 s. Nhưng `more` nghe như liệt kê, không gắn với chuyện; "máy tụi mình" hơi tối nghĩa.
- **(B):** `confirm` "đúng máy chữ to nhất" cụt, nghe như tên máy; cần "đúng chiếc máy để chữ to nhất". Không còn từ tiếng Anh ("gọi điện", không "gọi video"). fact-011, fact-012 mở nguồn trong phiên, trích nguyên văn trong `notes`.

## Vòng K2 — gắn cảnh mới vào mạch

- **Đổi:** `why` → "…giống điện thoại tụi mình." `more` → "Lần này mình không đoán nữa: máy nhỏ nhất, giao diện tối, chữ đậm… thử hết, nút vẫn nằm gọn." (gọi lại câu chị Mai, thêm fact-004). `confirm` → "Mình thử lại đúng chiếc máy để chữ to nhất…", kéo lên 6,2 s.
- **(A):** nửa sau đều là tin vui; để giữ chút hồi hộp, `confirm` có một nhịp im như nín thở trước khi nút hiện. Ở `ba-noi`, âm thanh cũ có "khoảng lặng khi bà đang tìm nút", mâu thuẫn với "bấm được ngay" và dễ thành chuyện bà chậm; đổi thành khoảng lặng *mình* hồi hộp chờ, tay không chạm vào gì.
- **(B):** bà nội được thể hiện là người tự dùng được ứng dụng, không bị cười; dùng ứng dụng thật sau khi bản sửa đã phát hành (ghi vào fact-010). Không câu nào nói người lớn tuổi nói chung hay để chữ to.

## Vòng K3 — đọc lại toàn bộ

- **(A):** đường cảm xúc: nhẹ nhõm → hụt hẫng → tò mò → "à ra thế" (32 s) → câu hỏi mới (37 s) → bài học → hồi hộp chờ bản sửa → bà tự bấm được → tin nhắn của khách → bài học chung → câu hỏi kết. Cứ 5–7 s có một thay đổi. Cảnh yếu nhất còn lại là `more`; ghi vào "Vấn đề còn mở" để người duyệt quyết (bỏ thì còn 80,6 s).
- **(B):** bỏ `ttsNarration` thừa ở `why` (giống hệt `narration`); chữ trên màn hình `more` dùng "giao diện tối" cho khớp lời đọc. Đếm nhịp: mọi cảnh có dư 0,05–0,68 s ở 4,4 âm tiết/giây. `hook.payoffSceneId` vẫn là `found` (id không đổi). `node scripts/validate-storyboard.mjs … --strict`: đạt.
- **Điểm cuối:** mở đầu **11/12** (không đổi), câu chuyện **9/10**. Điểm trừ: nửa sau ít căng thẳng hơn nửa đầu, đổi lại phần kết ấm và đủ ý hơn bản 59 s.
