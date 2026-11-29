# Nhật ký 10 vòng viết – duyệt – sửa — it/tester-ngay-binh-thuong

Mỗi vòng có hai người duyệt: **(A) biên tập câu chuyện / người xem 15 tuổi** (có xem tiếp không, mở đầu, căng thẳng, cú ngoặt, cảm xúc, trả lời, câu hỏi kết) và **(B) duyệt tiếng Việt + kiểm chứng** (nhịp âm tiết mỗi cảnh ≤ ~4,5 × thời lượng, dấu, từ chuyên môn, cách đọc cho TTS, thông tin chưa có nguồn, phù hợp lứa tuổi). Điểm mở đầu theo thang /12 của `hook-patterns.md`; điểm câu chuyện /10 là đánh giá của người duyệt A.

| Vòng | Mở đầu /12 | Câu chuyện /10 | Lý do một dòng |
|---|---|---|---|
| 1 | 6 | 5 | Kể theo giờ, mở bằng setup; lỗi không liên quan gì tới việc hỏi buổi sáng |
| 2 | 8 | 6 | Mở "trên máy anh vẫn chạy" hài nhưng lặp video trước, đặt hai người thành đối thủ |
| 3 | 7 | 6 | Thử "tưởng kiểm thử chỉ bấm bấm" — chung chung, trùng tập bằng tay/tự động |
| 4 | 10 | 7 | Đổi sang mốc "200.000đ" của tính năng miễn phí giao hàng; nối câu hỏi sáng với lỗi chiều |
| 5 | 10 | 8 | Cắt còn 11 cảnh; cú ngoặt anh Tú "quên nhập mã" giải thích vì sao máy anh vẫn chạy |
| 6 | 11 | 8 | Sửa thông tin: thêm nguồn cho "sát mốc dễ sai", bỏ câu khẳng định chung không có nguồn |
| 7 | 11 | 9 | Thêm nhịp cảm xúc "Hay mình nhầm?" và lời cảm ơn của anh Tú |
| 8 | 11 | 9 | Câu hỏi kết đổi sang mời người xem tự đặt câu hỏi cho dòng yêu cầu |
| 9 | 11 | 9 | Rà từ chuyên môn, chữ trên màn hình, nhịp từng cảnh |
| 10 | 11 | 9 | Chốt: đọc lại toàn bộ như người xem lần đầu, sửa vài chữ, xác nhận kiểm tra chặt đạt |

---

## Vòng 1 — bản nháp đầu

**Cấu trúc:** 13 cảnh, ~63 s. 9:00 họp đầu ngày → đọc yêu cầu "đăng nhập bằng số điện thoại" → hỏi "số có số 0 đầu không?" → viết bài kiểm tra → tìm lỗi nút "Gửi mã" bấm nhiều lần gửi nhiều tin → anh Tú "trên máy anh vẫn chạy" → viết phiếu → anh tái hiện được → chốt → câu hỏi "Bạn có muốn làm kiểm thử không?". Mở đầu: "Chín giờ sáng, mình bắt đầu một ngày làm kiểm thử."

**A — câu chuyện:**
- Mở đầu là lời giới thiệu, khung đầu là bàn làm việc trống: mở đầu 6/12 (Dừng lướt 0, Cụ thể 1, Vòng mở 0…).
- Câu hỏi buổi sáng (số 0 đầu) và lỗi buổi chiều (bấm nhiều lần) không dính nhau: người xem không thấy việc "hỏi sớm" có tác dụng gì.
- Lỗi bấm nhiều lần quá giống lỗi bấm "Đặt hàng" hai lần của tập `tester-manual-hay-auto`.
- Câu hỏi kết có/không, không ai muốn bình luận.

**B — tiếng Việt + kiểm chứng:** 63 s quá 60 s; cảnh "viết bài kiểm tra" 38 âm tiết trong 6 s (vượt ~11). Chưa có nguồn nào cho "người kiểm thử tham gia từ khi đọc yêu cầu".

**Sửa:** chuyển sang vòng 2 với mở đầu khác hẳn, tìm một lỗi khác.

## Vòng 2 — mở bằng "Trên máy anh vẫn chạy mà!" (`result-first`)

**Cấu trúc:** khung chat "Trên máy anh vẫn chạy mà em!" → "Quay lại 9 giờ sáng…" → ngày làm việc → phiếu báo lỗi → anh Tú cảm ơn.

**A:** Mở đầu 8/12, có tiếng cười, nhưng: (1) câu này là đỉnh hài của video `loi-production-sau-release`, lặp trong cùng loạt; (2) mở bằng lời lập trình viên chối khiến người xem nghĩ đây là chuyện "kiểm thử vs lập trình viên" — ngược với bài học "cùng một đội"; (3) vẫn chưa nối được câu hỏi sáng với lỗi.

**B:** Cần câu nối "Quay lại 9 giờ sáng…" tốn 2 s; cảnh tóm tắt ngày bị dồn. Ghi chú nguồn: tìm được ISTQB §1.5.1 ("Testers are often the bearers of bad news") cho khoảnh khắc báo lỗi.

**Sửa:** giữ câu "trên máy anh vẫn chạy" làm cảnh giữa (không mở đầu); tìm một lỗi mà câu hỏi buổi sáng *chính là* chỗ có lỗi.

## Vòng 3 — `myth-vs-reality`

**Mở đầu thử:** "Tưởng kiểm thử chỉ ngồi bấm bấm? Sáng nay mình chỉ… đọc."

**A:** 7/12. Không có chi tiết cụ thể, tự trả lời ngay; trùng ý tập bằng tay/tự động; dễ bị hiểu là coi thường việc bấm thử (luật 5).

**B:** "Tưởng… hoá ra…" cần nguồn cho vế "thực tế" — có ISTQB §3.1 nhưng câu quá chung.

**Sửa:** bỏ. Đổi tính năng sang **miễn phí giao hàng cho đơn từ 200.000đ**: học sinh nào đặt đồ ăn cũng biết mốc này và mã giảm giá. Chỗ mơ hồ tự nhiên: 200.000đ tính trước hay sau khi trừ mã?

## Vòng 4 — mốc 200.000đ, mở đầu `curiosity-question`

**Cấu trúc:** mở đầu "Đơn từ 200 nghìn… là trước hay sau khi trừ mã giảm giá?" → họp đầu ngày → hỏi chị Mai → chị trả lời "sau khi trừ mã" → viết bài kiểm tra sát mốc → tìm lỗi: còn 190.000đ vẫn miễn phí → anh Tú "trên máy anh vẫn chạy" → phiếu báo lỗi → anh tái hiện → chốt → câu hỏi. 12 cảnh, 61 s.

**A:** Mở đầu 10/12 (gần gũi 2, cụ thể 2). Cú ngoặt hay: lỗi nằm đúng chỗ mình hỏi sáng nay. Nhưng: không có lý do vì sao "máy anh vẫn chạy"; không có nhịp cảm xúc nào, mọi thứ trơn tru quá; 12 cảnh hơi nhiều.

**B:** 61 s > 60; cảnh `checks` 31 âm tiết/6 s; số trong lời đọc chưa viết thành chữ cho TTS.

**Sửa:** gộp "tìm lỗi" và "đúng chỗ mình hỏi"; rút lời từng cảnh.

## Vòng 5 — cú ngoặt "anh quên nhập mã"

**Thay đổi:** anh Tú làm theo phiếu, phát hiện mình *quên nhập mã* khi thử → vừa giải thích vì sao máy anh vẫn chạy, vừa cho thấy giá trị của "các bước làm" trong phiếu. Gộp cảnh, còn 11 cảnh, 54,4 s.

**A:** Câu chuyện 8/10: có câu hỏi, cú ngoặt, trả lời. Còn thiếu khoảnh khắc người xem *cảm* được — người kiểm thử mới có ngại báo lỗi không?

**B:** Nhịp: mọi cảnh ≤ 4,5 âm tiết/giây trừ `found` (26/5,8 s — sát). Câu "Sát mốc là chỗ dễ sai" là khẳng định về nghề, chưa có nguồn.

**Sửa:** rút `found` còn 24 âm tiết.

## Vòng 6 — rà thông tin (vai fact-checker)

- "Sát mốc là chỗ dễ sai" → thêm fact-006, ISTQB §4.2.2 phân tích giá trị biên ("developers are more likely to make errors…"). Đã mở nguồn.
- "Họp nhanh 15 phút" → fact-001, Scrum Guide (Daily Scrum 15 phút, cùng giờ cùng chỗ). Video chỉ nói nhóm của nhân vật họp như vậy.
- "Chưa rõ thì đừng đoán, hỏi trước đã" → fact-002, ISTQB §3.1 "By asking the right questions…", §3.1.3 lỗi trong yêu cầu gồm "ambiguities", §1.3 "Early testing saves time and money."
- Phiếu báo lỗi → fact-003, ISTQB §5.5. Video không nói bốn phần là đủ (phiếu thật còn mức độ nghiêm trọng, trạng thái…).
- Bỏ câu nháp "Lỗi luôn nằm ở mốc" (quá mạnh so với nguồn).
- Phí giao 15.000đ, các mốc giờ, lỗi minh hoạ → fact-007 `simulation`.

**A:** Mở đầu 11/12 sau khi đổi chữ trên màn hình thành "POV: một ngày bình thường làm kiểm thử" (bổ sung chứ không lặp lời đọc).

## Vòng 7 — nhịp cảm xúc

**A:** Sau "Trên máy anh vẫn chạy mà em!", nhân vật lập tức viết phiếu — quá "hoàn hảo", thiếu người. Người kiểm thử mới thường tự nghi mình.

**Sửa:** mở cảnh `report` bằng "Hay mình nhầm?" (một nhịp im), rồi "Mình không cãi, mà gửi anh phiếu báo lỗi thật rõ…" — đúng tinh thần ISTQB §1.5.1 (báo lỗi một cách xây dựng). Thêm vào lời anh Tú "Phiếu rõ quá, cảm ơn em." → trả lời cảm xúc, chốt ý "cùng một đội" mà không cần giảng.

**B:** Kiểm tra lại nhịp `report` 26 âm tiết/7 s (≤ 31,5) và `repro` 14/4 s (≤ 18). Đạt.

## Vòng 8 — câu hỏi kết

**A:** "Bạn thích hỏi hay thích thử?" không có câu trả lời thú vị. Đổi thành "Nếu là bạn, bạn sẽ hỏi thêm câu gì về dòng yêu cầu này?" — người xem có thể bình luận ngay (phí giao tính cho mấy cửa hàng? đơn đúng 200.000đ thì sao? mã giao hàng có cộng không?…), và nó lặp lại đúng kỹ năng của video. Cảnh cuối đẩy về thẻ yêu cầu như khung đầu → vòng tròn khép.

**B:** 13 âm tiết/3,8 s. Đạt.

## Vòng 9 — rà ngôn ngữ, từ chuyên môn, TTS

- Không còn "bug", "release", "test case", "dev": dùng "lỗi", "bài kiểm tra", "lập trình viên", "phiếu báo lỗi".
- Số trong `ttsNarration` viết thành chữ: "hai trăm nghìn", "một trăm chín mươi chín nghìn", "một trăm chín mươi nghìn", "mười lăm phút", "chín giờ". Chữ trên màn hình giữ "200.000đ".
- Bỏ ngoặc kép kiểu “…” trong `ttsNarration` của chị Mai và anh Tú.
- Chữ trên màn hình rút ngắn: "Bước làm · Mong đợi · Thực tế · Ảnh", "Đọc kỹ · Hỏi sớm · Báo rõ".
- Chị Mai: "Chị hỏi lại người viết yêu cầu rồi" — tránh để trưởng nhóm kiểm thử tự quyết quy tắc kinh doanh.
- Kiểm tra lứa tuổi: không lương, không doạ, không chê ai; anh Tú quên nhập mã là chuyện bình thường và anh tự cười.

## Vòng 10 — chốt

**A (xem như lần đầu):** 0–1 s thấy ngay con số tô vàng + giấy nhớ hỏi; 14 s có câu trả lời; 25–31 s cú ngoặt "đúng chỗ mình hỏi sáng nay"; 31 s hài nhẹ; 34 s nhịp tự nghi; 41 s ấm lại; 45 s chốt ba từ; 50 s câu hỏi mở. Mỗi 5–7 s có thay đổi. Câu chuyện 9/10 — trừ 1 vì anh Tú chỉ xuất hiện qua khung chat (chưa có hình vẽ riêng).

**B:** `node scripts/validate-storyboard.mjs … --strict` đạt. Hai trích dẫn ISTQB (§5.5 phần ảnh chụp/nhật ký và §4.2.2 cuối câu) chỉ đọc được qua bản chữ bị cắt → ghi trong "Vấn đề còn mở" để người duyệt đối chiếu PDF gốc.

**Sửa nhỏ:** cảnh `takeaway` đổi "chuyển sang Đang sửa" thành nhãn "Đang sửa · anh Tú" vì bảng việc ở cảnh `standup` chỉ có ba cột.

---

## Kéo dài lên 75–90 giây (2026-11-19)

Người duyệt thấy dưới 1 phút chưa kể hết; giới hạn kênh nâng lên 30–90 s, và quá 60 s cần một cú ngoặt thứ hai ở khoảng giữa. Người duyệt cũng chỉ ra hai đoạn yếu: 3,6–8,8 s (cảnh họp) và 14–25 s (trả lời + soạn lần thử). Giữ nguyên mở đầu, mạch chính (câu hỏi 9:00 → lỗi 15:00 đúng chỗ đã hỏi → "anh quên nhập mã") và các câu đã qua soát độc lập (`hook`, `answer`, `found`, `pushback`, `repro`, `question` không đổi lời).

| Vòng | Mở đầu /12 | Câu chuyện /10 | Lý do một dòng |
|---|---|---|---|
| K1 | 11 | 8 | 11 → 15 cảnh, 82,2 s; thêm câu đố trục số, đoạn ngày thường, nhịp tự nghi riêng, cảnh thử lại sau khi sửa |
| K2 | 11 | 9 | Cú ngoặt giữa video rõ hơn (tin nhắn của mình hiện trước lời anh Tú, dấu "?" ai đúng); nối đoạn ngày thường sang lỗi bằng thông báo bản thử |
| K3 | 11 | 9 | Rà nhịp đọc có tính dấu phẩy, sửa cách đọc số, sửa "loạt bốn tập" thành năm tập, kiểm tra chặt đạt |

### Vòng K1 — bản kéo dài đầu

**Thay đổi:**
- `standup` (3,6–9,6 s): "Quay lại 9 giờ sáng. Họp nhanh 15 phút, mình nhận một việc nghe rất dễ: miễn phí giao hàng." — "nghe rất dễ" cài sẵn một kỳ vọng để lật; nhãn "Dễ?" bật cạnh thẻ.
- `ask`: thay "mình vướng ngay chỗ này" (trừu tượng) bằng ví dụ cụ thể "đơn 210 nghìn, dùng mã 20 nghìn… có được miễn phí không?". Người xem 15 tuổi hiểu ngay vì sao câu hỏi quan trọng, và con số 190 ở cảnh `found` trở thành lời đáp đã được cài trước.
- Tách `checks` thành hai cảnh: `guess` (mới, "Mốc 200 nghìn… nên thử đơn bao nhiêu tiền?", trục số với 5 thẻ số để người xem tự đoán) và `checks` ("Sát mốc, vì lỗi hay nấp ở đó: 199 nghìn, đúng 200 nghìn… và một đơn dùng mã."). Đoạn 14–25 s cũ từ "liệt kê" thành "đố — giải".
- `routine` (mới, 11:00–12:00): thử lại một lỗi hôm qua đã sửa, rồi cả nhóm đặt cơm trưa bằng chính ứng dụng đang thử — chất "một ngày bình thường" mà tiêu đề hứa, có chút hài.
- `doubt` (mới): tách "Hay mình nhầm?" khỏi `report` thành một cảnh riêng có chỗ thở — làm lại từng bước, vẫn lỗi, "Không phải mình nhầm." `report` bỏ câu này, còn "Không cãi, mình gửi anh phiếu báo lỗi thật rõ…".
- `fix` (mới, 17:00): bản sửa tới, chạy lại đúng ba lần thử sáng nay, dòng 190 nghìn giờ đã tính phí: "Đạt!". Khép vòng tờ giấy nhớ "?" bằng dấu tick.
- `takeaway`: thêm "Một ngày bình thường thôi:" để nối với tiêu đề; thẻ trên bảng sang cột "Xong" thay cho nhãn "Đang sửa".

**A — người xem 15 tuổi:** Có lý do xem tiếp ở mỗi đoạn: 0 s câu hỏi, 9,6 s ví dụ 190 nghìn, 22 s câu đố, 39 s lỗi, 45 s "anh thử rồi, vẫn đúng mà" (câu hỏi mới: ai đúng?), 48 s tự nghi, 60 s cú lật, 64 s thử lại đạt. Điểm yếu: `routine` 32–39 s không có căng thẳng; cú ngoặt anh Tú tới hơi đột ngột vì không thấy mình đã nhắn gì cho anh. Cú ngoặt rơi ở 45 s, mép trên của khoảng 35–45 s.

**B — tiếng Việt + kiểm chứng:**
- "Thử lại một lỗi đã sửa" và "chạy lại ba lần thử sau bản sửa" là kiểm thử xác nhận → thêm fact-008 (ISTQB §2.2.3, đã mở nguồn ngày 2026-11-19, trích nguyên văn "Confirmation testing confirms that an original defect has been successfully fixed." và "executing all tests that previously have failed due to the defect"). `verified`.
- "Lỗi hay nấp ở sát mốc" vẫn dựa fact-006 ("developers are more likely to make errors with these boundary values"); "hay" không mạnh hơn "more likely".
- Cơm trưa bằng chính ứng dụng, bản sửa trong ngày, việc tự làm lại các bước, mốc 11:00/12:00/17:00 → thêm vào fact-007 (`simulation`); bỏ mốc 9:20 không còn dùng. Ghi chú: video không nói mọi nhóm tự dùng ứng dụng của mình hay lỗi nào cũng sửa trong ngày.
- Không nhắc kiểm thử hồi quy, để không lặp cảnh `confirm` của tập `tester-loi-he-thong-that`.
- `guess`: "vậy nên thử…" đọc dễ hiểu thành "vì vậy nên…" → đổi "thì nên thử…".

### Vòng K2

**Sửa:**
- `pushback` (hình): tin nhắn của mình "Anh ơi, đơn còn 190.000đ sau mã vẫn được miễn phí giao hàng ạ" hiện phía trên lời anh Tú, và một dấu "?" lớn mờ giữa hai người → cú ngoặt giữa video có câu hỏi rõ: ai đúng?
- `routine` (hình + âm): cuối cảnh, thông báo "Bản thử mới: Miễn phí giao hàng" trượt xuống, tiếng "ting" — nối sang 15:00, để đoạn ngày thường kết bằng một lời hứa.
- `standup`: "9 giờ sáng" → "lúc 9 giờ" (giữ cách nói của bản cũ).

**A:** Đoạn 32–39 s giờ có điểm kéo ở cuối; `doubt` cho người xem cùng hồi hộp trước khi biết ai đúng. Câu chuyện 9/10 (vẫn trừ 1 vì anh Tú chỉ qua khung chat).

**B:** Cảnh `fix` dùng giọng người kể; tin nhắn anh Tú "Anh sửa xong rồi, em thử lại nhé!" chỉ là chữ, không cần thêm giọng Quốc Tuấn. Mọi cảnh có `factIds`, `sfx` chỉ dùng mã có trong `assets/audio/sfx/`, `assets` chỉ dùng tệp có trong `assets/2d/`.

### Vòng K3

**B — nhịp đọc:** tính lại theo 4,4 âm tiết/giây + 0,3 s mỗi "…", ".", "?", ":" + 0,1 s đầu câu. `standup` (21 âm tiết, hai dấu phẩy) và `ask` (27 âm tiết, hai dấu phẩy) chỉ dư 0,03–0,16 s → nới `standup` 5,8 → 6,0 s, `ask` 7,6 → 7,8 s; lấy lại từ `report` (6,4 → 6,2, còn dư ~1,2 s) và `checks` (6,8 → 6,6, còn dư ~0,6 s). `found` giữ 5,8 s như bản đã duyệt (dư 0,03 s) — ghi trong script.md mục 5 để nghe kỹ khi có tiếng thật.

**B — TTS:** thêm cách đọc 210 → "hai trăm mười", 20 → "hai mươi", 11 giờ → "mười một giờ", 5 giờ chiều → "năm giờ chiều"; script.md ghi 199 là "một trăm chín chín" cho khớp `ttsNarration` (trước đó ghi "chín mươi chín").

**Khác:** `format` sửa "loạt bốn tập" → "loạt năm tập" (đã có năm tập kiểm thử). Kiểm tra chặt `validate-storyboard.mjs --strict` đạt: 82,2 s, 15 cảnh, các cảnh nối liền.

**A — xem lại từ đầu:** mỗi 3,6–7,8 s có một thay đổi (cảnh mới hoặc mốc giờ mới); một ý mỗi cảnh. Mở đầu giữ 11/12, câu chuyện 9/10.
