# Nhật ký sản xuất — POV: Kiểm thử phần mềm — đã đánh dấu "đạt", vậy mà khách vẫn gặp lỗi trên hệ thống thật

## Công sức và chi phí
| Ngày | Công đoạn | Giờ | Số lần render | Ký tự TTS | Chi phí công cụ (USD) | Ghi chú |
|---|---|---|---|---|---|---|
| 20/11/2026 | audio | — | 0 | ~1200 | 0 | VieNeu-TTS 3.8.3 trên máy, giọng mẫu Hải Đăng (người kể) + Trúc Ly (chị Mai). Cảnh alarm, clue, same-bug, takeaway đọc lại 3 lần và chọn bản Whisper nghe đúng chữ (bản đầu nghe như "cầm trưa", "ngũ ghi chú", "hồng", "Tiếm"). |
| 20/11/2026 | animation + render (qua đêm, tự động) | ~4 | 10 | — | 0 | HyperFrames 0.8.185, 9 bản draft + 1 bản delivery, mỗi bản render 1 phút 2 – 1 phút 41 giây. 4 lần render-qa độc lập (bản 3, 5, 7, 9). |

## Các phiên bản render (dựng tự động qua đêm, tự xem và sửa)
| Bản | File | Thời lượng | Thời gian render | Điểm (Kịch bản / Hình ảnh / Âm thanh / Nhịp) | Thay đổi |
|---|---|---|---|---|---|
| 1 | renders/tester-loi-he-thong-that-20261120-1.mp4 | 75,3 s | 1 phút 9 s (draft) | 8 / 7 / 7 / 7,5 | Bản dựng đầu từ tools/gen.mjs: 15 khung, thế giới văn phòng + điện thoại thử có bàn phím ảo và khay biểu tượng, tay cầm/bấm vẽ lại, biểu tượng vẽ SVG, nền room tone, 86 tiếng SFX CC0. |
| 2 | …-2.mp4 | 75,3 s | 1 phút 41 s | 8 / 7,5 / 7 / 7,5 | Hết đầu ngón tay lấp ló; màn hình khi xoay sang chị Mai giữ nội dung; new-tests mở bằng "Dữ liệu thử cũ"; takeaway có lỗi nằm sẵn trên lưới. |
| 3 | …-3.mp4 | 75,3 s | 1 phút 11 s | 8 / 7,5 / 7 / 6,5 | Ngón cái không che khay biểu tượng; vẽ lại "hai tay chắp"; sợi lưới mới + nhãn; điện thoại "Khách thật" nảy. Render-qa độc lập: 9 mục nên sửa (khoảng nghỉ 13 s, bước ngoặt yếu, takeaway khó hiểu, cảnh cuối tĩnh…). |
| 4 | …-4.mp4 | 71,3 s | 1 phút 8 s | 8,5 / 8 / 7,5 / 8 | Sửa cả 9 mục: khoảng nghỉ ngắn, bước ngoặt có thẻ lỗi ngay dưới ô địa chỉ + đẩy cận, lỗi mắc trong lưới, câu hỏi cuối to, nhãn hiện sớm, tay chị Mai gập khuỷu, ảnh đại diện "mình" bằng hình người. |
| 5 | …-5.mp4 | 71,3 s | 1 phút 2 s | 8,5 / 8 / 7,5 / 8 | Thẻ "Anh Tú đang sửa…" sang lề trái; thẻ nhóm rộng hơn. Render-qa độc lập: 5 mục đáng sửa. |
| 6 | …-6.mp4 | 71,3 s | 1 phút 21 s | 8,5 / 8,5 / 7,5 / 8 | Bước ngoặt gọn một nhân vật chính; stopgap đẩy cận vào công tắc; tay gõ phím thấy rõ; tick trong danh sách 24 bài; tim đập nhỏ lại. |
| 7 | …-7.mp4 | 72,2 s | 1 phút 3 s | 8,5 / 8,5 / 7,5 / 8 | repro: nhãn "Thử 3 lần · lỗi cả 3" chỉ hiện sau lần thứ 3 (trước đó mâu thuẫn số), giữ thêm nhịp. Render-qa độc lập: 4 mục đáng sửa. |
| 8 | …-8.mp4 | 72,2 s | 1 phút 5 s | 9 / 8,5 / 7,5 / 8,5 | Bỏ tin nhắn che điện thoại ở confirm; cảnh "Đặt món thành công" lâu hơn, ghi rõ hai ô; stopgap không cắt chữ; câu hỏi cuối không tự gõ đáp án; phụ đề không tràn cảnh; chị Mai ra nhanh, bỏ cốc. |
| 9 | …-9.mp4 | 72,2 s | 1 phút 11 s | 9 / 8,5 / 7,5 / 8,5 | Sửa lỗi chữ "gõ" hiện sẵn ký tự đầu (GSAP không trả về chuỗi rỗng khi tua). Render-qa độc lập: không có mục đáng kể. |
| 10 (cuối) | renders/tester-loi-he-thong-that-20261120-10.mp4 | 72,5 s | 1 phút 26 s (delivery) | 9 / 8,5 / 7,5 / 8,5 | Ba chi tiết nhỏ (con trỏ, thẻ chặn tạm 1,5 s, giữ tin anh Quân). Tự xem không còn vấn đề đáng kể → dừng. |

## Xuất bản
| Nền tảng | URL | Ngày đăng | File render |
|---|---|---|---|

## Số liệu
| Ngày | Nền tảng | Lượt xem | Thời gian xem TB | Tỷ lệ xem hết | Thích | Bình luận | Chia sẻ |
|---|---|---|---|---|---|---|---|

## Câu hỏi và hiểu nhầm của người xem

## Quyết định khi dựng (không có người duyệt để hỏi)
- Dựng tự động theo `/lam-video` Bước 5 (`storyboard: no`), dùng `assets/style.json` như hiện có; giọng Hải Đăng cho người kể, Trúc Ly cho chị Mai (cảnh mai). Anh Quân và anh Tú chỉ xuất hiện qua ảnh đại diện + tin nhắn chữ, không có giọng.
- Khung, phụ đề và `index.html` sinh từ một tệp `videos/it/tester-loi-he-thong-that/tools/gen.mjs` (cùng cách làm với các tập kiểm thử khác); không dùng mục registry để màn hình danh sách kiểm tra, ứng dụng đặt món, phiếu báo lỗi, bảng theo dõi cùng một kiểu.
- Độ dài khung = độ dài giọng thật + khoảng nghỉ ngắn 0,15–0,5 s (`tools/config.json`), chỉ giữ nhịp lặng cố ý (sau "Mình đã sót chỗ nào?", sau "Lần nào cũng vậy", lúc nín thở chờ bản sửa, cuối video) → 72,5 s thay vì 84,6 s ước tính. Thời gian cảnh trong storyboard.json đồng bộ bằng `tools/sync-timings.mjs` (chỉ start/duration/durationSeconds, không đổi chữ).
- Không đổi chữ nào trong lời đọc/storyboard. Cảnh alarm, clue, same-bug, takeaway: chọn bản đọc lại (lần 2/3) có Whisper nghe đúng chữ; bản đầu giữ ở `voice-raw/take1/`.
- Tin nhắn chữ của anh Quân/anh Tú (không có giọng) là chi tiết hư cấu nằm trong fact-008; không thêm thông tin nghề nghiệp mới.
- Mỗi bản từ 3 trở đi được một agent render-qa độc lập xem (bản 3, 5, 7, 9) bên cạnh tự xem; báo cáo trong `qa/<bản>/qa-report.md`.
- Biểu tượng cảm xúc (quả ớt, hai trái tim, hai tay chắp, mặt cười, ngôi sao, ngón cái) vẽ bằng SVG trong gen.mjs vì phông không có emoji. Dữ liệu khách hiện "Khách ***".
- Hai bàn tay cầm/bấm điện thoại được vẽ lại cho tập này (tay trái đỡ góc dưới, ngón cái dọc viền; tay phải ngón trỏ duỗi, luôn vào/ra hẳn ngoài khung) — không còn "ngón tay trôi nổi". Bàn phím ảo có nút biểu tượng để thấy rõ thao tác "chọn quả ớt".
- Nền: room tone tự tạo của kênh (`assets/audio/music/room-tone-pad--inhouse-20261120.wav`, đã có dòng trong LICENSES.md), bản cho video do `tools/make-bed.mjs` tạo: −35 LUFS (~20 dB dưới giọng), hạ ở các nhịp lặng (sau câu hỏi "Mình đã sót chỗ nào?", sau "Khách đã gõ gì…", sau "nhưng lỗi vẫn còn", lúc nín thở chờ bản sửa), tắt dần cuối.
- SFX: chỉ dùng tệp CC0 trong `assets/audio/sfx/` có dòng trong LICENSES.md; bản trong video đã chuẩn hoá đỉnh −3 dBFS (`assets/sfx-norm/`). Danh sách trong `content/it/tester-loi-he-thong-that/audio-manifest.json` (sinh bằng `tools/manifest.mjs`).
- Quy trình khi sửa: `node tools/gen.mjs && node tools/make-bed.mjs && node tools/manifest.mjs`, rồi lint/check, snapshot, render, `bash tools/review.sh <n>`.

## Bài học rút ra
- Lời đọc VieNeu nhanh (~5 âm tiết/giây): thao tác trên màn hình phải bắt đầu trong lúc câu hỏi còn đang đọc, để kết quả (thẻ đỏ) rơi đúng chữ khoá ("cũng lỗi").
- GSAP `tl.set(el, { textContent: "" })` không trả về chuỗi rỗng khi tua lại → chữ gõ dở hiện sẵn từ đầu cảnh. Dùng U+200B cho giá trị rỗng.
- Báo cáo render-qa độc lập sau mỗi 2 bản tìm ra những lỗi tự xem bỏ qua (khoảng nghỉ cộng dồn 13 s, nhãn số mâu thuẫn trạng thái, đáp án tự gõ ở câu hỏi cuối).
