# Nhật ký sản xuất — POV: Kiểm thử phần mềm — sáng sau ngày phát hành, kiểm tra xanh hết mà khách không thấy nút Đặt hàng

## Công sức và chi phí
| Ngày | Công đoạn | Giờ | Số lần render | Ký tự TTS | Chi phí công cụ (USD) | Ghi chú |
|---|---|---|---|---|---|---|
| 20/11/2026 | audio | — | 0 | 1 246 (+ 2 lượt đọc lại cho 5 cảnh) | 0 | VieNeu-TTS 3.8.3 trên máy: Hải Đăng (người kể), Trúc Ly (chị Mai, cảnh 9). Bản gốc trong `videos/…/voice-raw/` (lượt phụ ở `voice-raw/alt/`), chuẩn hoá −15 LUFS + limiter −1,5 dB vào `assets/voice/`. Whisper large-v3-turbo nghe sai 7 cảnh → đọc thêm 2 lượt cho cảnh 3, 6, 8, 11, 12; chọn lượt Whisper nghe đúng nhất (cảnh 3, 6, 8, 12 dùng lượt 2; cảnh 11 giữ lượt 1). Các chỗ còn "lệch" là Whisper ghi số ("15", "5") hoặc nghe "chợt/chỉnh/bản" thành "chật/trình/bảng" ở cả 3 lượt — lời đọc không thêm/bớt chữ. Nền: room tone tự tạo `assets/audio/music/room-tone-pad--inhouse-20261120.wav` (đã có dòng LICENSES), cắt + uốn âm lượng bằng `tools/make-bed.mjs`. 10 tệp SFX CC0. |
| 20/11/2026 | animation + tự rà soát (qua đêm, tự động) | ~4 | 7 | — | 0 | HyperFrames 0.8.185, theo /lam-video bước 5 (BRIEF `storyboard: no`). Plugin HyperFrames không có trên máy → bộ sinh khung `tools/gen.mjs` theo mẫu `it/tester-ngay-binh-thuong`. Vẽ mới trong gen.mjs: điện thoại + tay cầm điện thoại (ngón vòng sau máy, ngón cái liền bàn tay), tay chỉ, bàn 6 máy thử nhìn từ trên, màn hình ứng dụng chữ thường / chữ 200 %, cài đặt cỡ chữ, bà nội (hồi tưởng + gọi video), phiếu lỗi, danh sách kiểm tra, sơ đồ "phát hành chưa phải vạch đích". Hai lượt render-qa độc lập (bản 3, bản 5). |

## Phiên bản (render)
| # | File | Chất lượng | Thời lượng | Điểm (KB / HA / ÂT / Nhịp) | Thay đổi chính |
|---|---|---|---|---|---|
| 1 | renders/tester-sau-ngay-phat-hanh-20261120-1.mp4 | draft | 77,8 s | 8,5 / 7,5 / 7,5 / 8 | Bản dựng đầu: 15 khung, cắt cảnh theo lời + đuôi 0,4–1,5 s, phụ đề karaoke theo cụm, 51 SFX, nền room tone ≈ 19 dB dưới giọng (−13,8 LUFS, không có khoảng lặng). |
| 2 | …-2.mp4 | draft | 77,8 s | 8,5 / 8 / 7,5 / 8 | Phụ đề không xuống dòng; chị Mai to hơn; chuyển màn điện thoại tuần tự; nhịp thứ hai trong bong bóng bà nội; chữ phiếu lỗi to hơn. |
| 3 | …-3.mp4 | draft | 77,8 s | 8,5 / 6,5 / 7,5 / 8 | Ting/chuông/thở phào to hơn; phiếu lỗi "bay" về anh Tú. **QA độc lập: FAIL** — khung "Đặt hàng" nét đứt ở cảnh found đọc như nút vẫn hiện; bản sửa ở cảnh confirm trông lỗi (nút đè "50.000đ"). |
| 4 | …-4.mp4 | draft | 77,6 s | 8,5 / 8,5 / 8 / 8,5 | Sửa 2 lỗi chặn (chỉ còn viền nút + chú thích ngoài màn hình; cuộn đủ + thanh giờ nền đặc); bà nội: mặt không bị che, tay có ngón, đồng hồ treo tường, giờ cuộc gọi chạy; đồng hồ mọi cảnh khớp nhau; "Ảnh chụp màn hình"; tay chị Mai rõ, bỏ tai nghe; bỏ câu trùng ở payoff; danh sách 5 dòng; nhãn "Mặc định" không che núm. |
| 5 | …-5.mp4 | draft | 77,6 s | 8,5 / 8,5 / 8 / 8,5 | Lớp "thành công" hiện nhanh; nhãn to hơn. **QA độc lập: PASS**, 4 mục nên sửa. |
| 6 | …-6.mp4 | draft | 77,6 s | 8,5 / 9 / 8 / 8,5 | Nút ghim gọn trong màn hình; chú thích sang trái (tránh nút TikTok); tô sáng sát chữ; nhãn chị Mai không chồng; ting mở đầu vào quãng nghỉ; vài chi tiết bà nội / tim / tay. Tự rà soát: không còn lỗi đáng kể → chốt, đồng bộ thời lượng cảnh vào storyboard.json. |
| 7 | **renders/tester-sau-ngay-phat-hanh-20261120-7.mp4** | đầy đủ (looks, CRF 16) | 77,6 s | 8,5 / 9 / 8 / 8,5 | **BẢN CUỐI.** Nội dung như bản 6; −13,8 LUFS, −1,5 dBTP, 2 m 27 s render. Hai lượt rà soát liên tiếp (6, 7) không còn lỗi đáng kể → dừng. |

## Thay đổi trên storyboard.json
- Chỉ đổi `scenes[].start/duration` và `durationSeconds` (81,2 → 77,61) theo bản dựng. Không đổi `narration`, `ttsNarration`, `onScreenText`, research. `validate-storyboard.mjs --strict`: OK.

## Xuất bản
| Nền tảng | URL | Ngày đăng | File render |
|---|---|---|---|

## Số liệu
| Ngày | Nền tảng | Lượt xem | Thời gian xem TB | Tỷ lệ xem hết | Thích | Bình luận | Chia sẻ |
|---|---|---|---|---|---|---|---|

## Câu hỏi và hiểu nhầm của người xem

## Bài học rút ra
- Tự rà soát dễ "nhìn quen": khung nét đứt chú thích nút bị khuất mình đọc là chú thích, người xem lạ đọc là nút đang hiện. Một lượt render-qa độc lập, không được báo trước mình đã sửa gì, bắt được 2 lỗi chặn ở bản 3 — nên làm ít nhất một lần cho mỗi video.
- Video dạy về lỗi giao diện thì chính giao diện trong video phải sạch: bản "đã sửa" mà nút đè chữ sẽ phá bài học.
- Chú thích đặt ở cột phải (x > ~860) dễ bị nút like/bình luận của TikTok/Shorts che; để chú thích bên trái.
- Tay cầm điện thoại: vẽ ngón tay ở lớp **dưới** điện thoại (chỉ lộ đầu ngón ở mép) + lòng bàn tay và ngón cái ở lớp trên → trông như đang cầm thật, hết kiểu "ngón tay rời" của bản dùng chung.
- VieNeu đọc nhanh (~5 âm tiết/s); Whisper large-v3-turbo nghe sai nhất quán vài chữ (chợt→chật, chỉnh→trình, bản→bảng) ở cả 3 lượt — khi mọi lượt đều "sai" giống nhau thì thường là Whisper, không phải giọng đọc.
- SFX: chép bản chuẩn hoá đỉnh −1 dBFS rồi đặt volume theo vai trò (ting 0,28–0,34, chạm 0,22, chuông 0,26…) dễ cân hơn chỉnh từng tệp gốc.
