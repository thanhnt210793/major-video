# Nhật ký sản xuất — POV: Kiểm thử phần mềm — Trước ngày phát hành, gõ "ổn" hay nói "khoan đã"?

## Công sức và chi phí
| Ngày | Công đoạn | Giờ | Số lần render | Ký tự TTS | Chi phí công cụ (USD) | Ghi chú |
|---|---|---|---|---|---|---|
| 20/11/2026 | audio | — | 0 | 1200 | 0 | VieNeu-TTS 3.8.3 trên máy, 4 giọng mẫu (Hải Đăng người kể, Quốc Tuấn anh Tú, Thái Sơn anh Quân, Trúc Ly chị Mai), 37 s cho 15 cảnh. Whisper large-v3-turbo lấy mốc thời gian. SFX CC0 từ assets/audio/sfx; không có nhạc. |
| 20/11/2026 | animation + render (qua đêm, tự động) | — | 10 | — | 0 | HyperFrames 0.8.185, 10 bản render (8 draft + 2 đầy đủ: bản 6 và bản 10), mỗi bản ~1 phút 40 – 2 phút 20 giây. Bản 7–10 sửa theo render-qa độc lập của bản 6. |

## Các phiên bản render (dựng tự động qua đêm, tự xem và sửa)
| Bản | File | Thời lượng | Điểm (Kịch bản / Hình ảnh / Âm thanh / Nhịp) | Thay đổi |
|---|---|---|---|---|
| 1 | renders/tester-truoc-ngay-phat-hanh-20261120-1.mp4 | 81,3 s | 8 / 6 / 6 / 6 | Bản dựng đầu: 15 khung từ `tools/gen.mjs` (dựa trên generator của tester-manual-hay-auto): màn hình chat, lưới 118 ô, điện thoại thử, bàn họp với anh Quân/anh Tú vẽ mới, chị Mai, bóng đèn, ly trà sữa. |
| 2 | …-2.mp4 | 82,8 s | 8 / 7,5 / 6,5 / 7 | Điện thoại to hơn (0,72 → 0,86), chữ trong máy ≥ 34 px; bàn họp: nhân vật to hơn, tay POV + tờ ghi chú ở tiền cảnh; chị Mai ló qua vách ngăn ở cảnh do dự; dòng đỏ "Đã trừ 25.000đ" hiện ở chữ "vẫn"; thẻ chữ hiện sớm, ngắt dòng ở " · "; bong bóng "Họp nhanh 5 phút nhé." to; takeaway hiện thẻ 1 ngay; bỏ filter làm tối khung ở cảnh bóng đèn. |
| 3 | …-3.mp4 | 82,4 s | 8 / 8 / 7 / 7,5 | Nhân vật bàn họp thở, chớp mắt, nhíu/nhướng mày; bảng hạ 30 px; tích tắc cảnh chờ to hơn (−36 → −28 LUFS); khoảng lặng sau bug và chị Mai rút còn ~1 s. |
| 4 | …-4.mp4 | 82,4 s | 8 / 8 / 7,5 / 7,5 | "Bíp" báo lỗi khớp dòng đỏ; cảnh send: thẻ báo lỗi hiện trọn dạng bản nháp (viền nét đứt) rồi thành tin đã gửi. |
| 5 | …-5.mp4 | 82,4 s | 8 / 8 / 7,5 / 7,5 | Thẻ mở đầu ngắt dòng cân ("Nhưng mình vừa thấy / một lỗi trừ tiền…"). Tự xem không còn vấn đề đáng kể. storyboard.json cập nhật thời gian cảnh (82,4 s). |
| 6 | …-6.mp4 | 82,4 s | 8 / 8 / 7,5 / 7,5 | Như bản 5, render chất lượng đầy đủ. Render-qa độc lập (qa/…-6/qa-report.md) tìm ra 11 vấn đề đáng kể → làm tiếp bản 7–10. |
| 7 | …-7.mp4 | 75,4 s | 8 / 8,5 / 8 / 8 | Xử lý qa-report: nền room tone in-house −36 LUFS (hạ ở hai khoảng lặng có chủ ý), đuôi cảnh 0,3–0,6 s (75,4 s); bàn họp ba người to hơn, có vai/tay, nhãn tên, anh Tú có thân; "Sửa: 2 ngày" hiện ngay; tay POV không che tờ ghi chú; liếc sang chị Mai bằng máy quay thay cho đầu ló; tay cầm điện thoại có lòng bàn tay; Lan "đã rời · 0đ" + "Lẽ ra: 0đ"; mở đầu: chữ lỗi màu đỏ, phím Enter phát sáng; speak-up: giấy vào ngay, chữ trên dòng kẻ, gạch chân và dấu "Khách thật · tiền thật"; mai/confirm/takeaway lấp phần dưới (hình đại diện cả nhóm, ly trà sữa, nhóm ba người). |
| 8 | …-8.mp4 | 75,4 s | 8 / 8,5 / 8 / 8,5 | send/wait: khung mặt anh Quân + bong bóng "đang soạn…" ở phần dưới, "Đã xem", đồng hồ nảy; tin "Họp nhanh" không bị cắt mép. |
| 9 | …-9.mp4 | 75,4 s | 8 / 8,5 / 8 / 8,5 | Sửa vòng chạm/ly trà sữa hiện sớm ở next-day; chữ xám đậm hơn; thẻ "Ổn ạ ⌫" to hơn. |
| 10 (cuối) | renders/tester-truoc-ngay-phat-hanh-20261120-10.mp4 | 75,4 s | 8 / 8,5 / 8 / 8,5 | Mở đầu: tay POV phóng to cùng bàn phím, đầu ngón tay ngay dưới phím Enter phát sáng; thẻ chữ mở đầu không chạm thanh tiêu đề. Render chất lượng đầy đủ. Chưa chạy /career-qa đầy đủ. |

## Xuất bản
| Nền tảng | URL | Ngày đăng | File render |
|---|---|---|---|

## Số liệu
| Ngày | Nền tảng | Lượt xem | Giữ chân mở đầu | Thời gian xem TB | Tỷ lệ xem hết | Thích | Bình luận | Chia sẻ |
|---|---|---|---|---|---|---|---|---|

## Câu hỏi và hiểu nhầm của người xem

## Quyết định khi dựng (không có người duyệt để hỏi)
- Dựng tự động theo `/lam-video` Bước 5 (`storyboard: no`), dùng `assets/style.json` như hiện có (vẫn `approved: false`); người kể Hải Đăng, các giọng nhân vật theo storyboard (Quốc Tuấn, Thái Sơn, Trúc Ly).
- Generator một tệp `videos/…/tools/gen.mjs`, cùng hệ với tester-manual-hay-auto (văn phòng, chị Mai, điện thoại, tay POV, phụ đề theo vế câu ~50 px, SFX chuẩn hoá đỉnh + âm lượng theo vai trò). Không dùng mục registry.
- Anh Quân và anh Tú chưa có art chung: vẽ trong generator (hàm `person()`, cùng toạ độ/khối với `coworker-mai.svg`): anh Quân tóc ngắn, kính, áo sơ mi xanh; anh Tú tóc dựng, áo hoodie xanh mòng két đậm. Màu da/áo của hai người ngoài palette (chỉ dùng cho nhân vật). Chưa đưa vào `assets/2d/` — để chủ kênh duyệt trước.
- Lời đọc: VieNeu đọc "…" gần như không ngắt; `tools/voice.mjs` chèn khoảng lặng tại các chỗ ngắt sẵn có (cảnh 1, 3, 4, 6, 7, 8, 12, 13, 15; cấu hình ở `tools/config.json` `pauses`), rồi đưa lên −15 LUFS với limiter −1,5 dB. Cảnh wait: giọng vào trễ 0,9 s (theo storyboard). Bản gốc ở `voice-raw/`. Không đổi chữ nào trong lời đọc.
- Thời lượng theo giọng thật: 82,4 s thay vì 86,8 s ước tính; đã cập nhật `start`/`duration` các cảnh và `durationSeconds` trong storyboard.json (validator `--strict` đạt).
- Kho SFX thiếu vài cue: `mouse-click`/`switch-click` → `tap--kenney…click_001`; `phone-tap` → `tap--freesound-332713`; `pencil-scribble` → `pen-strike--freesound-211247`; `message-send` → `whoosh--freesound-585257`; `comedic-sting` → `comedic-spring--freesound-540790`. Tất cả CC0, có trong LICENSES.md, ghi ở audio-manifest.json.
- Từ bản 7: nền room tone in-house `assets/audio/music/room-tone-pad--inhouse-20261120.wav` (không giai điệu), −36 LUFS ≈ 21 dB dưới giọng, hạ 75 % ở khoảng lặng sau "vẫn bị trừ tiền!" và khoảng "im bặt" send→wait, fade 1 s cuối (`tools/make-bed.mjs`). Ghi trong audio-manifest.json.
- `tools/voice.mjs` cũng cắt im lặng cuối mỗi câu còn ~0,1 s; đuôi cảnh đặt bằng `pad` trong tools/config.json.
- Từ bản 7: thời lượng 75,4 s; storyboard.json cập nhật lại thời gian cảnh (validator `--strict` đạt).
- Whisper báo MISMATCH ở 12/15 cảnh; xem từng cảnh đều là nghe nhầm chính tả/chữ số, không thấy VieNeu thêm/bỏ chữ, nên không tạo lại giọng. Cần người nghe cảnh 7 ("Họp nhanh năm phút nhé") và 12 ("bỏ kèo").

## Bài học rút ra
- Thẻ chữ (onScreenText) nên hiện sớm trong cảnh; nếu hiện ở chữ cuối của lời đọc thì chỉ còn < 2 s để đọc.
- Điện thoại ở scale 0,72 cho chữ ~26 px — quá nhỏ; 0,86 căn giữa là vừa.
- Cảnh nhiều người cần chuyển động nhỏ (thở, chớp mắt, lông mày), không thì trông như ảnh tĩnh.
