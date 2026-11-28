# QA render: mot-ngay-lap-trinh-vien-20261029-3

- **Bản render:** `C:\majors-video\videos\it\mot-ngay-lap-trinh-vien\renders\mot-ngay-lap-trinh-vien-20261029-3.mp4` (51,1 MB, tạo lúc 2026-10-29 12:48, bản draft)
- **Storyboard:** `C:\majors-video\content\it\mot-ngay-lap-trinh-vien\storyboard.json` (không đổi so với render 2: sửa lần cuối 11:28, 37 cảnh, 232,8 s)
- **So với:** QA render 2, `C:\majors-video\content\it\mot-ngay-lap-trinh-vien\qa\mot-ngay-lap-trinh-vien-20261029-2\qa-report.md`. Mã lỗi B1, N1–N9, K1–K11 dưới đây theo báo cáo đó.
- **Thời điểm QA:** 2026-10-29 12:56 (+07)
- **Cách kiểm tra:**
  - ffprobe.
  - 20 contact sheet, 2 khung/s, phủ toàn bộ 232,8 s; đã xem hết. `sheet_NN` bắt đầu ở (NN−1)×12 s.
  - Hook: dải 0–3 s 4 khung/s.
  - 74 khung full-res, giữa cảnh và 0,2 s trước ranh giới, đã trích cho cả 37 cảnh.
    - Đã mở xem full-res 9 cặp: sang, nhin-lai, tim-ra, cuoi-ngay, bac-tren-8, luu-y-luong, hai-huong, hoc-cao-dang, ky-nang-1 và bat-dau.
    - Thêm 4 ảnh cắt full-res: bậc thực tập, tiêu đề bảng, thẻ tu-hoc và thẻ ngành học.
    - Các khung còn lại so với render 2 bằng PSNR. Hook, ban-do, den-noi, hop-nhom và diem-nhan giống hệt từng pixel. Phần thay đổi được xem trên contact sheet.
  - Dải 30 khung/s ở 54,4 s, 58,4 s và 172,6 s; dải 6 khung/s cho 56–59 s; 4 khung liên tiếp qua cut 172,70 s.
  - Dải tiến độ ở 3 điểm chuyển phần, 5 khung/s, đặt cạnh render 2.
  - Độ sáng trung bình (YAVG) của cả 6.984 khung, so từng khung với render 2.
  - blackdetect, freezedetect (2 ngưỡng).
  - ebur128 có true peak, silencedetect (2 ngưỡng), astats ở giây cuối.
  - Khoảng nghỉ lời dẫn tính từ `audio_meta.json`.
  - So `caption_groups.json` với `narration`.

## Kết luận: **PASS** (không có lỗi chặn)

- B1 đã sửa: bậc thực tập có nguồn riêng "TopCV, ITviec 2024–2025".
- Định dạng, hook, phụ đề và âm thanh đều đạt.
- Phần lớn các bản sửa đã được xác nhận (bảng ở mục 1).

Còn 3 lỗi nên sửa:
- **S1.** Năm chớp tối ở điểm cắt. Đây là lỗi đã biết, sẽ sửa ở render 4.
- **S2.** Lỗi mới do bản sửa N4: hai bàn tay che mất dấu cách được khoanh đỏ.
- **S3.** N2 mới sửa được một phần: cut 172,70 s vẫn giật.

## 1. Xác nhận từng bản sửa

| Mã | Bản sửa của coordinator | Kết quả | Bằng chứng |
|---|---|---|---|
| B1 | Bậc thực tập có nguồn riêng | **Xác nhận.** Nguồn "TopCV, ITviec 2024–2025" nằm ngay cạnh "vài triệu" từ khoảng 128,5 s và ở lại tới hết bảng (182,6 s). Hình vẽ minh hoạ của bậc đã bỏ. | `crop_bac-thuc-tap_132.5_rung.png`, `frame_bac-tren-8_164.00.png` |
| N1 (chớp trắng) | Chớp sáng giảm khoảng một nửa | **Xác nhận.** Ở 54,53 s độ sáng tăng +24 (render 2 là +55), rồi tắt dần trong khoảng 0,1 s. Pill cũ "16:00 · Lỗi gấp!" vẫn còn mờ chồng lên pill mới từ 54,6 đến 54,8 s (xem K-a). | `cut_54.40_30fps.png` |
| N1 (5 chớp tối) | Crossfade giữ khung cũ | **Chưa có trong render này**, đúng như coordinator đã báo. Xem S1. | — |
| N2 | hai-huong bắt đầu ở trạng thái mờ của luu-y-luong | **Xác nhận một phần.** Lỗi bậc thang bỗng sáng rồi mờ lại đã hết. Nhưng cut vẫn giật, xem S3. | `cut_172.63-172.73_4frames.png` |
| N3 | Thẻ "Thủ phạm" đặt giữa, gần mép trên | **Xác nhận.** Từ 56,3 đến 58,4 s thẻ nằm trọn trong khung, không còn bị cắt ở mép phải. | `frame_tim-ra_57.65.png`, `zoom_56.0-59.0_6fps.png` |
| N4 | Úp mặt bằng hai bàn tay lớn | **Đã hết lỗi dính tay** (hai tay tách rõ, không còn bắt chéo). Nhưng sinh ra lỗi mới, xem S2. | `frame_tim-ra_57.65.png` |
| N5 | Bong bóng của em họ dời xuống | **Xác nhận.** Từ 181,0 đến 182,6 s bong bóng nằm trên các bậc dưới đang mờ. Thẻ "Chuyên gia" và "Quản lý" không còn bị che. | `frame_hai-huong_182.40.png`, `sheet_16.png` |
| N6 | Thẻ ngành cao hơn, biểu tượng cảm xúc ở góc dưới phải | **Xác nhận.** Chú thích nằm trọn trong thẻ, biểu tượng không che chữ ("áp dụng", "Cùng danh mục ngành" đọc đủ). | `crop_hoc-ai-du-lieu_193.5_cards.png` |
| N7 | Tay cầm bút nghỉ dưới bảng | **Xác nhận.** Ở mọi khung cuối cảnh (134,5, 140,6, 146,3, 151,9, 157,3 và 164,0 s) tay nằm dưới bảng, dòng thực tập đọc đủ. Tay chỉ lướt qua nguồn của bậc thực tập dưới 0,5 s khi quay về chỗ nghỉ (≈138,0 và 152,0 s), chấp nhận được. | `frame_bac-tren-8_164.00.png`, `sheet_12.png`, `sheet_13.png` |
| N8 | Rãnh cột theo thang 0–100% | **Xác nhận.** 15% chiếm khoảng 1/7 rãnh, các cột 14%, 15% và 10% đúng tỉ lệ. | `frame_nhin-lai_38.30.png` |
| N9 | Thẻ số liệu không trong suốt | **Xác nhận.** Thẻ TopDev ở tu-hoc đặc hẳn, vịt và ly trà sữa không còn lộ qua chữ. | `crop_tu-hoc_63.9_card.png` |
| K1 | Dải tiến độ sáng sớm hơn | **Xác nhận (sớm hơn chút ít).** Ô mới sáng ở cut + 1,6 s (render 2 là + 1,8 s), giống nhau ở cả 74,1, 120,6 và 182,6 s. | `strip_part-cut_74.1_r3_5fps.png`, `…120.6…`, `…182.6…` |
| K6 | Chữ trong bong bóng khớp storyboard | **Xác nhận một phần.** Bong bóng dưới nay là "Hôm nay: trang đăng nhập", khớp storyboard. Bong bóng của chị Mai "Hôm nay: thử bản mới" vẫn còn, xem K-b. | `frame_sang_17.90.png`, `frame_sang_20.00.png` |
| K7 | Thanh kỹ năng gọn lại | **Xác nhận.** Chip "Dự án thật" nằm trọn trong màn hình điện thoại (201,6–219,4 s). | `frame_ky-nang-1_204.50.png` |
| K9 | "Cao đẳng" màu hổ phách | **Xác nhận.** Ba màu xanh ngọc, hổ phách và xám dễ phân biệt. | `frame_hoc-cao-dang_197.90.png` |
| K11 | Thẻ luật ghi nguồn | **Xác nhận.** Từ khoảng 69,5 s thẻ chính ghi "Theo luật · Bộ luật Lao động 2019". | `frame_cuoi-ngay_70.55.png` |
| Độ to | Khoảng −16,4 LUFS | **Xác nhận:** −16,4 LUFS, true peak vẫn −1,6 dBTP. | mục 4 |

## 2. Lỗi theo mức độ

### Lỗi chặn

Không có.

### Nên sửa

- **S1. Năm chớp tối ở điểm cắt (đã biết, sẽ sửa ở render 4).**
  - Vẫn y như render 2: 43,50–43,60, 49,10–49,27, 74,10–74,20, 120,60–120,67 và 182,60–182,77 s.
  - Khung về navy trống (Y≈40) và dải tiến độ biến mất.
  - Theo yêu cầu, QA không xem lại phần này. Cần kiểm tra lại trên render 4.
- **S2. Mới: hai bàn tay úp mặt che dấu cách được khoanh đỏ đúng lúc lời dẫn nói về nó** (tim-ra, ≈56,8–58,1 s).
  - Lời "…dấu cách thừa trong file cấu hình" chạy từ 56,30 đến 57,84 s.
  - Vòng đỏ chỉ thấy được khoảng 56,3–56,8 s và 58,1–58,4 s, tổng chưa đến 1 s. Lúc 58,40 s nó đã mờ đi ("Xoá đi").
  - Khe giữa hai bàn tay chỉ để lộ một mẩu của vòng đỏ, không đọc được.
  - Đây là chi tiết đắt giá của cảnh "40 phút… cho 1 dấu cách". Storyboard muốn dấu cách được "khoanh đỏ, phóng to thành một ô vuông nhỏ".
  - Gợi ý: để khe giữa hai tay nằm đúng trên vòng đỏ, cho úp mặt xảy ra trước khi khoanh, hoặc đặt vòng đỏ và ô phóng to lên trên lớp bàn tay.
  - File: `zoom_56.0-59.0_6fps.png`, `frame_tim-ra_57.65.png`, `sheet_05.png` (ô 57,0 và 57,5 s).
- **S3. Cut 172,70 s (luu-y-luong → hai-huong) vẫn giật trong một khung hình.**
  - Lỗi sáng rồi mờ lại đã hết.
  - Nhưng từ 172,667 sang 172,700 s, bảng phóng to khoảng 10% và dời chỗ. Cùng lúc, ba biểu tượng (Công ty, Thành phố, Tay nghề), dòng ghi chú "Tên cấp bậc và số năm…" và pill "Mỗi báo cáo một số…" biến mất. Độ sáng nhảy 123 → 151.
  - style.json chỉ cho phép chuyển cảnh bằng chuyển động máy quay hoặc crossfade ngắn.
  - Gợi ý: cho bảng phóng dần trong 0,4–0,8 s, và các khối của luu-y mờ dần.
  - File: `cut_172.63-172.73_4frames.png`, `cut_172.57_30fps.png`.

### Có thì tốt

- **K-a. Pill cũ còn mờ chồng lên pill mới ở 54,6–54,8 s** ("16:00 · Lỗi gấp!" dưới "16:40 · 40 phút…"). Đây là phần còn lại của N1. File: `cut_54.40_30fps.png`.
- **K-b. Cảnh sang có ba bong bóng, hai cái cùng mở đầu bằng "Hôm nay:"** ("Hôm nay: thử bản mới" của chị Mai và "Hôm nay: trang đăng nhập"). Storyboard chỉ có hai: "Hôm nay: trang đăng nhập" và "Vướng: chờ thiết kế". Khoảng 40% phía dưới khung vẫn trống (15,6–20,2 s).
- **K-c. hai-huong: tay cầm bút dừng trên bảng** (≈174–180,5 s), che một phần các bậc Junior và Fresher đang mờ. Render 2 cũng có, khi đó chưa báo. File: `frame_hai-huong_177.65.png`.
- **Không đổi so với render 2 (coordinator không nhận sửa):**
  - K2: khoảng 2 s không lời, hình đứng yên, ở 83,78–86,04 và 192,08–194,26 s.
  - K3: pill đè thanh tiêu đề trình soạn code (25,6–31,9 s).
  - K4: anh Quân hiện ra che cột dấu tích (43,0–43,4 s).
  - K5: chữ chồng thoáng qua khi crossfade, ≈33,0, 46,0, 169,5 và 221,0 s.
  - K8: dải tiến độ đè lên viền trên của điện thoại ở phần 2 và 4.
  - K10: thẻ vàng ở luu-y-luong đè lên ô "Em họ" (164,5–169 s).

## 3. Định dạng, hook, phụ đề, nhịp hình

| Mục | Kỳ vọng | Thực tế | Kết quả |
|---|---|---|---|
| Video | 1080×1920 | h264 1080×1920 | Đạt |
| fps | 30 | 30/1, 6.984 khung | Đạt |
| Thời lượng | 180–330 s, lệch ≤0,1 s so với 232,8 s | 232,800 s | Đạt |
| Âm thanh | 1 luồng | 1 luồng aac 48 kHz stereo | Đạt |

- **Hook:** giống render 2 từng pixel (PSNR vô hạn ở 0,0, 2,0 và 3,8 s, cả dải 0–3 s cũng vậy).
  - Khung 0 dựng đủ.
  - Lát 15% bắt đầu bật ra ở 0,25 s và đọc được từ 0,5 s.
  - Tiêu đề có từ 0,0 s.
  - Lời dẫn bắt đầu ở 0,05 s.
  - **Đạt.**
- **Phụ đề:** `caption_groups.json` khớp `narration` 37/37 cảnh.
  - Lưu ý: file này được ghi lúc 12:49, sau bản render (12:48) một phút. QA so với file hiện tại.
  - Phụ đề trong các khung đã xem đúng chữ và đúng dấu.
- **Chữ trên màn hình:** mọi `onScreenText` đều có mặt. Mọi chữ tiếng Việt đã xem ở full-res đều đúng dấu.
- **Nhịp hình:** không có đoạn nào quá 8 s mà hình không đổi. blackdetect và freezedetect không phát hiện gì.
- **Độ sáng:** ngoài S1, S3 và chớp ở 54,53 s, không có bước nhảy độ sáng mới nào so với render 2. Chỗ trũng nhẹ ở 58,47 s là cảnh lùi máy khi thẻ mờ đi, render 2 cũng y hệt.

## 4. Âm thanh

| Mục | Kết quả |
|---|---|
| Độ to tích hợp | **−16,4 LUFS** (render 2: −17,4), LRA 2,3 LU |
| True peak | **−1,6 dBTP**, không clipping |
| Khoảng lặng ≥1 s ở −40 dB | Không có |
| Khoảng lặng ≥0,8 s ở −30 dB | Không có (nhạc nền chạy liên tục) |
| Cuối video | Từ cuối cùng kết thúc ở 230,22 s. 0,2 s cuối có RMS −45,6 dB, peak −30 dBFS, chỉ còn đuôi nhạc. Lời dẫn không bị cắt. |

Khoảng nghỉ lời dẫn trên 1 s không đổi so với render 2, vì `audio_meta.json` có cùng thời gian từng từ:
- 9,18–10,45 s (1,27 s)
- 19,24–20,29 s (1,05 s)
- 59,18–60,84 s (1,66 s)
- 72,14–74,22 s (2,08 s)
- 83,78–86,04 s (2,26 s)
- 91,48–93,04 s (1,56 s)
- 118,54–120,64 s (2,10 s)
- 151,08–152,15 s (1,07 s)
- 171,44–172,75 s (1,31 s)
- 180,48–182,64 s (2,16 s)
- 192,08–194,26 s (2,18 s)
- 224,31–225,45 s (1,14 s)
- đuôi cuối 230,22–232,8 s (2,58 s)

Nhạc nền phủ các khoảng này.

## 5. Cần người duyệt kiểm tra

- [ ] Phát âm TTS: số liệu, phần trăm, "ITviec", "TopCV", "TopDev", "AI", "back-end".
- [ ] Cân bằng nhạc và lời sau khi nâng độ to lên −16,4 LUFS. Nhạc nền đã được trộn lại lúc 12:41.
- [ ] SFX có khớp hành động không, nhất là ở cảnh úp mặt mới (56,8–58,1 s).
- [ ] Cảm giác của cảnh úp mặt khi xem ở tốc độ thật: hài hay khó hiểu, khi dấu cách bị che.
- [ ] Trên điện thoại thật: nhãn nguồn nhỏ có đọc kịp không, và dải trên cùng cùng phụ đề có bị giao diện TikTok/Shorts che không.
- [ ] Render 4: xem lại 5 điểm cắt ở S1, và mọi thay đổi khác của render đó.

## 6. Danh sách file

Tất cả nằm trong `C:\majors-video\content\it\mot-ngay-lap-trinh-vien\qa\mot-ngay-lap-trinh-vien-20261029-3\`:
- `sheet_01.png` … `sheet_20.png`
- `hook_0-3s_4fps.png`, `frame_hook_0.0.png`
- `frame_<sceneId>_<t>.png`: 74 khung, giữa cảnh và 0,2 s trước ranh giới
- `cut_54.40_30fps.png`, `cut_58.40-58.63_30fps.png`, `cut_172.57_30fps.png`, `cut_172.63-172.73_4frames.png`, `zoom_56.0-59.0_6fps.png`
- `strip_part-cut_74.1_r3_5fps.png`, `strip_part-cut_120.6_r3_5fps.png`, `strip_part-cut_182.6_r3_5fps.png`
- `crop_bac-thuc-tap_132.5_rung.png`, `crop_bac-thuc-tap_133.0_header.png`, `crop_tu-hoc_63.9_card.png`, `crop_hoc-ai-du-lieu_193.5_cards.png`
