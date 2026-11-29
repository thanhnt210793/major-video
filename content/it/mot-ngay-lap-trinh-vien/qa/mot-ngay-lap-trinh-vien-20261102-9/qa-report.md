# QA render: mot-ngay-lap-trinh-vien-20261102-9

- **Bản render:** `C:\majors-video\videos\it\mot-ngay-lap-trinh-vien\renders\mot-ngay-lap-trinh-vien-20261102-9.mp4` (174,4 MB, tạo lúc 2026-11-02 11:48)
- **Storyboard:** `C:\majors-video\content\it\mot-ngay-lap-trinh-vien\storyboard.json` (sửa lần cuối 2026-10-29 15:16, 39 cảnh, 253,8 s, `"series": "mot-ngay"`)
- **So với:** báo cáo PASS gần nhất là render 3, `C:\majors-video\content\it\mot-ngay-lap-trinh-vien\qa\mot-ngay-lap-trinh-vien-20261029-3\qa-report.md`. Render 6 (bản viết lại số liệu 2026) chưa có báo cáo QA riêng. Vì vậy với mỗi lỗi dưới đây, QA ghi rõ lỗi đã có ở render 6 hay mới xuất hiện ở render 9.
- **Thời điểm QA:** 2026-11-02 12:46 (+07)
- **Cách kiểm tra:**
  - ffprobe.
  - 22 contact sheet, 2 khung/s, phủ hết 253,8 s, đã xem hết. `sheet_NN` bắt đầu ở (NN−1)×12 s. Mỗi ô lệch tối đa ±0,25 s.
  - Hook: dải 0–3 s 4 khung/s và khung full-res ở 0,0 s.
  - 78 khung full-res ở giữa cảnh và 0,2 s trước ranh giới của cả 39 cảnh, đã xem hết.
  - Ở 6 cut có chớp mắt, 4 crossfade và các cut 63,5, 168,0, 193,9, 240,4 s: dải 10 khung/s và khung liền nhau ở 30 khung/s.
  - Ảnh phóng to cho các vùng tay/cánh tay/con trỏ che nội dung, chữ trên điện thoại và nhãn bị sát mép.
  - Độ sáng trung bình (YAVG) và độ chênh giữa hai khung liền nhau, đo trên cả 7.614 khung. Dùng để tìm chớp, giật và đoạn đứng hình. Các điểm đáng ngờ được so với render 6.
  - blackdetect (d=0,1 theo quy trình và d=0 để bắt chớp mắt), freezedetect.
  - Âm thanh: ebur128 có true peak, silencedetect ở −40 dB/1 s và −30 dB/0,8 s, astats ở 0,2 s cuối, md5 luồng âm thanh so với render 6.
  - Khoảng nghỉ lời dẫn tính từ `audio_meta.json`. So `caption_groups.json` với `narration`. `validate-storyboard.mjs --strict`.

## Kết luận: **PASS** (không có lỗi chặn)

- Định dạng, hook, phụ đề, chữ tiếng Việt và âm thanh đều đạt.
- Không có chữ bị cắt hay sai dấu.
- Lớp góc nhìn thứ nhất mới không che dòng đang được đọc.
- Cả 6 lần chớp mắt đều sạch: tối đúng 2 khung, đen đều, mí không hở. Ngoài 6 lần đó không có khung tối nào khác.
- Ba lỗi "nên sửa" của render 3 đã hết (mục 1).

Còn 4 lỗi nên sửa:
- **S1.** Chớp mắt ở 34,6 s mở ra cảnh cũ, đã bị "tua lại" về trạng thái đầu, chứ không phải cảnh mới.
- **S2.** Cut 168,0 s: bảng trắng giật trong 1 khung.
- **S3.** Chữ số liệu trên điện thoại đã nhỏ khoảng 10%, giờ ở mức sát ngưỡng đọc được trên điện thoại.
- **S4.** kho-khan-2: khoảng 9,4 s gần như không có gì đổi.

**Lưu ý cho cổng xuất bản (không phải lỗi render):** `storyboard.json` đang ở `"status": "draft"`. Validator `--strict` báo OK. Cần người duyệt phê duyệt lại sau bản viết lại 2026 trước khi đăng.

## 1. Xác nhận các lỗi cũ (render 3) và các thay đổi có chủ đích của render 9

| Mục | Kết quả | Bằng chứng |
|---|---|---|
| S1 r3 (5 chớp tối ngoài ý muốn ở điểm cắt) | **Đã hết.** blackdetect d=0 chỉ thấy 6 đoạn tối, mỗi đoạn đúng 2 khung (0,067 s): 29,200, 34,600, 40,900, 47,500, 76,000 và 83,100 s. Đó chính là 6 lần chớp mắt có chủ đích. Không còn khung tối nào khác. | `blinks_6cuts_c-0.1_c+0.13_c+0.23_c+0.4_c+0.6.png` |
| S2 r3 (tay úp mặt che dấu cách bị khoanh) | **Đã sửa.** Vòng đỏ và ô dấu cách đọc được trong 65,0–66,4 s, trùng lúc lời dẫn nói "dấu cách thừa" (65,30–66,03 s). Hai bàn tay chỉ che trong 66,5–66,9 s, khi lời dẫn đọc "trong file cấu hình". Vòng đỏ hiện lại 67,0–67,3 s, trước "Xoá đi". | `zoom_tim-ra_64.6-68.2_5fps.png` |
| S3 r3 (cut luu-y-luong → hai-huong giật) | **Không còn cut này**, vì đã chèn gioi-do-1 và gioi-do-2 vào giữa. Cut 177,4 và 193,9 s mượt (độ chênh ≤4,4). Nhưng có một cú giật tương tự ở 168,0 s, xem S2. | `cut_193.9_10fps.png` |
| K-a r3 (pill cũ chồng pill mới) | **Vẫn còn**, xem K2. | — |
| K-b r3 (sang có 3 bong bóng, 2 cái cùng "Hôm nay:") | **Không đổi.** | `frame_sang_26.90.png` |
| K-c r3 (tay cầm bút dừng trên bảng ở hai-huong) | **Đã hết.** Cánh tay rời khung giữa các nét. Từ 200,5 s đến hết cảnh không còn tay trên bảng. | `sheet_17.png` |
| K8 r3 (dải tiến độ đè viền trên điện thoại) | **Đã hết.** Điện thoại nhỏ lại nên dải tiến độ cách đỉnh máy khoảng 40 px. | `pacing_kho-khan-2_91.0-100.1.png` |
| Chớp mắt có chủ đích (29,2, 34,6, 40,9, 47,5, 76,0, 83,1 s) | **Đạt.** Mỗi lần có 2 khung nhắm (c−0,067 và c−0,033 s), 2 khung đen hoàn toàn và đều (YMIN = YMAX = 23, mí không hở), rồi mở ra trong khoảng 0,1 s. Độ sáng về khoảng 90% ở c+0,13 s, nhanh hơn mức "~0,25 s" trong brief. Phần tối kéo dài 0,067 s, dưới ngưỡng 0,2 s. **Ghi chú:** ở 47,5 s cũng có 2 khung nhắm mắt (47,433→47,467 s, độ sáng 48→32) như các lần khác, chứ không phải "chỉ có mở mắt" như brief viết. Không phải lỗi. | `blinks_6cuts_…png`, `cut_<t>_10fps.png` |
| Bốn crossfade (52,5, 58,1, 129,7, 204,5 s) | **Đạt, không giật.** Chuyển trong 0,17–0,3 s (52,6–52,9, 58,17–58,33, 129,83–130,0, 204,67–204,77 s). Vẫn có chữ chồng thoáng qua khi crossfade (K2) và một khung ngả đỏ ở 58,367 s (K3). | `crossfade_<t>_10fps.png`, `crossfade_58.1_frames.png` |
| Cánh tay, con trỏ, ly cà phê, tay đồng nghiệp (cảnh 1–14) | Có mặt đúng cảnh: ly ở 19,8–21,6 s, tay đặt lên vai ở ≈24,8–25,6 s, con trỏ ở den-noi, doc-yeu-cau, viet-code, nhin-lai và tu-hoc, tay trái với lấy điện thoại ở ≈82,5–83,1 s. Hai chỗ đè nhẹ, xem K4 và K5. | `zoom_den-noi_…`, `zoom_sang_24.6-29.2_4fps.png`, `blinks_6cuts_…png` (hàng 6) |
| Cánh tay viết bảng (cảnh 21–31) | **Đạt.** Đầu bút luôn ở cuối nét đang viết. Cánh tay đi từ góc dưới phải nên chỉ che các bậc phía dưới, đã đọc xong. Không lúc nào nó che dòng đang được đọc. Khi lời dẫn nói "82" (180,94–181,34 s), đầu bút chạm chữ "u" của "82 triệu", số vẫn đọc rõ. | `zoom_bac-moi_142.8-146.0_5fps.png`, `zoom_bac-tren-8_163.4-168.0_4fps.png`, `zoom_gioi-do-1_180.2-181.8_5fps.png`, `zoom_luong-mo_132.4-136.0_dinh-nghia_5fps.png` |
| Điện thoại nghiêng ~2,5°, hai tay cầm (cảnh 15–20, 32–39) | Ngón tay chỉ đè lên viền máy, không đè lên thẻ. Bong bóng "đang gõ" của em họ bị ngón cái trái che một phần ở 128,3 s, đọc đủ từ 128,9 s. Chữ nhỏ đi, xem S3. | `crop_thuan-loi-3_128.3-129.5_bubble.png`, `crop_kho-khan-3_107.6-108.3_emoji-thumb.png` |

## 2. Lỗi theo mức độ

### Lỗi chặn

Không có.

### Nên sửa

- **S1. Chớp mắt ở 34,6 s (doc-yeu-cau → viet-code) mở ra cảnh cũ, đã bị tua về trạng thái đầu.**
  - Ở 34,50 s (trước chớp), phiếu việc đã có câu trả lời: dòng "Mã hết hạn sau 5 phút" được tô, có hai bong bóng "Mã hết hạn sau mấy phút ạ?" và "5 phút em nhé!".
  - Sau khi mở mắt, từ 34,667 đến khoảng 34,833 s, người xem thấy lại đúng phiếu việc đó nhưng ở trạng thái đầu cảnh. Hai bong bóng biến mất, dòng chữ trở về "Mã hết hạn sau … phút?", đồng hồ 9:30.
  - Sau đó mới crossfade sang trình soạn code (34,83–35,0 s). Vậy là chớp mắt không đáp xuống cảnh mới, và câu trả lời vừa có lại như bị xoá.
  - Năm lần chớp còn lại đều mở thẳng vào cảnh mới.
  - Render 6 đã có lỗi tua lại này ở 34,667 s, khi chưa có chớp mắt.
  - Gợi ý: cho viet-code mở mắt thẳng vào trình soạn code và bỏ crossfade nội bộ từ phiếu việc, hoặc giữ phiếu việc ở trạng thái cuối.
  - File: `cut_34.6_blink_state-rewind.png` (34,50 / 34,73 / 34,83 / 35,00 s), `blink_34.6_30fps_rewind.png`, `blinks_6cuts_…png` (hàng 2).
- **S2. Cut 168,0 s (bac-tren-8 → luu-y-luong): bảng trắng giật trong 1 khung.**
  - Từ 167,967 sang 168,000 s, cả bảng thu nhỏ khoảng 3%. Mép trên đứng yên ở y=111, mép dưới lùi từ 1352 lên 1318 px, mép phải lùi từ 928 về 893 px.
  - Cùng lúc, dòng "số năm không quyết định tất cả" đổi từ màu hổ phách sang xám.
  - Độ chênh khung là 28,5, lớn nhất cả video nếu không tính chớp mắt (các khung xung quanh ≈1–2).
  - Render 6 có y hệt (độ chênh 30,6).
  - Gợi ý: cho bảng thu nhỏ dần trong khoảng 0,4 s (1 đơn vị thời gian của `motion`), hoặc cho luu-y-luong bắt đầu đúng ở tỉ lệ cuối của bac-tren-8.
  - File: `cut_168.0_4frames.png`, `cut_168.0_10fps.png`.
- **S3. Chữ số liệu trên điện thoại giờ sát ngưỡng đọc được trên điện thoại.**
  - Không chữ nào bị cắt, mọi dấu đều đúng.
  - Nhưng sau khi thu nhỏ khoảng 10% (bề rộng dòng "Tin tuyển dụng IT cần kỹ năng AI:" từ ≈512 xuống ≈460 px, tỉ lệ 0,90), cỡ chữ ước lượng trên khung 1080 px là:
    - dòng nội dung và số liệu: khoảng 27–28 px (render 6 khoảng 30–31 px);
    - dòng nguồn ("Saramin Vietnam (TopDev)", "TopCV 2025–2026"): khoảng 21–22 px;
    - tiêu đề thẻ: khoảng 38 px.
  - Các con số lời dẫn đọc lên đang ở cỡ chữ nội dung, trong một chiếc điện thoại vừa nghiêng vừa lắc:
    - "+94,4%" (83,1–90,1 s);
    - "+2,58% / +21,3%" (90,1–100,2 s);
    - "30%" (120,2–129,7 s);
    - "77,4% / 13,4% / 11,3%" (216,1–224,1 s).
  - Phụ đề vẫn đọc số, nên đây không phải lỗi chặn.
  - Gợi ý: phóng to riêng dòng số liệu lên khoảng 34–40 px, không cần phóng cả thẻ. Kiểm tra lại trên điện thoại thật (mục 5).
  - File: `cmp_kho-khan-1_86.6_phone-text_r6-vs-r9.png` (trái render 6, phải render 9), `crop_kho-khan-1_86.6_phone-text.png`, `crop_hoc-cao-dang_220.1_phone-text.png`.
- **S4. Nhịp hình: kho-khan-2 gần như đứng yên khoảng 9,4 s (91,0–100,4 s).**
  - Thẻ "Cạnh tranh cao" vào ở khoảng 90,5 s. Sau đó chỉ có:
    - một hình người nhỏ màu xanh ngọc nhích dần trong hàng;
    - một biểu tượng cảm xúc nhỏ ở góc thẻ (khoảng 93 s);
    - nhịp lắc của tay cầm máy.
  - Không có thẻ mới, không có thay đổi trạng thái giao diện. Thẻ kho-khan-3 chỉ trượt vào ở khoảng 100,4 s.
  - Đoạn này vượt quy tắc "5–8 s phải có gì đó đổi rõ" trong `assets/style.json` → `motion.rules`.
  - Đã có từ render 6, vì cảnh này thuộc bản viết lại 2026, sau QA render 3.
  - Gợi ý: làm sáng "+2,58%" khi lời dẫn đọc "2,6%" (khoảng 96,5 s) và "+21,3%" khi đọc "21%" (khoảng 98 s), không dùng overshoot. Hoặc đẩy máy quay nhẹ vào thẻ.
  - File: `pacing_kho-khan-2_91.0-100.1.png`, `pacing_kho-khan-2_90.5-99.5_1fps.png`, `sheet_08.png`, `sheet_09.png`.

### Có thì tốt

- **K1. Bảng giật nhẹ khi sang bậc mới.**
  - Ở cut + 0,133 s của mỗi bậc (140,733, 146,833, 152,533, 158,133 và 163,533 s), cả bảng nhảy xuống khoảng 9 px trong 1 khung (đo ở 158,13 s: mép trên 257→266 px). Độ chênh khung 5–11, các khung xung quanh ≈1.
  - Render 6 cũng có, cùng vị trí.
  - File: `cut_158.0_rung-jump_diff.png` (trước / sau / hiệu), `cut_163.4_arm_4frames.png`.
- **K2. Pill và nhãn bước của cảnh cũ còn hiện 0,1–0,3 s đè lên cảnh mới.**
  - Xảy ra sau mỗi lần mở mắt (29,3, 34,7, 41,0, 47,6 và 76,1 s) và ở cut thường 63,5 s. Ở đó "16:00 · Lỗi gấp!" còn nằm trên file cấu hình tới khoảng 63,6–64,5 s.
  - Crossfade 58,1 s và 204,5 s cũng có chữ chồng thoáng qua.
  - Đây là phần còn lại của K-a và K5 của render 3.
  - File: `blinks_6cuts_…png`, `cut_63.5_4frames.png`, `crossfade_58.1_frames.png`.
- **K3. Hai cú loé 1 khung**, có lẽ là có chủ đích, đều giống y render 6:
  - 63,533 s loé trắng (độ sáng +25) khi vào tim-ra, đi cùng SFX "record-scratch";
  - 58,367 s cả khung ngả đỏ khi cảnh báo "Không đăng nhập được!" bật lên.
  - Nếu muốn đúng "không glitch" trong `motion.transitions` thì làm dịu hai cú này.
  - File: `cut_63.5_4frames.png`, `crossfade_58.1_frames.png`.
- **K4. Ly cà phê và bàn tay phải (den-noi, 19,8–21,4 s) được vẽ đè lên viên phụ đề.**
  - Chúng che đầu phải của viên phụ đề. Chữ vẫn đọc đủ: "Tám giờ hai lăm.", "Chưa code vội,".
  - Lớp phụ đề nên nằm trên cùng.
  - File: `zoom_den-noi_19.4-22.2_mug-caption_5fps.png`, `crop_den-noi_23.3-cursor_21.0-mug.png`.
- **K5. Con trỏ đè lên chữ đang được nói tới.** Đọc được nhờ ngữ cảnh. Nên dời điểm dừng con trỏ ra khỏi chữ khoảng 40 px.
  - 23,0–24,2 s: con trỏ và vòng click nằm trên chữ "số" trong "Thêm đăng nhập bằng số điện thoại".
  - 31,0–32,0 s: con trỏ nằm trên chữ "sau" trong "Mã hết hạn sau … phút?".
  - File: `zoom_den-noi_22.4-24.6_cursor-ticket_5fps.png`, `zoom_doc-yeu-cau_30.6-33.0_cursor-line_5fps.png`.
- **K6. Hai khoảng lặng kèm hình đứng yên khoảng 2 s** (cùng loại K2 của render 3):
  - 213,98–216,16 s (hết hoc-ai-du-lieu, thẻ cao đẳng trượt vào ở khoảng 216,5 s);
  - 238,26–240,46 s (hết ky-nang-3).
  - Hai khoảng 81,14–83,16 và 202,42–204,54 s thì đã có cảnh tắt máy, tin nhắn, chớp mắt và thẻ "Phần 4" lấp vào.
- **K7. "82 triệu" và dòng nguồn Navigos chạm sát mép phải bảng** (181,0–186,5 s), không còn lề. Render 6 cũng vậy. File: `crop_gioi-do-1_183.5_bar-labels.png`.
- **K8. Kính lúp ở thuan-loi-2 bị khung hình minh hoạ cắt mất nửa bên trái** (113,4–120,2 s). Render 6 cũng vậy. File: `crop_thuan-loi-2_116.8-118.5_magnifier_r6-vs-r9.png`.
- **K9. Một chấm đỏ khoảng 4 px trên bảng trắng còn trống** (khoảng 129,9–133 s, gần x≈650, y≈1080). Có lẽ là đầu nét SVG dài 0. Render 6 cũng có. File: `crop_luong-mo_130.2-133.0_red-dot_x2.png`.

## 3. Định dạng, hook, phụ đề, chữ, nhịp hình

| Mục | Kỳ vọng | Thực tế | Kết quả |
|---|---|---|---|
| Video | 1080×1920 | h264 1080×1920 | Đạt |
| fps | 30 | 30/1, 7.614 khung | Đạt |
| Thời lượng | 180–330 s, lệch ≤0,1 s so với 253,8 s | 253,800 s | Đạt |
| Âm thanh | 1 luồng | 1 luồng aac 48 kHz stereo | Đạt |

- **Hook (0–3 s): Đạt.**
  - Khung 0 dựng đủ, không tối, không mờ dần: bàn, hai tay trên bàn phím, màn hình, ly bốc khói, tiêu đề, vòng tròn xám có dấu "?" và nhãn nguồn.
  - Lát 15% bật ra ở 0,25 s. "15% thời gian" đọc rõ từ 0,5 s ở cỡ chữ lớn.
  - Tiêu đề "Một ngày làm lập trình viên" có từ 0,0 s.
  - Từ đầu tiên "Viết" bắt đầu ở 0,05 s.
  - File: `hook_0-3s_4fps.png`, `frame_hook_0.00.png`.
- **Phụ đề:**
  - `caption_groups.json` khớp `narration` ở cả 39/39 cảnh.
  - File phụ đề ghi lúc 11:35, trước bản render (11:48).
  - Phụ đề trong mọi khung đã xem đều đúng chữ và đúng dấu.
- **Chữ trên màn hình:** mọi `onScreenText` đều có mặt. Mọi chữ tiếng Việt đã xem ở full-res đều đúng dấu. Mã nguồn và tên file cố ý viết không dấu.
  - Nhãn thanh ở hoc-cao-dang ghi "Chuyển ngành", storyboard ghi "Chuyển từ ngành khác". Đây là cách rút gọn, nghĩa không đổi.
- **Nhịp hình:** ngoài S4 không có đoạn nào quá 8 s mà không có gì đổi.
  - Bốn đoạn có độ chênh khung thấp đã được xem lại:
    - 10,6–18,6 s: các bước vòng đời hiện lần lượt;
    - 180,8–195,0 s: thanh 23–82, hai cái thang, dấu tick, rồi tới hai-huong;
    - 216,8–225,3 s: thẻ đứng yên khoảng 7 s rồi thanh kỹ năng hiện ở khoảng 224 s.
  - Cả ba đoạn này đều đạt.
- **Công cụ tự động:**
  - blackdetect (d=0,1) và freezedetect không phát hiện gì.
  - blackdetect d=0 chỉ thấy 6 lần chớp mắt.
  - Độ sáng chỉ có các bước nhảy đã giải thích: chớp mắt, loé K3, màn hình tắt ở 77,4–77,6 s (có chủ đích, "tắt máy"), các crossfade và S2.

### Nhận xét từng cảnh

Khung ở giữa và cuối mỗi cảnh: `frame_<sceneId>_<t>.png`, t = start + duration/2 và end − 0,2 s.

| # | Cảnh | Thời gian | Nhận xét |
|---|---|---|---|
| 1 | hook | 0–4 | Đạt (mục 3). |
| 2 | ban-do | 4–10,4 | Bốn giấy nhớ bật lên theo lời đọc rồi thu thành dải tiến độ. Đạt. |
| 3 | vong-doi | 10,4–19,4 | Vòng bảy bước đúng dấu, nhãn IBM có mặt, cuối cảnh thu thành nhãn bước. Đạt (`crop_vong-doi_17.3_7-buoc.png`). |
| 4 | den-noi | 19,4–24,6 | Chat #nhóm-web, phiếu việc @minh. K4 (ly đè phụ đề), K5 (con trỏ). |
| 5 | sang | 24,6–29,2 | Xoay ghế, tay đồng nghiệp đặt lên vai (không che chữ), đồng hồ đếm ngược. K-b không đổi. |
| 6 | doc-yeu-cau | 29,2–34,6 | Mở mắt sạch. Dòng tô vàng, hỏi đáp với anh Huy. K5. |
| 7 | viet-code | 34,6–40,9 | **S1** ở đầu cảnh. Gợi ý AI, nhãn 93%, "Đã sửa rồi mới nhận". |
| 8 | nhin-lai | 40,9–47,5 | Mở mắt sạch. 1 lỗi · 3 đạt → tất cả đạt. Bốn thanh 15/14/15/10% và nguồn có mặt. Đạt. |
| 9 | trao-doi | 47,5–52,5 | 8 góp ý → 8 dấu tích, anh Quân giơ ngón cái. Đạt. |
| 10 | hop-nhom | 52,5–58,1 | Crossfade sạch. Thẻ việc được kéo, nhãn "Chị Mai · kiểm thử". Đạt. |
| 11 | diem-nhan | 58,1–63,5 | K3 (khung đỏ ở 58,367 s). Đồng hồ 16:00→16:30, nhật ký lỗi. Đạt. |
| 12 | tim-ra | 63,5–69,8 | K3 (loé ở 63,533 s), K2 (pill cũ). Dấu cách đọc được đúng lúc lời dẫn nói tới (S2 r3 đã sửa). |
| 13 | tu-hoc | 69,8–76,0 | Trang tài liệu, con trỏ kéo đọc, thẻ 55,6%. Đạt. |
| 14 | cuoi-ngay | 76,0–83,1 | Mở mắt sạch. Ghi chú, tắt màn hình, thẻ luật, thông báo của em họ, tay trái với điện thoại. Đạt. |
| 15 | kho-khan-1 | 83,1–90,1 | Thẻ "Phần 2", thẻ chip AI. S3. |
| 16 | kho-khan-2 | 90,1–100,2 | **S4**, S3. |
| 17 | kho-khan-3 | 100,2–108,0 | Khối code, nguồn ITviec 2025, biểu tượng ngạc nhiên không bị ngón cái che. Đạt. |
| 18 | thuan-loi-1 | 108–113,4 | Thẻ cúp. Đạt. |
| 19 | thuan-loi-2 | 113,4–120,2 | K8. |
| 20 | thuan-loi-3 | 120,2–129,7 | Các cột, "30%", bong bóng "Lương cụ thể bao nhiêu ạ?". Đạt. |
| 21 | luong-mo | 129,7–136,0 | Crossfade sạch, thẻ "Phần 3", định nghĩa trung vị được viết ra. K9. |
| 22–27 | bac-thuc-tap … bac-tren-8 | 136–168 | Mỗi bậc viết đúng lúc được đọc, tay không che dòng đang đọc. K1 (giật 9 px ở đầu mỗi bậc). Ở 164,0–166,5 s cánh tay đè lên các bậc 5–8 năm và 3–4 năm, nhưng lúc đó lời dẫn đang nói về "Trên 8 năm", nên chấp nhận được. |
| 28 | luu-y-luong | 168–177,4 | **S2** ở đầu cảnh. Thẻ vàng hai con số, ba biểu tượng, dòng ghi chú. Đạt. |
| 29 | gioi-do-1 | 177,4–186,5 | Thanh 23–82 kẻ đúng lúc được đọc. K7. |
| 30 | gioi-do-2 | 186,5–193,9 | Hai cái thang, thẻ "3 năm", dấu tick "Giải quyết vấn đề" ở khoảng 192 s. Đạt. |
| 31 | hai-huong | 193,9–204,5 | Hai nhánh, "Đổi hướng được", bong bóng đang gõ. Đạt. |
| 32 | hoc-dai-hoc | 204,5–210,7 | Crossfade sạch, thẻ "Phần 4", bốn ngành, nhãn danh mục 2027. Đạt. |
| 33 | hoc-ai-du-lieu | 210,7–216,1 | Đạt. |
| 34 | hoc-cao-dang | 216,1–224,1 | Thanh 77,4/13,4/11,3%, "Tên ngành: Thông tư 77/2026". S3. |
| 35–37 | ky-nang-1 … 3 | 224,1–240,4 | Thanh kỹ năng nằm gọn trong màn hình máy (`crop_ky-nang-3_238.0_skill-chips.png`). K6. |
| 38 | bat-dau | 240,4–246,4 | Biểu tượng mắt sáng, phác trang web, dòng nhắc xin phép. Đạt. |
| 39 | question | 246,4–253,8 | Thẻ câu hỏi đọc rõ tới khung cuối. Đạt. |

Bàn tay, thiết bị và bảng màu nhất quán trong từng bối cảnh: tay áo navy viền xanh ngọc ở văn phòng và bảng trắng, cùng một tông da ở cảnh điện thoại. Không còn chữ giữ chỗ hay nội dung debug.

## 4. Âm thanh

Luồng âm thanh giống render 6 từng mẫu: md5 PCM `7ed7d97b9afdeac847341c294aac302e` ở cả hai bản.

| Mục | Kết quả |
|---|---|
| Độ to tích hợp | **−16,4 LUFS**, LRA 2,1 LU |
| True peak | **−1,6 dBTP**, không clipping |
| Khoảng lặng ≥1 s ở −40 dB | Không có |
| Khoảng lặng ≥0,8 s ở −30 dB | Không có (nhạc nền chạy liên tục) |
| Cuối video | Từ cuối "nhé!" kết thúc ở 251,22 s. 0,2 s cuối có RMS −46,5 dB, peak −31 dBFS, chỉ còn đuôi nhạc. Lời dẫn không bị cắt. |

Các khoảng nghỉ lời dẫn trên 1 s, theo `audio_meta.json`. Nhạc nền phủ hết các khoảng này.
- 9,18–10,46 s (1,28 s)
- 18,00–19,45 s (1,45 s)
- 28,24–29,29 s (1,05 s)
- 68,18–69,84 s (1,66 s)
- 81,14–83,16 s (2,02 s)
- 106,40–108,04 s (1,64 s)
- 127,86–129,75 s (1,89 s)
- 139,54–140,64 s (1,10 s)
- 156,98–158,05 s (1,07 s)
- 176,32–177,46 s (1,14 s)
- 185,32–186,54 s (1,22 s)
- 192,78–193,95 s (1,17 s)
- 202,42–204,54 s (2,12 s)
- 213,98–216,16 s (2,18 s)
- 238,26–240,46 s (2,20 s)
- 245,31–246,45 s (1,14 s)
- đuôi cuối 251,22–253,8 s (2,58 s)

## 5. Cần người duyệt kiểm tra

QA không nghe được nên không kết luận các mục này.

- [ ] Phát âm TTS của lời dẫn viết lại năm 2026. Từ render 3 tới nay chưa ai nghe lại, vì âm thanh đổi từ render 6. Nhất là:
  - "ai ti", "ây ai";
  - "hai phẩy sáu phần trăm", "hai mươi mốt phần trăm";
  - "hai nghìn không trăm hai mươi sáu";
  - "từ mười ba đến ba mươi hai triệu", "từ hai mươi ba đến tám mươi hai triệu";
  - "gần tám trong mười";
  - tên nguồn trên màn hình mà lời dẫn không đọc (Saramin, Navigos, Adecco).
- [ ] Cân bằng nhạc với lời ở −16,4 LUFS.
- [ ] SFX có khớp hành động mới không: ly cà phê, tay đặt lên vai, click chuột, chớp mắt, bút dạ viết bảng.
- [ ] Cảm giác của 6 lần chớp mắt khi xem ở tốc độ thật: tự nhiên hay gây khó chịu. Đặc biệt là lần ở 34,6 s (S1).
- [ ] Trên điện thoại thật:
  - chữ số liệu trên điện thoại (S3) và nhãn nguồn khoảng 21–22 px có đọc kịp không;
  - dải tiến độ trên cùng và phụ đề có bị giao diện TikTok/Shorts che không.
- [ ] Nhịp lắc máy quay và hiệu ứng mờ tường ở cảnh văn phòng có gây chóng mặt khi xem liền 83 s không.
- [ ] Phê duyệt lại `storyboard.json` (đang `"status": "draft"`) trước khi đăng.

## 6. Danh sách file

Tất cả nằm trong `C:\majors-video\content\it\mot-ngay-lap-trinh-vien\qa\mot-ngay-lap-trinh-vien-20261102-9\`:
- `sheet_01.png` … `sheet_22.png`
- `hook_0-3s_4fps.png`, `frame_hook_0.00.png`
- `frame_<sceneId>_<t>.png`: 78 khung, giữa cảnh và 0,2 s trước ranh giới
- Chớp mắt:
  - `blinks_6cuts_c-0.1_c+0.13_c+0.23_c+0.4_c+0.6.png`
  - `blink_34.6_30fps_rewind.png`
  - `cut_34.6_blink_state-rewind.png`
  - `cut_83.1_top_15fps.png`
  - `cut_<29.2|34.6|40.9|47.5|76.0|83.1>_10fps.png`
- Crossfade: `crossfade_<52.5|58.1|129.7|204.5>_10fps.png`, `crossfade_58.1_frames.png`
- Các cut khác:
  - `cut_63.5_4frames.png`, `cut_63.5_10fps.png`
  - `cut_168.0_4frames.png`, `cut_168.0_10fps.png`
  - `cut_158.0_rung-jump_diff.png`, `cut_163.4_arm_4frames.png`
  - `cut_193.9_10fps.png`, `cut_240.4_10fps.png`
- Ảnh phóng to và ảnh cắt: các file `zoom_*.png`, `crop_*.png` và `cmp_kho-khan-1_86.6_phone-text_r6-vs-r9.png`
- Nhịp hình: `pacing_kho-khan-2_91.0-100.1.png`, `pacing_kho-khan-2_90.5-99.5_1fps.png`, `pacing_hoc-cao-dang_216-225_1fps.png`
