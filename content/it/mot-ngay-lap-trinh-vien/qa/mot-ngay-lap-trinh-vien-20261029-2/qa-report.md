# QA render: mot-ngay-lap-trinh-vien-20261029-2

- **Bản render:** `C:\majors-video\videos\it\mot-ngay-lap-trinh-vien\renders\mot-ngay-lap-trinh-vien-20261029-2.mp4` (51,4 MB, tạo lúc 2026-10-29 12:16, bản draft)
- **Storyboard:** `C:\majors-video\content\it\mot-ngay-lap-trinh-vien\storyboard.json` (`series: mot-ngay`, `status: approved`, 37 cảnh, 232,8 s)
- **Thời điểm QA:** 2026-10-29 12:36 (+07)
- **Cách kiểm tra:**
  - ffprobe.
  - 20 contact sheet, 2 khung/s, phủ toàn bộ 232,8 s. `sheet_NN` bắt đầu ở (NN−1)×12 s. Phần đen ở cuối `sheet_20` là ô trống của lưới, không phải khung hình.
  - Hook: dải 0–3 s 4 khung/s (`hook_0-3s_4fps.png`) và khung 0,0 s full-res (`frame_hook_0.0.png`).
  - 74 khung full-res, gồm giữa mỗi cảnh và 0,2 s trước mỗi ranh giới (`frame_<sceneId>_<t>.png`). Đã xem hết, theo cặp ghép ngang nên mỗi khung hiện rộng khoảng 780 px.
  - Dải 10 và 30 khung/s quanh các điểm cắt đáng ngờ (`zoom_*`, `cut_*`), và ảnh cắt full-res cho từng lỗi về chữ (`crop_*`).
  - Độ sáng trung bình (YAVG) của cả 6.984 khung, để tìm chớp sáng và chớp tối ở điểm cắt.
  - Tự động: blackdetect, freezedetect (2 ngưỡng).
  - Âm thanh: ebur128 có true peak, silencedetect (−40 dB/1 s và −30 dB/0,8 s), astats ở giây cuối.
  - Đối chiếu khoảng nghỉ lời dẫn bằng thời gian từng từ trong `audio_meta.json`.
  - So chữ phụ đề trong `caption_groups.json` với `narration`.

## Kết luận: **FAIL**

Có một lỗi chặn (B1): bậc lương thực tập không có nguồn trên màn hình, và vì thế bị gán nhầm nguồn. Ngoài lỗi này, bản render đạt về kỹ thuật:
- Định dạng đúng, không có khung đen, không có đoạn đứng hình quá 8 s.
- Hook đạt: khung 0 dựng đủ, "15% thời gian" đọc được từ 0,5 s, lời dẫn bắt đầu ở 0,05 s.
- Phụ đề khớp 100% với `narration`.
- Không bị clipping, lời dẫn không bị cắt ở cuối.

### Lỗi chặn (phải sửa trước khi đăng)

- **B1. Bậc "Thực tập" không có nhãn nguồn, và nằm dưới tiêu đề của một nguồn khác** (126,9–134,7 s; bậc này còn trên bảng tới 182,6 s).
  - Bậc ghi "Thực tập (Intern) · vài triệu · học việc · 1/3 bạn được hỏi không lương" nhưng không có nguồn hay năm.
  - Storyboard yêu cầu nhãn nguồn riêng "TopCV, ITviec 2024–2025", vì số liệu lấy từ fact-004 và fact-007.
  - Tiêu đề bảng lúc đó ghi "Trung vị … · khảo sát ITviec 2025–2026". Từ 134,7 s tiêu đề đổi thành "Lương trung vị lập trình viên back-end … · ITviec 2025–2026 · triệu đồng/tháng". Người xem sẽ hiểu "vài triệu" và "1/3 không lương" là trung vị ITviec 2025–2026, tức sai nguồn và sai năm.
  - CLAUDE.md quy định lương phải ghi nguồn và năm số liệu trên màn hình.
  - Lỗi N7 làm nặng thêm: bàn tay cầm bút thường che cuối dòng này.
  - File: `crop_bac-thuc-tap_133.0_rung.png`, `crop_bac-thuc-tap_133.0_board.png`, `frame_bac-thuc-tap_130.80.png`, `frame_bac-thuc-tap_134.50.png`.

### Nên sửa (không chặn)

- **N1. Chớp sáng và chớp tối ở điểm cắt.** style.json chỉ cho phép chuyển cảnh bằng chuyển động máy quay và crossfade ngắn. Storyboard muốn dải tiến độ "ở lại suốt video", nhưng trong các chớp tối dải này biến mất.
  - **54,53 s** (diem-nhan → tim-ra): chớp trắng. Độ sáng nhảy từ 56 lên 111 trong một khung rồi tắt dần trong khoảng 0,2 s. Từ 54,6 đến 54,8 s, pill cũ "16:00 · Lỗi gấp!" còn mờ chồng lên pill mới "16:40 · 40 phút…". File: `cut_54.40_30fps.png`.
  - **Chớp tối:** cả khung về màu navy trống (Y≈40), chỉ còn phụ đề, dải tiến độ cũng mất. Xảy ra ở 43,50–43,60 s, 49,10–49,27 s (sau đó hiện dần tới khoảng 49,4 s), 74,10–74,20 s, 120,60–120,67 s và 182,60–182,77 s.
  - Ở **182,60 s**, khung nhảy thẳng từ bảng màu kem rất sáng (Y≈135) sang gần đen trong một khung hình, nhìn như chớp mắt.
  - File: `zoom_48.7-49.9_10fps.png`, `cut_120.47_30fps.png`, `cut_182.47_30fps.png`.
- **N2. Lớp phủ nháy ở 172,67 s** (luu-y-luong → hai-huong). Bậc thang đang mờ bỗng sáng hẳn khoảng 0,2 s rồi mờ lại khi pill "Hai hướng phổ biến…" hiện ra. File: `cut_172.57_30fps.png`.
- **N3. Thẻ đỏ "Thủ phạm: 1 dấu cách!" tràn khỏi mép phải khung** (≈56,5–58,6 s). Dấu "!" và đầu phải của thẻ bị cắt. File: `crop_tim-ra_57.65_tag.png`, `frame_tim-ra_57.65.png`, `sheet_05.png`.
- **N4. Hai tay POV dính thành một khối giữa khung** (≈57,9–58,7 s, "trong file cấu hình"). Hai tay nhấc lên giữa màn hình, cẳng tay bắt chéo thành hình chữ X, nhìn như lỗi. File: `sheet_05.png` (ô 58,0 và 58,5 s).
- **N5. Bong bóng chat của em họ đè lên thẻ "Chuyên gia · thiết kế hệ thống"** (≈181,0–182,6 s). Hai bong bóng "đang nhập…" rồi "Vậy em nên học ngành gì ạ?" che tiêu đề của thẻ. File: `sheet_16.png`, `cut_182.47_30fps.png`, `frame_hai-huong_182.40.png`.
- **N6. Chú thích tràn khỏi thẻ ngành học, biểu tượng cảm xúc che chữ** (≈186–201 s, suốt thời gian hai thẻ này còn trên màn hình).
  - Thẻ đại học: dòng 2 "áp dụng tuyển sinh từ 2027" nằm đè lên viền dưới của thẻ, và nút 👍 che chữ "áp".
  - Thẻ AI, dữ liệu: nút ❤ che chữ "C", nên "Cùng danh mục ngành" thành "ùng danh mục ngành".
  - File: `crop_hoc-dai-hoc_187.8_card.png`, `frame_hoc-dai-hoc_185.70.png`, `frame_hoc-ai-du-lieu_191.50.png`, `sheet_17.png`.
- **N7. Tay cầm bút dừng ở góc dưới phải bảng, che đuôi dòng thực tập** (rải rác 134,5–182,4 s: 134,5, 140,6, 146–147, 152, 157,3, 160,9, 164–172 và 182,4 s). "…được hỏi không lương" thành "…không lư". Dòng này chứa số liệu "1/3 không lương". File: `sheet_12.png`–`sheet_15.png`, `frame_bac-moi_140.60.png`, `frame_bac-senior_157.30.png`, `frame_bac-tren-8_164.00.png`.
- **N8. Biểu đồ cột "Thời gian trong ngày làm việc" bị phóng theo giá trị lớn nhất** (≈35–38,5 s).
  - Cột 15% lấp khoảng 3/4 rãnh nền, trong khi rãnh nền gợi ý thang 100%.
  - Hook vừa vẽ cùng con số 15% thành một lát nhỏ trên vòng tròn. Học sinh có thể đọc cột này thành khoảng 75%.
  - Gợi ý: dùng thang 0–100%, hoặc bỏ rãnh nền.
  - File: `frame_nhin-lai_35.20.png`, `frame_nhin-lai_38.30.png`, `sheet_04.png`.
- **N9. Thẻ nguồn TopDev ở cảnh tu-hoc nửa trong suốt** (≈62,5–67 s). Con vịt vàng và ly trà sữa (cả ống hút) lộ qua phía sau chữ của nhãn số liệu. File: `frame_tu-hoc_63.90.png`, `frame_tu-hoc_66.80.png`, `sheet_06.png`.

### Có thì tốt

- **K1. Dải tiến độ sáng ô mới trễ khoảng 1,5–1,9 s.** Ô mới chỉ sáng sau khi thẻ "Phần N" đã rời đi:
  - 74,5–75,5 s vẫn sáng "1 Một ngày" dưới thẻ "Phần 2";
  - 120,7–122,0 s vẫn sáng "2";
  - 182,7–184,0 s vẫn sáng "3".

  Storyboard muốn ô mới sáng cùng lúc với lớp chữ. Nếu đây là chủ ý (thẻ bay vào dải), có thể bỏ qua. File: `sheet_07.png`, `sheet_11.png`, `sheet_16.png`.
- **K2. Hai khoảng lặng lời khoảng 2 s mà hình đứng yên và phụ đề tắt.** Nhạc nền vẫn chạy.
  - kho-khan-2: 83,78–86,04 s (2,26 s).
  - hoc-ai-du-lieu: 192,08–194,26 s (2,18 s).

  Các khoảng ≥2 s khác đều có một nhịp hình thay thế: thông báo ở cuoi-ngay, bong bóng đang gõ ở thuan-loi-4 và hai-huong, thẻ kết ở question.
- **K3. viet-code** (25,6–31,9 s): pill "Có AI gợi ý…" đè lên thanh tiêu đề trình soạn code, che một phần chữ "Trình soạn code". File: `sheet_03.png`.
- **K4. trao-doi** (43,0–43,4 s): anh Quân hiện ra ở mép phải và che cột dấu tích đúng lúc vừa đủ 8/8. Dòng "Đã sửa 8/8" vẫn đọc được. File: `frame_trao-doi_43.30.png`.
- **K5. Chữ chồng chữ thoáng qua khi crossfade, dưới 0,5 s:**
  - ≈33,0 s: danh sách chạy thử chồng với biểu đồ.
  - ≈46,0–46,5 s: các thẻ kanban chồng nhau khi đang kéo.
  - ≈169,5 s: thẻ vàng chồng với các biểu tượng.
  - ≈221,0 s: thanh kỹ năng chồng với thẻ.
- **K6. Nửa dưới khung trống** (navy trơn, khoảng 40% chiều cao) ở sang (15,6–20,2 s) và cuối tim-ra (59,9–60,8 s). Ở cảnh sang, chữ trong bong bóng hơi khác storyboard:
  - Chị Mai nói "Hôm nay: thử bản mới".
  - Thêm bong bóng "Minh: hôm nay làm trang đăng nhập", thay cho "Hôm nay: trang đăng nhập" trong storyboard.
  - "Vướng: chờ thiết kế" khớp storyboard.

  File: `sheet_02.png`, `zoom_58.9-60.7_10fps.png`.
- **K7. Chip "Dự án thật" bị cắt ở mép phải màn hình điện thoại** (201,6–219,4 s). Chữ vẫn đọc được, chỉ mất phần đuôi chip. File: `crop_ky-nang-1_205.0_top.png`.
- **K8. Dải tiến độ đè lên viền trên của điện thoại** ở phần 2 và phần 4.
- **K9. Màu chú giải trên vòng tròn ở hoc-cao-dang gần nhau:** "Đại học" (xanh ngọc) và "Cao đẳng" (xanh lá). File: `frame_hoc-cao-dang_197.90.png`.
- **K10. luu-y-luong hơi rối** (164,5–172,5 s). Storyboard muốn "mỗi lúc chỉ một khối chữ", nhưng:
  - thẻ vàng đè lên ô "Em họ";
  - ba biểu tượng và dòng ghi chú nằm trên bậc thang mờ mà các con số vẫn còn đọc được.

  File: `sheet_14.png`, `sheet_15.png`, `frame_luu-y-luong_172.50.png`.
- **K11. Nguồn luật hiện chậm ở cuoi-ngay.** Thẻ chính "Theo luật · Giờ làm bình thường: không quá 8 giờ/ngày" chưa ghi nguồn. Nguồn "Bộ luật Lao động 2019" chỉ xuất hiện khoảng 1,5 s sau, trên thẻ "Làm thêm". Pill "17:30 · Tắt máy" không có trong storyboard nhưng không gây hại.

## 1. Định dạng (ffprobe)

| Mục | Kỳ vọng | Thực tế | Kết quả |
|---|---|---|---|
| Video | 1080×1920 | h264 1080×1920 | Đạt |
| fps | 30 | 30/1 (6.984 khung) | Đạt |
| Thời lượng | 180–330 s (`series: mot-ngay`), lệch ≤0,1 s so với storyboard 232,8 s | 232,800 s | Đạt |
| Âm thanh | 1 luồng | 1 luồng aac 48 kHz stereo | Đạt |

## 2. Hook (0–3 s)

So với mục "The first second on screen" trong `hook-patterns.md`. File: `hook_0-3s_4fps.png`, `frame_hook_0.0.png`, `crop_hook_2.0_source.png`.

- **Khung 0 dựng đủ:** tiêu đề "Một ngày làm lập trình viên", màn hình code có vòng tròn xám và dấu "?", nhãn nguồn "Khảo sát lập trình viên Microsoft (Mỹ, 2019)", tay POV, bàn phím, ly cà phê bốc khói và phụ đề "Viết code cả ngày?". Không tối, không mờ dần từ đen. **Đạt.**
- **Điểm nhấn (lát 15%):** lát xanh ngọc bắt đầu bật ra ở 0,25 s. "15% thời gian" đọc rõ từ 0,5 s, là chi tiết tương phản cao nhất và đủ lớn cho màn hình điện thoại. **Đạt** (yêu cầu là trước 1,0 s).
- **Chữ trên màn hình:** tiêu đề có từ 0,0 s. **Đạt.**
- **Lời dẫn:** từ đầu tiên "Viết" bắt đầu ở 0,05 s (`audio_meta.json`, frame 1). **Đạt.**
- Có một SFX soft-pop ở 0,3 s, theo `audio_meta.json`; QA chưa nghe để xác nhận.

## 3. Kiểm tra hình ảnh theo từng cảnh

Đối chiếu từng cảnh với `onScreenText` và `visual` của storyboard. Mọi chữ tiếng Việt đã xem đều đúng dấu. Chữ trong code, file cấu hình và câu lệnh cố ý viết không dấu, đúng với ngữ cảnh. Các nhãn nguồn nhỏ (cỡ chữ khoảng 22–26 px) đọc được ở full-res; độ dễ đọc trên điện thoại thật cần người duyệt xác nhận.

| Cảnh | Thời gian (s) | Khung đã xem | Nhận xét |
|---|---|---|---|
| hook | 0–4 | `frame_hook_0.0`, `_2.00`, `_3.80` | Đạt (mục 2) |
| ban-do | 4–10,4 | `_7.20`, `_10.20` | Pill "Phần còn lại của ngày?" khớp. 4 giấy nhớ hiện ở 5,5/6,5/8,5/9,0 s rồi thu thành dải ở khoảng 10 s, ô 1 sáng. Ở 4,5 s tiêu đề cũ crossfade chồng lên pill (thoáng qua). |
| den-noi | 10,4–15,6 | `_13.00`, `_15.40` | Khớp: 3 tin nhắn, phiếu #42 "@minh", nhãn "Một ngày minh hoạ · mỗi nơi mỗi khác". |
| sang | 15,6–20,2 | `_17.90`, `_20.00` | Pill khớp, đồng hồ đếm 14:55 → 13:10. Xem K6. |
| doc-yeu-cau | 20,2–25,6 | `_22.90`, `_25.40` | Khớp: phiếu, dòng tô vàng, câu hỏi và trả lời "5 phút em nhé!". |
| viet-code | 25,6–31,9 | `_28.75`, `_31.70` | Khớp: gợi ý AI số 9, thẻ đỏ "Số điện thoại có 10 số mà!", sửa thành 10, "Đã sửa rồi mới nhận", nhãn 68,5% ITviec 2024. Xem K3. |
| nhin-lai | 31,9–38,5 | `_35.20`, `_38.30` | Khớp chữ: "1 lỗi · 3 đạt" → "Tất cả đạt", 4 thanh 15/14/15/10%, nhãn Microsoft. Xem N8 và K5. |
| trao-doi | 38,5–43,5 | `_41.00`, `_43.30` | Khớp: góp ý 0 → 8, "Đã sửa 1/8 … 8/8". Xem K4. |
| hop-nhom | 43,5–49,1 | `_46.30`, `_48.90` | Khớp: bảng 3 cột, thẻ được kéo, nhãn "Chị Mai · kiểm thử / tìm lỗi trước khi phát hành". Có chớp tối ở đầu cảnh (N1). |
| diem-nhan | 49,1–54,5 | `_51.80`, `_54.30` | Khớp: tin đỏ "Không đăng nhập được!", đồng hồ 16:00 → 16:30, nhật ký cuộn, đá tan dần. Có chớp tối ở đầu cảnh (N1). |
| tim-ra | 54,5–60,8 | `_57.65`, `_60.60` | Khớp chữ; "Đăng nhập thành công", Mai và Quân giơ ngón cái. Xem N1 (chớp trắng), N3, N4, K6. |
| tu-hoc | 60,8–67 | `_63.90`, `_66.80` | Khớp: trang tài liệu, đánh dấu dòng, nhãn "Hơn 60% … TopDev 2024". Xem N9. |
| cuoi-ngay | 67–74,1 | `_70.55`, `_73.90` | Khớp: ghi chú "Việc ngày mai", thẻ luật, thẻ "Làm thêm … Bộ luật Lao động 2019", thông báo của em họ. Xem K11. |
| kho-khan-1 | 74,1–80,6 | `_77.35`, `_80.40` | Khớp: thẻ "Phần 2", khó khăn 1/3, 55,6% ITviec 2024. Xem N1 và K1. |
| kho-khan-2 | 80,6–86 | `_83.30`, `_85.80` | Khớp: 47,2% ITviec 2024 và "Ít chỗ hơn … TopDev 2024". Xem K2. |
| kho-khan-3 | 86–93 | `_89.50`, `_92.80` | Khớp: 37,4% và 30,6% ITviec 2024, mặt lo lắng. |
| thuan-loi-1 | 93–98,7 | `_95.85`, `_98.50` | Khớp: cúp, "Lương trung bình cao nhất các ngành · TopCV 2025–2026", không có biểu đồ so sánh. |
| thuan-loi-2 | 98,7–105,5 | `_102.10`, `_105.30` | Khớp. |
| thuan-loi-3 | 105,5–112,9 | `_109.20`, `_112.70` | Khớp: 43,7%, 30,1% và 62,6% ITviec 2024. |
| thuan-loi-4 | 112,9–120,6 | `_116.75`, `_120.40` | Khớp: 49% và 27,9%, "Có người làm tự do", bong bóng đang gõ rồi "Lương thì sao ạ?". |
| luong-mo | 120,6–126,9 | `_123.75`, `_126.70` | Khớp: thẻ "Phần 3", "Bậc thang lương", "Trung vị = mức đứng giữa … ITviec 2025–2026". Xem N1 và K1. |
| bac-thuc-tap | 126,9–134,7 | `_130.80`, `_134.50` | **B1:** thiếu nhãn nguồn "TopCV, ITviec 2024–2025". Dòng "Việc từng bậc: theo blog TopDev, ITviec, GitLab · mỗi công ty mỗi khác" có hiện. |
| bac-moi | 134,7–140,8 | `_137.75`, `_140.60` | Khớp: "~12 triệu", nhãn chân bảng ITviec 2025–2026, tên bậc theo TopDev 2024. Xem N7. |
| bac-junior | 140,8–146,5 | `_143.65`, `_146.30` | Khớp: "~25 triệu". Xem N7. |
| bac-middle | 146,5–152,1 | `_149.30`, `_151.90` | Khớp: "~30 triệu". Xem N7. |
| bac-senior | 152,1–157,5 | `_154.80`, `_157.30` | Khớp: "~40 triệu". Xem N7. |
| bac-tren-8 | 157,5–164,2 | `_160.85`, `_164.00` | Khớp: "~55 triệu", "số năm không quyết định tất cả". Xem N7. |
| luu-y-luong | 164,2–172,7 | `_168.45`, `_172.50` | Khớp: "~12 triệu … ITviec 2025–2026 · ~5 triệu … TopCV 2024–2025", 3 biểu tượng, dòng ghi chú. Xem K10 và N2. |
| hai-huong | 172,7–182,6 | `_177.65`, `_182.40` | Khớp: 2 nhánh không ghi lương, tên chức danh, "Đổi hướng được". Xem N5. |
| hoc-dai-hoc | 182,6–188,8 | `_185.70`, `_188.60` | Khớp: 4 ngành, nhãn Bộ GD&ĐT 2027, không có tên trường. Xem N1 (chớp tối ở đầu cảnh) và N6. |
| hoc-ai-du-lieu | 188,8–194,2 | `_191.50`, `_194.00` | Khớp. Xem N6 và K2. |
| hoc-cao-dang | 194,2–201,6 | `_197.90`, `_201.40` | Khớp: thẻ "Cao đẳng, trung cấp · Lập trình máy tính", vòng tròn 52/22/26% TopDev 2024, "Thông tư 77/2026". Xem K9. |
| ky-nang-1 | 201,6–207,4 | `_204.50`, `_207.20` | Khớp: 40,3% ITviec 2024. Xem K7. |
| ky-nang-2 | 207,4–212,8 | `_210.10`, `_212.60` | Khớp. |
| ky-nang-3 | 212,8–219,4 | `_216.10`, `_219.20` | Khớp: "Dự án thật", 43%. |
| bat-dau | 219,4–225,4 | `_222.40`, `_225.20` | Khớp: "Tiếng Anh + 1 dự án nhỏ", "Lớp 9A1 · Giới thiệu", 73,1% ITviec 2024, "Nhớ xin phép…". |
| question | 225,4–232,8 | `_229.10`, `_232.60` | Khớp: "Em cảm ơn ạ! Còn nghề khác thì sao?", thẻ câu hỏi lớn giữ tới hết video. |

**Nhịp hình.** Không có đoạn nào quá 8 s mà hình không đổi. Các đoạn tĩnh dài nhất:
- hoc-cao-dang 196,5–201,5 s, khoảng 5 s, chỉ có phụ đề đổi;
- question 228–232,8 s, khoảng 4,8 s, là thẻ kết;
- hai-huong 176,5–180,5 s, khoảng 4 s.

Phần 2 (74,1–120,6 s, 46,5 s) giữ nguyên một bố cục điện thoại và khung chat. Cứ 5–7 s có thẻ mới, nên vẫn đúng quy tắc, nhưng cảm giác có đơn điệu không thì cần người duyệt đánh giá.

**Gợi ý từ công cụ tự động** (tham khảo, không phải kết luận):
- blackdetect (d=0,1): không phát hiện gì. Các chớp tối ở N1 có độ sáng khoảng 40/255, cao hơn ngưỡng đen.
- freezedetect (n=0,001, d=2 và n=0,003, d=4): không phát hiện gì.

**Phụ đề.**
- Chữ trong `caption_groups.json` khớp `narration` ở cả 37/37 cảnh.
- Phụ đề hiển thị đã soát ngẫu nhiên, đúng dấu (ví dụ `crop_nhin-lai_32.6_caption.png`).
- Không thấy phụ đề che nội dung quan trọng.
- Dải phụ đề nằm ở y≈1700–1800 px (`--cap-band-top: 1600px`), trùng vùng TikTok và Shorts đặt tên kênh và mô tả. Cần xem thử trên điện thoại.

## 4. Âm thanh

| Mục | Kết quả |
|---|---|
| Độ to tích hợp | **−17,4 LUFS** (LRA 2,4 LU) |
| True peak | **−1,6 dBTP**, không clipping |
| Khoảng lặng ≥1 s ở −40 dB | Không có |
| Khoảng lặng ≥0,8 s ở −30 dB | Không có (nhạc nền chạy liên tục) |
| Cuối video | Từ cuối cùng kết thúc ở 230,22 s. 0,2 s cuối có RMS −47 dB, peak −31 dBFS, chỉ còn đuôi nhạc. **Lời dẫn không bị cắt.** |

- −17,4 LUFS thấp hơn mức tham chiếu thường gặp −14 LUFS khoảng 3 dB. Không phải lỗi, nhưng video sẽ nghe nhỏ hơn video khác trên nền tảng (YouTube không tự tăng âm lượng). Người duyệt quyết định.
- Khoảng nghỉ lời dẫn trên 1 s, tính từ thời gian từng từ trong `audio_meta.json`. Nhạc vẫn chạy trong các khoảng này nên không phải im lặng:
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
- Không có khoảng nghỉ nào trên 0,6 s nằm giữa một câu.

## 5. Cần người duyệt kiểm tra (QA không tự đánh giá được)

- [ ] Phát âm TTS tiếng Việt, đặc biệt số liệu, phần trăm, "ITviec", "TopCV", "TopDev", "AI", "back-end".
- [ ] Cân bằng nhạc nền với lời dẫn trong cả 3 phút 53 giây, và việc chọn để −17,4 LUFS hay nâng lên.
- [ ] SFX có khớp hành động không: pop ở 0,3 s, tiếng ghế xoay, gõ phím, thông báo, chuông thành công, tiếng bút dạ.
- [ ] Chớp trắng ở 54,53 s và các chớp tối ở N1 trông thế nào khi xem ở tốc độ thật.
- [ ] Trên điện thoại thật: nhãn nguồn nhỏ (22–26 px) có đọc kịp không. Dải tiến độ và tiêu đề hook (y≈100–170 px), cùng dải phụ đề (y≈1700–1800 px), có bị giao diện TikTok/Shorts che không.
- [ ] Phần 2 dài 46,5 s cùng một bố cục điện thoại: nhịp có bị đều quá không.
- [ ] Cảm nhận chung và độ dài 3 phút 53 giây.

## 6. Danh sách file

Tất cả nằm trong `C:\majors-video\content\it\mot-ngay-lap-trinh-vien\qa\mot-ngay-lap-trinh-vien-20261029-2\`:
- `sheet_01.png` … `sheet_20.png`: 2 khung/s, 24 khung mỗi sheet, `sheet_NN` bắt đầu ở (NN−1)×12 s.
- `hook_0-3s_4fps.png`, `frame_hook_0.0.png`.
- `frame_<sceneId>_<t>.png`: 74 khung full-res, giữa cảnh và 0,2 s trước ranh giới, cho cả 37 cảnh.
- `cut_54.40_30fps.png`, `cut_120.47_30fps.png`, `cut_172.57_30fps.png`, `cut_182.47_30fps.png`, `zoom_48.7-49.9_10fps.png`, `zoom_58.9-60.7_10fps.png`: các điểm cắt.
- `crop_*.png`: 8 ảnh cắt full-res làm bằng chứng cho B1, N3, N6, K7, phụ đề và nhãn nhỏ.
