# Nhật ký sản xuất — POV: Kiểm thử phần mềm — 50 bước lặp lại lần thứ 100, bằng tay hay tự động?

## Công sức và chi phí
| Ngày | Công đoạn | Giờ | Số lần render | Ký tự TTS | Chi phí công cụ (USD) | Ghi chú |
|---|---|---|---|---|---|---|
| 20/11/2026 | audio | — | 0 | 1266 | 0 | VieNeu-TTS 3.8.3 trên máy, 2 giọng mẫu (Hải Đăng người kể, Trúc Ly chị Mai), 35 s cho 14 cảnh. Whisper large-v3-turbo lấy mốc thời gian (6 phút). SFX CC0 từ assets/audio/sfx; không có nhạc. |
| 20/11/2026 | animation + render (qua đêm, tự động) | ~3 | 10 | — | 0 | HyperFrames 0.8.185, 10 bản render (7 draft + 3 đầy đủ), mỗi bản 1 phút 35 – 2 phút 22 giây. Bản 7–10 sửa theo render-qa độc lập của bản 6. |

## Các phiên bản render (dựng tự động qua đêm, tự xem và sửa)
| Bản | File | Thời lượng | Thời gian render | Điểm (Kịch bản / Hình ảnh / Âm thanh / Nhịp) | Thay đổi |
|---|---|---|---|---|---|
| 1 | renders/tester-manual-hay-auto-20261120-1.mp4 | 80,5 s | 1 phút 45 s (draft) | 8 / 6 / 5 / 5 | Bản dựng đầu: 14 khung từ `tools/gen.mjs` (một thế giới văn phòng dùng lại art `assets/2d`, chị Mai, điện thoại), phụ đề karaoke, 43 tiếng SFX CC0. |
| 2 | …-20261120-2.mp4 | 77,1 s | 1 phút 35 s | 8 / 7 / 6 / 7 | Chuẩn hoá lời đọc −15 LUFS (bản gốc ở `voice-raw/`); bớt khoảng lặng cuối cảnh; phụ đề theo vế câu, không tách từ ghép; giá đúng 120.000đ ở routine; viền cam bước 37; maintain chữ code lớn; lịch để bàn; câu hỏi cuối hết khung tối. |
| 3 | …-20261120-3.mp4 | 77,1 s | 1 phút 40 s | 8 / 7,5 / 7 / 7 | SFX bản chuẩn hoá đỉnh (`assets/sfx-norm/`) + âm lượng theo vai trò; found nối liền explore; code ở learn 26 px; slip đẩy cận không cắt cột; phụ đề 50 px. |
| 4 | …-20261120-4.mp4 | 77,1 s | 1 phút 51 s | 8 / 8 / 7 / 7,5 | Điện thoại: nội dung giữa màn hình + thanh điều hướng, ngón tay đúng nút; thẻ của chị Mai chữ to; phiếu báo lỗi gọn; thẻ câu hỏi cuối to, ngắt dòng sau dấu hỏi. |
| 5 | …-20261120-5.mp4 | 77,1 s | 1 phút 40 s | 8 / 8,5 / 7 / 7,5 | Takeaway: tick xanh bật ra ở chỗ hai mảnh ghép khớp, chữ kết luận to, cụm hình ở giữa khung. Storyboard.json cập nhật thời gian cảnh (77,1 s). Tự xem không còn vấn đề đáng kể. |
| 6 | renders/tester-manual-hay-auto-20261120-6.mp4 | 77,1 s | 1 phút 49 s (chất lượng đầy đủ) | 8 / 8,5 / 7 / 7,5 | Nội dung như bản 5, render chất lượng đầy đủ. Hai lần tự xem liên tiếp (5, 6) không còn vấn đề đáng kể → dừng. Chưa chạy /career-qa đầy đủ (fact-check độc lập) — để ở Bước 7 khi người duyệt chốt. |
| 7 | …-20261120-7.mp4 | 76,8 s | 1 phút 40 s | 8 / 9 / 8 / 8 | Sửa theo render-qa độc lập của bản 6: nền room tone tự tạo bằng ffmpeg (−35 LUFS, hạ ở 3 nhịp dừng, tắt dần cuối) → hết khoảng lặng; turn đẩy cận đúng nhãn + dòng đỏ lần lượt + viền đỏ; chị Mai chỉ vào tờ checklist in tên bước thật, tay áo rõ; slip khoá "Bước 37/50" và giữ giá 210.000đ có khung cam; takeaway mảnh ghép có ngay từ đầu, to hơn; vẽ lại tay cầm/bấm điện thoại, phụ đề hạ ở cảnh điện thoại; found có viền đỏ + rung + "Trừ tiền 2 lần!"; automate trình duyệt hiện giá 210.000đ, danh sách mờ sau băng đỏ; câu hỏi cuối nền đứng yên, tối, nhoè; maintain/learn cắt thay vì lia nhoè; hook cuộn 99→100; giá 120.000đ thống nhất; khoanh "Bấm 2 lần" thay vì gạch. |
| 8 | …-20261120-8.mp4 | 76,8 s | 2 phút 10 s | 8 / 9 / 8 / 8 | check: khung so sánh to, lấp màn hình, hết lấp ló khi chuyển; report: dòng bước to; routine: trang thử khớp bước. |
| 9 | …-20261120-9.mp4 | 76,8 s | 1 phút 44 s (đầy đủ) | 8 / 8,5 / 8 / 8 | Bản cuối dự kiến; tự xem thấy đầu ngón tay lấp ló ở mép dưới trong explore → chưa dùng. |
| 10 (cuối) | renders/tester-manual-hay-auto-20261120-10.mp4 | 76,8 s | 2 phút 22 s (đầy đủ) | 8 / 9 / 8 / 8 | Sửa tay bấm ẩn hẳn ngoài khung. Bản cuối. |

## Xuất bản
| Nền tảng | URL | Ngày đăng | File render |
|---|---|---|---|

## Số liệu
| Ngày | Nền tảng | Lượt xem | Thời gian xem TB | Tỷ lệ xem hết | Thích | Bình luận | Chia sẻ |
|---|---|---|---|---|---|---|---|

## Câu hỏi và hiểu nhầm của người xem

## Quyết định khi dựng (không có người duyệt để hỏi)
- Dựng tự động theo `/lam-video` Bước 5 (`storyboard: no`), dùng `assets/style.json` như hiện có (vẫn `approved: false`), giọng Hải Đăng + Trúc Ly cho chị Mai.
- Khung, phụ đề và `index.html` sinh từ một tệp `videos/…/tools/gen.mjs` (giống cách làm của `it/dev-local-port-bug`), không dùng mục registry: màn hình checklist, trang thử, trình soạn code và danh sách kết quả cần chung một kiểu.
- Độ dài khung = độ dài giọng thật + khoảng nghỉ (`tools/config.json`), nên video 77,1 s thay vì 87,2 s ước tính; thời gian các cảnh trong storyboard.json được cập nhật theo bản dựng.
- Kho SFX chưa có `mouse-click` và `phone-tap` riêng: dùng `tap--kenney-interface-sounds-click_001.ogg` cho chuột và `tap--freesound-332713.mp3` cho chạm điện thoại (cả hai CC0, đã có trong LICENSES.md). Ghi trong audio-manifest.json.
- SFX dùng bản sao đã chỉnh mức (chuẩn hoá đỉnh −3 dBFS, WAV 48 kHz) trong `videos/…/assets/sfx-norm/`; tệp gốc CC0 không đổi.
- Lời đọc: bản VieNeu gốc giữ ở `videos/…/voice-raw/`; `tools/normalize-voice.sh` tăng lên −15 LUFS và giới hạn đỉnh −1,5 dB. Khi tạo lại giọng một cảnh: chạy tts_vieneu.py với `--out videos/…/voice-raw`, rồi normalize-voice.sh, rồi build-audio-meta.mjs, rồi `node tools/gen.mjs`.
- Không có nhạc có giấy phép: tạo nền room tone bằng ffmpeg (`assets/audio/music/room-tone-pad--inhouse-20261120.wav`, tác phẩm gốc của kênh, có dòng trong LICENSES.md); bản cho video `videos/…/assets/bgm/bed.wav` do `tools/make-bed.mjs` tạo (−35 LUFS, hạ ở các nhịp dừng, tắt dần cuối). Sau `node tools/gen.mjs` luôn chạy `node tools/make-bed.mjs`.
- Chị Mai (tay chỉ, màu tay áo), tờ checklist trên bàn và hai bàn tay cầm/bấm điện thoại được vẽ riêng trong `tools/gen.mjs` cho video này, chưa đưa vào `assets/2d/` dùng chung.
- Whisper báo MISMATCH ở 10/14 cảnh; xem từng cảnh thì đều là nghe nhầm chính tả/chữ số ("khượng", "3", "cốt", "Mai" thay "máy"), không phải VieNeu thêm chữ, nên không tạo lại giọng.

## Bài học rút ra
