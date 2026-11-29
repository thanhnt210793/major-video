# Nhật ký 10 vòng viết – duyệt – sửa · it/tester-loi-he-thong-that

Mỗi vòng có hai người duyệt: **(A) biên tập câu chuyện** (một bạn 15 tuổi có xem hết không? mở đầu, căng thẳng, nút thắt, cảm xúc, phần trả lời, câu hỏi kết) và **(B) duyệt tiếng Việt + kiểm chứng** (số âm tiết từng cảnh ở ~4,5 âm tiết/giây, dấu, từ chuyên môn, cách đọc cho giọng máy, thông tin chưa có nguồn, an toàn và phù hợp lứa tuổi). Điểm mở đầu chấm theo thang /12 của `hook-patterns.md`; điểm câu chuyện /10.

| Vòng | Mở đầu /12 | Câu chuyện /10 | Lý do một dòng |
|---|---|---|---|
| 1 | 7 | 5 | Đúng chủ đề nhưng mở bằng bối cảnh, lỗi "tên khách có dấu" trùng tập trước, 67 s |
| 2 | 9 | 6 | Đổi lỗi sang biểu tượng cảm xúc (gần học sinh), nhưng mở đầu lộ luôn nút thắt |
| 3 | 11 | 7 | Mở bằng câu hỏi tò mò, vòng mở tốt; còn lời chị Mai ngầm đổ lỗi, quá dài |
| 4 | 8 | 7 | Thử "cho xem kết quả trước": khó hiểu ở giây đầu → bỏ |
| 5 | 11 | 8 | Mở bằng tick "Đạt" cạnh thẻ đỏ: đúng góc người kiểm thử; gộp cảnh, còn 11 cảnh |
| 6 | 11 | 8 | Kiểm chứng: hạ các câu nói quá, thêm việc chặn ảnh hưởng trước |
| 7 | 11 | 8,5 | Tiếng Việt và giọng máy: bỏ ngoặc kép trong lời đọc, biểu tượng vẽ bằng SVG |
| 8 | 11 | 9 | Phần kết: câu "khách thật sẽ gõ gì?" nối thẳng vào câu hỏi cuối |
| 9 | 11 | 9 | Không đổ lỗi, quyền riêng tư của khách, khác hẳn tập của lập trình viên |
| 10 | 11 | 9 | Đánh bóng nhịp, chạy kiểm tra chặt: đạt |

---

## Vòng 1 — bản nháp đầu

**Bản nháp:** 13 cảnh, 67 s. Mở đầu: "Thứ Tư, mình đang uống trà thì chị Mai nhắn: hệ thống thật có lỗi." Lỗi: khách có tên dài, có dấu thì không đặt được đơn. Mạch: nhận tin → hoảng → tìm lỗi → báo → sửa → rút kinh nghiệm → câu hỏi "Bạn có muốn làm kiểm thử không?".

**(A) Biên tập câu chuyện**
- Mở đầu bằng bối cảnh (trà, tin nhắn), lỗi hiện sau 2,5 s → Dừng lướt 0. Điểm: 0/2/1/1/1/2 = 7/12.
- Lỗi "tên dài có dấu" đã xuất hiện trong it/tester-manual-hay-auto (cảnh explore) → người xem loạt này thấy lặp.
- Không có lúc "bế tắc": tìm ra lỗi quá dễ, không có nút thắt.
- Câu hỏi kết là có/không, khó bình luận.

**(B) Tiếng Việt + kiểm chứng**
- 67 s, quá giới hạn 60 s; 4 cảnh vượt số âm tiết (cảnh báo lỗi 31 âm tiết trong 5 s).
- Dùng "bug", "production", "test case" trong lời đọc.
- Câu "lỗi lọt lên hệ thống thật là chuyện bình thường" — không có nguồn.

**Sửa:** đổi lỗi thành **ghi chú có biểu tượng cảm xúc** (học sinh dùng hằng ngày, không trùng tập nào); bỏ câu "chuyện bình thường"; thay hết từ tiếng Anh; câu hỏi kết thành "bạn sẽ gõ gì vào ô ghi chú?" (dễ trả lời, vui).

## Vòng 2

**Bản nháp:** 12 cảnh, 62 s. Mở đầu `relatable`/`oddly-specific`: "Một quả ớt… làm hỏng ba mươi tám đơn trưa nay."

**(A)** Mở đầu lạ và cụ thể (11 âm tiết), nhưng lộ luôn nút thắt → cảnh tìm ra biểu tượng cảm xúc mất bất ngờ; không còn cảm giác "mình đã kiểm tra rồi mà". Điểm: 2/2/1/2/2/0 = 9/12 (khung 0 là ô ghi chú, lời đọc nói 38 đơn — hai lớp chưa khớp). Câu chuyện còn thiếu một lúc cảm xúc rõ.

**(B)** Vẫn 62 s. Lời chị Mai "Chưa phải lúc tìm ai sai em ạ" ngầm hứa sẽ tìm người sai sau → trái tinh thần không đổ lỗi. Có cảnh giải thích "bộ mã chữ không lưu được biểu tượng" — quá kỹ thuật cho 12–18 tuổi và cần nguồn.

**Sửa:** bỏ giải thích kỹ thuật khỏi lời đọc (chỉ để trong research làm bối cảnh); thêm cảnh `cant-repro` (thử y như mọi lần vẫn được) để tạo bế tắc trước khi vỡ lẽ; giữ mở đầu này làm dự phòng số 3.

## Vòng 3

**Bản nháp:** mở đầu `curiosity-question`: "Mình thử thì đặt được… sao khách thử lại lỗi?" 12 cảnh, 61 s.

**(A)** Vòng mở rất tốt, cảnh `clue` trả lời đúng. Điểm: 2/1/2/2/2/2 = 11/12. Nhưng thiếu nỗi day dứt riêng của người kiểm thử, và gần giống cảnh "trên máy mình vẫn chạy" của tập lập trình viên. Câu chuyện: căng → bế tắc → vỡ lẽ đã có; đoạn sau dài và đều.

**(B)** Lời chị Mai đổi thành "Không ai trách em đâu…" — ổn. Cảnh rút kinh nghiệm và cảnh thêm dữ liệu thử tách đôi, mỗi cảnh hơi mỏng. Cảnh báo lỗi 26 âm tiết trong 5,2 s → vượt.

**Sửa:** gộp `retro` + `new-check` thành một cảnh có quan hệ nhân quả ("vì sao bỏ sót?" → "dữ liệu thử thiếu biểu tượng" → thêm vào); rút gọn cảnh báo lỗi.

## Vòng 4 — thử cấu trúc khác

**Bản nháp:** `result-first`: mở bằng danh sách dữ liệu thử có thêm quả ớt — "Dữ liệu thử của mình vừa có thêm… một quả ớt." rồi "Quay lại lúc 11:30…".

**(A)** Ở giây đầu người xem chưa biết "dữ liệu thử" là gì → khó hiểu, Gần gũi 1, Vòng mở 1. Điểm: 2/2/1/1/1/1 = 8/12. Câu nối "Quay lại…" tốn 2 s.

**(B)** "Dữ liệu thử" là từ chuyên môn, đặt ngay mở đầu là sai chỗ.

**Sửa:** bỏ cấu trúc này, quay về kể theo thứ tự thời gian.

## Vòng 5

**Bản nháp:** mở đầu `in-medias-res`: khung 0 có dòng "Ô ghi chú cho quán · Đạt" tick xanh và thẻ đỏ "Đặt món thất bại"; lời "Mình đã đánh dấu đạt… vậy mà khách không đặt được món." Gộp cảnh "tim chùng xuống" vào cảnh `alarm` (câu "Mình đã sót chỗ nào?"). 11 cảnh, 55,8 s.

**(A)** Mâu thuẫn tick xanh – thẻ đỏ nhìn là hiểu, đúng góc người kiểm thử, khác tập lập trình viên. Điểm 2/2/2/2/1/2 = 11/12 (Nhanh 1 vì 14 âm tiết). Cung cảm xúc rõ: day dứt (`alarm`) → được trấn an (`mai`) → bế tắc (`cant-repro`) → vỡ lẽ (`clue`) → tập trung (`repro`, `report`) → nhẹ nhõm (`confirm`) → trưởng thành (`retro`, `takeaway`).

**(B)** Tất cả cảnh nằm dưới ~4,5 âm tiết/giây (cao nhất `takeaway` 25 âm tiết/6,2 s; `retro` 23/6 s). Hook 14 âm tiết, trình kiểm tra cho phép ~16 trong 3,6 s.

**Sửa:** chọn mở đầu này; hai mở đầu trước làm dự phòng.

## Vòng 6 — kiểm chứng kỹ

**(A)** Người xem có thể hỏi: trong lúc tìm lỗi, khách vẫn lỗi suốt à?

**(B)** Câu "Đọc xong, anh hiểu ngay lỗi ở đâu" nói quá: ISTQB chỉ nói phiếu báo lỗi giúp **làm lỗi hiện lại** và đủ thông tin để xử lý. Câu "bài kiểm tra tự động bắt được mọi lỗi cũ" — nguồn (Ham Vocke) chỉ nói viết bài kiểm tra cho lỗi đã thấy giúp lỗi đó không quay lại. Nguyên tắc "không chứng minh được là hết lỗi" cần trích đúng câu ISTQB.

**Sửa:** đổi thành "Anh làm theo, thấy lỗi ngay" (đúng với "enable reproduction"); thêm trong hình (không đọc) tin của anh Quân "Tạm chặn biểu tượng ở ô ghi chú để khách đặt được trước" + biểu đồ lỗi về 0, dựa trên Google SRE "first stop the impact"; ghi rõ trong fact-006 rằng nguồn không nói về cách tạm này. Mở lại ISTQB (§1.3, §2.2.3, §5.5), Vocke, Google SRE (2 trang), MySQL utf8mb3 trong phiên này và chép câu trích nguyên văn.

## Vòng 7 — tiếng Việt và giọng máy

**(B)**
- Ngoặc kép quanh "đạt", "vì sao…", "ai" trong lời đọc làm giọng máy ngắt lạ → bỏ trong `ttsNarration`.
- Phông Be Vietnam Pro không có biểu tượng cảm xúc; chữ trên màn hình có emoji có thể vỡ khi dựng → bỏ emoji khỏi `onScreenText`, vẽ quả ớt/trái tim/hai tay chắp bằng SVG trong phần hình.
- "ghi chu 1" để không dấu có chủ ý (dữ liệu thử gõ vội), chỉ hiện trên hình, không đọc.
- "shop" trong ghi chú của khách chỉ hiện trên hình — đúng cách học sinh nhắn, không vào lời đọc.
- Mã hiệu ứng `reveal-sting`, `phone-tap` không có trong thư viện → đổi sang `dramatic-sting`, `tap`.

**(A)** Cảnh `clue` cần một nhịp ngừng trước "một biểu tượng cảm xúc" → giữ dấu "…".

## Vòng 8 — phần kết

**(A)** Câu bài học "Kiểm thử cho thấy có lỗi, nhưng không chứng minh được là hết lỗi" đúng nhưng hơi khô. Thêm vế "Nên mình luôn tự hỏi: khách thật sẽ gõ gì?" — biến bài học thành thói quen, và nối thẳng vào câu hỏi kết "Còn bạn, nếu kiểm tra ô ghi chú, bạn sẽ gõ gì vào đó?" (dễ bình luận, ai cũng có câu trả lời vui). Hình ảnh tấm lưới có một quả ớt lọt qua rồi được đan thêm sợi mới — cho thấy bài học mà không cần số liệu.

**(B)** `takeaway` 25 âm tiết trong 6,2 s (~4,0/giây) — vừa. Câu hỏi kết 14 âm tiết trong 3,6 s — vừa.

## Vòng 9 — không đổ lỗi, an toàn, không trùng tập khác

**(A + B)**
- Danh sách đơn lỗi có tên và số điện thoại khách → thêm "đã ẩn" để không ngụ ý người kiểm thử được xem thoải mái dữ liệu cá nhân.
- Chị Mai không nhíu mày, đặt tay lên lưng ghế (an ủi), nói "Không ai trách em đâu".
- Dòng "Ai bỏ sót?" bị gạch, thay bằng "Vì sao bài kiểm tra bỏ sót?" — khác tập lập trình viên (ở đó là "Ai viết dòng này?" và người kể tự nhận lỗi). Tập này không có cảnh nhận lỗi, không có quay về bản cũ, không họp với sếp.
- Không trùng các tập khác của loạt: không có họp đầu ngày, không có yêu cầu mơ hồ (ngày bình thường), không có tối trước phát hành, không có phản hồi về cách dùng (sau phát hành).
- Không có lương, không doạ, không chữ giật gân.

## Vòng 10 — đánh bóng và kiểm tra cuối

- Đọc lại từng cảnh với nhịp 4,5 âm tiết/giây; không cảnh nào vượt. Cảnh dài nhất 6,2 s, ngắn nhất 3,6 s; hình thay đổi ít nhất mỗi 5–6 s.
- `node scripts/validate-storyboard.mjs content/it/tester-loi-he-thong-that/storyboard.json --strict` → OK.
- Điểm cuối: mở đầu 11/12, câu chuyện 9/10 (trừ 1: đoạn `report` → `confirm` vẫn là chuỗi "làm việc đúng quy trình", ít kịch tính hơn nửa đầu; nhạc và nhịp dựng cần giữ năng lượng).

---

# Kéo dài lên 75–90 giây (19/11/2026)

**Lý do:** người duyệt thấy dưới 1 phút câu chuyện chưa nói hết; giới hạn kênh nâng lên 30–90 s (quá 60 s thì cần một bước ngoặt giữa video). Góp ý cũ còn treo: đoạn `report` → `confirm` (~29–40 s) là chuỗi "làm đúng quy trình", ít kịch tính.

**Giữ nguyên:** mở đầu (`hook`), mạch chính và các câu đã qua soát nguồn và soát câu chữ: `alarm`, `cant-repro`, `clue`, `repro`, `report`, câu "Cả nhóm không hỏi ai sót, mà hỏi: vì sao bài kiểm tra sót?", `takeaway`, `question`. `hook.payoffSceneId` vẫn là `clue`.

**Cách tính thời lượng (mới, chặt hơn):** 4,4 âm tiết/giây + ~0,3 s cho mỗi "…", ".", ",", "?" giữa câu + 0,1 s đầu cảnh. Theo cách này, bản cũ có ba cảnh vượt (`cant-repro` 5,55/5,0 s; `report` 6,07/5,8 s; `retro` 6,83/6,4 s) — đã nới thời lượng các cảnh này.

| Vòng | Thời lượng | Cảnh | Câu chuyện /10 | Lý do một dòng |
|---|---|---|---|---|
| 1 | 86,4 s | 15 | 9 | Thêm cách tạm có giọng anh Quân, bước ngoặt ô địa chỉ, vòng xoay nín thở, rút kinh nghiệm cụ thể; đuôi hơi dài |
| 2 | 85,2 s | 15 | 9,5 | Rút lời `new-tests`, sửa câu bước ngoặt cho tự nhiên, kiểm chứng hai nguồn mới |
| 3 | 85,2 s | 15 | 9,5 | Soát giọng, khớp `sound`/`sfx`, cập nhật mô tả loạt và mục tiêu, chạy kiểm tra chặt: đạt |

## Vòng 1 — bản kéo dài đầu tiên (86,4 s, 15 cảnh)

**Thay đổi so với bản 56,2 s:**
- `alarm` 6,0 → 6,8 s: thêm ~0,6 s lặng sau "Mình đã sót chỗ nào?" (tick xanh to dần, hai tay bất động) — cho nỗi day dứt có chỗ thở.
- `mai` 4,4 → 6,0 s: thêm câu "Bài kiểm tra là của cả nhóm." giữa hai câu cũ; hình: đầu danh sách kiểm tra có ảnh chị Mai cạnh ảnh mình. Sửa luôn lỗi cũ trong `sound` (nhắc chữ "nhanh nhé" không có trong lời).
- `report`: bỏ tin của anh Quân khỏi hình (chuyển thành cảnh riêng).
- **Mới `stopgap`** (giọng Thái Sơn): "Trong lúc Tú sửa, anh tạm chặn biểu tượng ở ô ghi chú, để khách đặt được trước đã." Hình: công tắc gạt tắt, bộ đếm dừng ở 38, đơn mới tick xanh, nhãn "Cách tạm · chưa phải bản sửa".
- **Mới `same-bug`** — bước ngoặt giữa video (44,2 s): trong lúc chờ bản sửa, mình thử đúng quả ớt ở ô địa chỉ → cũng thất bại, chưa khách nào gặp; anh Quân chặn luôn ô địa chỉ.
- `confirm` tách đôi: **`confirm`** chỉ còn gõ lại và vòng xoay chờ, dừng lời trước để còn ~1,3 s nín thở, cảnh kết thúc trước khi có kết quả; **mới `regression`** mở bằng "Thành công!" rồi chạy lại 24/24 bài cũ, anh Quân bỏ chặn tạm.
- `retro` tách đôi: **`retro`** giữ câu "không hỏi ai sót…" và chỉ ra nguyên nhân trên màn hình; **mới `new-tests`**: danh sách dữ liệu thử mới và bảng bài kiểm tra tự động.

**(A) Biên tập câu chuyện (bạn 15 tuổi)**
- Đoạn 29–40 s cũ giờ có ba nhịp khác nhau: báo lỗi (gõ nhanh) → giọng anh Quân + công tắc (thở ra được một chút) → "Khoan đã…" (căng lại). Không còn cảm giác đọc quy trình.
- Bước ngoặt "ô địa chỉ" dễ hiểu và tự nhiên: cùng một quả ớt, chỗ khác. Cho thấy người kiểm thử không dừng ở lỗi khách báo. Được trả lời ngay trong cảnh nên không bỏ lửng.
- `confirm` kết thúc trên vòng xoay là một móc nhỏ, `regression` mở bằng "Thành công!" — giữ người xem qua mốc 1 phút.
- Vấn đề: sau 58 s là ~28 s đuôi nhẹ nhàng (`regression`, `retro`, `new-tests`, `takeaway`, `question`). `new-tests` 23 âm tiết, 7,2 s — dài nhất video, lại rơi vào đoạn người xem dễ rời.

**(B) Tiếng Việt + kiểm chứng**
- "Khoan đã… quả ớt làm hỏng ô ghi chú, thì ô địa chỉ có sao không?" — "thì … có sao không" nghe như dịch; nói tự nhiên là "vậy còn ô địa chỉ thì sao?". "Mình thử… cũng thất bại!" thiếu chủ ngữ cho "thất bại" → "cũng đặt món thất bại!".
- Câu của anh Quân nay được đọc thành lời → mở lại Google SRE Incident Response trong phiên, chép câu "first stop the impact … and then find the root cause" và "Once the issue is mitigated, it’s just as important to understand the root cause…"; ghi rõ trong fact-006 rằng cách chặn là hư cấu, có nhãn "chưa phải bản sửa" và được bỏ sau bản sửa.
- Hành động ở `same-bug` (đoán chỗ tương tự có lỗi) cần nguồn → mở ISTQB CTFL v4.0.1 §4.4.1 Error Guessing, thêm **fact-009** (verified, high), trích nguyên văn.
- `new-tests` nói danh sách dữ liệu thử có thêm mục từ lỗi vừa gặp → ISTQB §4.4.3: "New entries may also need to be added to reflect newly found high severity defects. Therefore, checklists should be regularly updated based on defect analysis." → **fact-010** (verified, high). Phần "máy tự thử" vẫn dựa trên fact-004 (Vocke).
- "Bài kiểm tra là của cả nhóm" là lời nhân vật, cùng tinh thần fact-005 (không đổ lỗi); không phải khẳng định về mọi công ty.
- Mã hiệu ứng: `switch-click` không có trong thư viện → tiếng công tắc dùng `tap`; `clock-tick`, `tension-drone`, `heartbeat` có sẵn.

**Sửa:** sửa câu bước ngoặt (B); rút lời `new-tests` (A).

## Vòng 2 (85,2 s)

**Thay đổi:**
- `same-bug`: "Khoan đã… quả ớt làm hỏng ô ghi chú, vậy còn ô địa chỉ thì sao? Mình thử… cũng đặt món thất bại!" (23 âm tiết, ước 6,5 s / 7,0 s). Thêm vào hình: danh sách đơn lỗi ở `clue` chỉ có lỗi ô ghi chú, nên "chưa khách nào gặp" có cơ sở trong truyện.
- `new-tests`: bỏ "ghi chú thật dài" khỏi lời (vẫn hiện trên hình) → "Danh sách thử có thêm ớt, tim, chắp tay… và máy sẽ tự thử chúng mỗi lần cập nhật." 7,2 → 6,0 s.

**(A)** Đuôi sau 58,4 s còn ~27 s, mỗi cảnh ≤ 6,2 s và đổi hình rõ (tài liệu gạch dòng → danh sách nảy dòng → bảng tự động chuyển xanh → tấm lưới). Chấp nhận được; ghi vào "Vấn đề còn mở" phương án bỏ `regression` khỏi lời nếu số liệu giữ chân tụt ở đây. Câu hỏi cuối vẫn hỏi về ô ghi chú — giữ vì đã duyệt, và bình luận dễ hơn khi chỉ một ô.

**(B)**
- "tim" trong lời đọc ứng với biểu tượng hai trái tim trên hình — giữ như bản đã qua soát (lời đọc ngắn, hình rõ).
- Không thêm số nào vào lời đọc; "Cổng sau" chỉ hiện trên hình.
- Đọc lại fact-009/fact-010 với lời thoại: video không nói tên kỹ thuật, không nói "người kiểm thử luôn làm thế", nên không cần hạ mức.

## Vòng 3 — soát giọng, âm thanh, kiểm tra cuối

- Giọng: người kể Hải Đăng; chị Mai Trúc Ly (`mai`); anh Quân Thái Sơn (`stopgap`), cùng giọng với it/tester-truoc-ngay-phat-hanh; anh Tú chỉ nhắn tin trong tập này (nếu thêm câu nói thì dùng Quốc Tuấn như it/tester-ngay-binh-thuong).
- `sound` và `sfx` khớp từng cảnh: `retro` bỏ `soft-pop` (không còn danh sách nảy dòng), thêm `whoosh` cho mũi tên; `new-tests` nhận `soft-pop`; `confirm` dùng `heartbeat` rất khẽ cho nhịp nín thở; `regression` có `success-chime`, `scroll-ticks`, `relief-sigh`.
- Mô tả `format` nay nói "loạt năm tập" và có anh Quân; `learningObjective` thêm "thử xem chỗ tương tự có lỗi y hệt không".
- Vẫn không trùng các tập khác: không có cảnh nhận lỗi, quay về bản cũ hay họp với sếp (khác it/loi-production-sau-release); cách tạm ở đây là chặn biểu tượng, khác "tạm tắt phần chia tiền" ở it/tester-truoc-ngay-phat-hanh về bối cảnh (sự cố đang xảy ra, không phải quyết định trước phát hành).
- Thời lượng từng cảnh còn dư 0,3–1,4 s theo cách tính mới; mọi cảnh có `factIds`; `start` liền mạch, tổng 85,2 s.
- `node scripts/validate-storyboard.mjs content/it/tester-loi-he-thong-that/storyboard.json --strict` → OK.
- Điểm cuối: mở đầu 11/12 (không đổi), câu chuyện 9,5/10 (trừ 0,5: đuôi sau 58 s vẫn là phần nhẹ nhất video).
