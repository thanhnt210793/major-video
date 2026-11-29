# Nhật ký sản xuất — POV: Một ngày bình thường làm kiểm thử — một câu hỏi lúc 9 giờ, một lỗi lúc 3 giờ chiều

## Công sức và chi phí
| Ngày | Công đoạn | Giờ | Số lần render | Ký tự TTS | Chi phí công cụ (USD) | Ghi chú |
|---|---|---|---|---|---|---|
| 20/11/2026 | audio | — | 0 | 1 226 | 0 | VieNeu-TTS 3.8.3 trên máy, 3 giọng mẫu (Hải Đăng người kể; Trúc Ly chị Mai cảnh 4; Quốc Tuấn anh Tú cảnh 9, 12). Lần chạy đầu chết lặng lẽ vì console Windows không in được tiếng Việt → chạy lại với `PYTHONIOENCODING=utf-8`. Whisper (large-v3-turbo) bịa câu ở cảnh 12 khi không có prompt; âm thanh đúng — mốc thời gian từng chữ lấy lại bằng whisper-cli `--prompt`, lưu ở `videos/…/tools/timing-overrides.json`. 12 SFX CC0 từ `assets/audio/sfx`; không có nhạc. |
| 20/11/2026 | animation + tự rà soát | — | (xem bảng phiên bản) | — | 0 | HyperFrames 0.8.185, dựng tự động qua đêm theo /lam-video bước 5 (BRIEF `storyboard: no`). Plugin HyperFrames chưa cài trên máy này → dựng theo mẫu bộ sinh khung của `it/dev-local-port-bug`: `videos/it/tester-ngay-binh-thuong/tools/gen.mjs` sinh 15 khung + phụ đề + index từ storyboard.json và audio_meta.json; dùng lại toàn bộ hình 2D chung (tường, bàn, màn hình, bàn phím, tay, điện thoại, chị Mai). |

## Phiên bản (render)
| # | File | Chất lượng | Thời lượng | Thời gian render | Thay đổi chính |
|---|---|---|---|---|---|
| 1 | renders/tester-ngay-binh-thuong-20261120-1.mp4 | draft | 82,2 s | 2 m 06 s | Bản dựng đầu: 15 khung theo storyboard, phụ đề karaoke, 52 SFX theo mốc lời đọc. Tự chấm KB 8 / HA 6,5 / ÂT 5 / Nhịp 5,5. |
| 2 | renders/tester-ngay-binh-thuong-20261120-2.mp4 | draft | 74,2 s | 1 m 57 s | Cắt cảnh theo lời đọc thật (+0,45 s), chuẩn hoá giọng −15 LUFS (tổng −14,1 LUFS), đặt lại mức SFX theo đo đạc, sửa phụ đề nháy, giấy nhớ gọn, thẻ câu hỏi cuối ở giữa, mũi tên/nhãn cảnh phát hiện lỗi. KB 8 / HA 7,5 / ÂT 7 / Nhịp 8. |
| 3 | renders/tester-ngay-binh-thuong-20261120-3.mp4 | draft | 74,2 s | 2 m 17 s | Tích-tắc hai lớp cho quãng "đoán"; đẩy cận 1,14× các cảnh chữ trên màn hình (chat, phiếu lỗi, kế hoạch thử) cho dễ đọc trên điện thoại; hàng nhân vật ở cảnh tổng kết không che mặt chị Mai. KB 8 / HA 8 / ÂT 7,5 / Nhịp 8. |
| 4 | renders/tester-ngay-binh-thuong-20261120-4.mp4 | draft | 73,9 s | 2 m 28 s | Thay bản đọc cảnh 6, 11, 14 bằng lượt đọc mới (Whisper nghe đúng "mốc", "các bước", "báo lỗi/Bắt lỗi"); dời bố cục trục số lên để dòng kiểm tra thứ 3 không bị cắt; chị Mai gật đầu ở "Họp nhanh". Tổng âm lượng tụt −1,8 dB (−15,9 LUFS) ở khâu trộn của HyperFrames. KB 8,5 / HA 8,5 / ÂT 7,5 / Nhịp 8. |
| 5 | renders/tester-ngay-binh-thuong-20261120-5.mp4 | draft | 73,5 s | 2 m 08 s | Bù mức giọng (−13,5 LUFS mỗi đoạn → tổng −15,0 LUFS, đỉnh −1,3 dBTP); đồng hồ màn hình cảnh cơm trưa 12:00; rút đuôi cảnh tổng kết. Rà soát không còn lỗi đáng kể → chốt nội dung; đồng bộ thời lượng cảnh vào storyboard.json (73,52 s; chỉ đổi start/duration). KB 8,5 / HA 8,5 / ÂT 8 / Nhịp 8,5. |
| 6 | renders/tester-ngay-binh-thuong-20261120-6.mp4 | đầy đủ (looks) | 73,5 s | 2 m 20 s | Bản chất lượng đầy đủ đầu tiên, nội dung như bản 5. Rà soát thấy dòng cuối tin nhắn "…giảm giá ạ?" bị ô nhập che ~1,4 s ở 14,6–16 s. |
| 7 | renders/tester-ngay-binh-thuong-20261120-7.mp4 | đầy đủ (looks) | 73,5 s | 2 m 07 s | (Bản cuối của vòng 1; QA độc lập sau đó tìm thêm S1–S14.) Ô nhập chat thu gọn khi gửi → tin nhắn hiện đủ. Hai lượt rà soát liên tiếp (5 và 7) không còn lỗi đáng kể → dừng vòng lặp. KB 8,5 / HA 8,5 / ÂT 8 / Nhịp 8,5. |
| 8 | renders/tester-ngay-binh-thuong-20261120-8.mp4 | draft | 67,0 s | 2 m 28 s | Theo QA độc lập của bản 7 (S1–S6, S8–S13): nền âm phòng tự tạo (−36 LUFS, hạ ở quãng dừng có chủ ý), khoảng lặng ở điểm cắt ≤ 0,3 s (không còn im lặng); mở đầu: giấy nhớ "đập" lên màn hình ở 0,5 s, rút quãng "…" 0,28 s; cảnh cơm trưa gọn, "15:00" chỉ hiện lúc nhảy giờ; cảnh "Ai đúng?" với dấu ? sớm và anh Tú nhún vai; điện thoại không bị cắt đầu, tay cầm điện thoại liền khối; trục số không chồng chữ; 15.000đ xuất hiện từ cảnh 06; phụ đề bỏ ngoặc kép; tay gõ phím rõ hơn; "Dễ?" to gấp đôi; ảnh chụp giỏ hàng của anh Tú. KB 8,5 / HA 8,5 / ÂT 8,5 / Nhịp 9. |
| 9 | renders/tester-ngay-binh-thuong-20261120-9.mp4 | draft | 67,0 s | 2 m 40 s | S7: chị Mai đứng cạnh bảng việc (có tay, kéo thẻ) ở cảnh 02 và 14, cảnh 04 ngồi bàn quay cận hơn; nhãn ba thói quen xếp cột bên trái, không che chị; phụ đề chia lại theo câu (hết nhóm một chữ, trừ "À…", "Đạt!"). KB 8,5 / HA 9 / ÂT 8,5 / Nhịp 9. |
| 10 | renders/tester-ngay-binh-thuong-20261120-10.mp4 | đầy đủ (looks) | 67,0 s | 2 m 10 s | **BẢN CUỐI.** Cảnh tổng kết: chị Mai thả thẻ sang "Xong" rồi chỉ vào ba thói quen; chị Mai ngồi có đường viền tay áo; đồng hồ cảnh cuối 17:30. Đồng bộ thời lượng vào storyboard.json (66,96 s). KB 8,5 / HA 9 / ÂT 8,5 / Nhịp 9. |

## Xuất bản
| Nền tảng | URL | Ngày đăng | File render |
|---|---|---|---|

## Số liệu
| Ngày | Nền tảng | Lượt xem | Thời gian xem TB | Tỷ lệ xem hết | Thích | Bình luận | Chia sẻ |
|---|---|---|---|---|---|---|---|

## Câu hỏi và hiểu nhầm của người xem

## Bài học rút ra
- Giữ thời lượng cảnh theo ước tính storyboard tạo ra 1–2 s im lặng ở điểm cắt; nên cắt cảnh theo lời đọc thật + ~0,45 s.
- Mức âm của SFX trong thư viện chênh nhau tới 40 dB; phải đặt volume theo mức đo được (RMS 50 ms), không theo cảm tính.
- Whisper (large-v3-turbo) có thể "bịa" cả câu khi đoạn mở đầu bằng "À…" (cảnh 12); âm thanh vẫn đúng. Mốc từng chữ lấy lại bằng `whisper-cli --prompt`.
- Một số chỗ Whisper báo lệch là lỗi đọc thật của VieNeu ("mốc"→"mộc", "các"→"cấp", "Bắt"→"bắn"): tạo 2 lượt đọc mới và chọn lượt Whisper nghe đúng là cách rẻ để sửa mà không đổi lời.
- Khâu trộn âm của HyperFrames 0.8.185 có lúc hạ cả bản trộn một mức cố định (−1,8 dB giữa bản 3 và 4, cùng nguồn) → luôn đo LUFS sau mỗi lần dựng.
- Chữ trên màn hình máy tính 24–30 px quá nhỏ trên điện thoại; cảnh nhiều chữ nên đẩy cận ~1,14×.
- QA độc lập (render-qa) bắt được những điều tự rà soát bỏ sót: im lặng tuyệt đối giữa các câu (cần nền âm phòng), phụ đề một chữ, nhân vật lặp cùng một tư thế, tay cầm điện thoại "lơ lửng". Nên chạy render-qa sớm, không chỉ ở bản cuối.
- Nền âm phòng tự tạo bằng FFmpeg (nhiễu nâu lọc dải + pad sin rất nhỏ, ~20 dB dưới giọng) đủ để lấp các khoảng cắt mà không cần nhạc có bản quyền.
