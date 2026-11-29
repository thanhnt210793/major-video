# QA render: loi-production-sau-release-20261028-8

- **Bản render:** `C:\majors-video\videos\it\loi-production-sau-release\renders\loi-production-sau-release-20261028-8.mp4` (26,6 MB, tạo lúc 2026-10-28 10:08)
- **Storyboard:** `C:\majors-video\content\it\loi-production-sau-release\storyboard.json` (`status: approved`, 14 cảnh, 60,6 s)
- **Thời điểm QA:** 2026-10-28 14:12 (+07)
- **Cách kiểm tra:**
  - ffprobe.
  - 6 contact sheet 2 khung/s phủ toàn bộ 60,6 s (`sheet_01` ≈ 0–12 s … `sheet_05` ≈ 48–60 s, `sheet_06` = khung 60,0 s; phần đen còn lại của `sheet_06` là ô trống của lưới, không phải khung hình).
  - Hook: dải 0–3 s 4 khung/s và khung 0,0 s full-res.
  - Khung full-res giữa cảnh và 0,2 s trước ranh giới (27 khung đã mở xem, danh sách ở mục 8).
  - Dải 30 khung/s quanh cả 13 điểm cắt cảnh. Thêm dải 15 khung/s ở cut boss→mitigate, và 10 khung/s cho thanh "Đang quay về bản cũ…" và cú đẩy cuối cảnh release.
  - Hình ảnh tự động: blackdetect (2 ngưỡng), freezedetect (3 ngưỡng).
  - Âm thanh: ebur128 có true peak (tổng và theo từng giây), astats, silencedetect, RMS từng 0,1 s trong giây cuối.
  - So chữ phụ đề (`caption_groups.json`) với `narration` của từng cảnh.

## Kết luận: **PASS**

Không có lỗi chặn:
- Định dạng đúng.
- Không có khung đen.
- Hook đạt: khung 0 đầy đủ, điểm nhấn đọc được từ 0,0 s, lời dẫn bắt đầu ở 0,07 s.
- Mọi chữ trên màn hình và phụ đề đã xem đều đúng dấu tiếng Việt.
- Phụ đề khớp 100% với `narration` của cả 14 cảnh.
- Lời dẫn không bị cắt ở cuối, không có clipping (true peak −1,6 dBTP).

Còn một số lỗi trình bày nên sửa: chữ bị cắt ở mép khung, chữ chồng lên nhau, và vài nhịp diễn của nhân vật chưa khớp storyboard. Theo checklist §9 ("không có thành phần bị cắt"), N1–N4 là các mục người duyệt có thể yêu cầu sửa trước khi đăng.

### Lỗi chặn (phải sửa trước khi đăng)

Không có.

### Nên sửa (không chặn)

- **N1. Ô đếm đỏ đè lên đồng hồ trên thanh tiêu đề màn hình, chữ đồng hồ lộ qua nền bán trong suốt** (≈ 3,6–27,3 s, từ escalate đến works-locally). Ngay dưới số đếm hiện mờ các dòng "Thứ Sáu 16:45", "Thứ Sáu 17:00" và "Thứ Sáu 17:04", trông như chữ chồng chữ. Gợi ý: cho nền ô đếm đặc hơn, hoặc ẩn hay dời đồng hồ trên thanh tiêu đề khi ô đếm nằm ở góc. File: `zoom_meeting_counter-over-clock_10.60.png`, `frame_escalate_5.40.png`, `frame_escalate_7.00.png`, `frame_meeting_9.00.png`, `frame_works-locally_24.30.png`, `frame_works-locally_27.10.png`.
- **N2. Cảnh boss: cú đẩy cận cắt chữ giao diện ở cả hai mép khung** (≈ 12,6–16,1 s, khoảng 3,5 s).
  - Bị cắt: "Họp online" thành "nline", "Họp gấp · 00:01" thành "p gấp · 00:01", "Thứ Sáu" bị cắt ở mép phải.
  - Vì bị cắt, đồng hồ 17:01 mà storyboard yêu cầu không nhìn thấy được.
  - Pill "Tích tắc… tích tắc…" nằm sát ngay dưới dòng "…p gấp · 00:01" bị cắt.

  Gợi ý: đẩy cận ít hơn, hoặc canh tâm sao cho thanh tiêu đề nằm trọn trong khung hay ra hẳn ngoài khung. File: `frame_boss_13.45.png`, `frame_boss_15.90.png`, `zoom_boss_topbar-cropped_13.45.png`.
- **N3. Nhãn "Nhóm mình" và ba ảnh đại diện trong ô nhỏ của cuộc họp bị khung ô cắt mất phần dưới** (≈ 7,2–16,1 s). Nửa dưới chữ "Nhóm mình" bị cắt. Đây là lỗi bố cục do ô chứa cắt phần tràn, không phải do máy quay. File: `zoom_meeting_callgrid-bottom_10.60.png`, `frame_meeting_9.00.png`, `frame_meeting_10.60.png`, `frame_boss_13.45.png`.
- **N4. Cảnh discover, đoạn giữ hình 36,0–38,2 s:**
  - Dòng `export function thanhToan(donHang, maGiamGi…` chạy ra ngoài mép phải khung.
  - Tiêu đề cửa sổ "Lịch sử thay đổi" bị pill "Ô mã để trống → dòng này báo lỗi" che nửa dưới.
  - Chú thích "minh · thứ Ba" che gần hết dòng log `TypeError: Cannot read properties of undefined (reading 'trim')`, chỉ còn đọc được "Type… s of undefined (reading 'trim')".

  Cả ba vẫn đọc được ý chính, nhưng trông chật. File: `frame_discover_36.00.png`, `sheet_04.png`.
- **N5. Chị Mai và anh Quân không diễn các nhịp storyboard ghi.** Hai người giữ cùng một tư thế cười nhìn thẳng máy quay từ 16,1 đến 44,8 s.
  - **works-locally, cú liếc sang bàn bên (≈ 25,7–26,6 s):** storyboard ghi "chị Mai chăm chú bấm điện thoại kiểm thử, anh Quân nhìn thanh quay về bản cũ, cả hai không hay biết gì". Bản render cho cả hai nhìn thẳng vào máy quay và cười, nên trò nghi ngờ yếu đi.
  - **own-it (38,2–41,6 s):** biểu cảm giống hệt, không có phản ứng khi mình nhận lỗi. Ảnh tĩnh không cho thấy anh Quân gật đầu (cần xem chuyển động). Điện thoại chị Mai giơ lên bị tay anh Quân che gần hết, chỉ còn một hình chữ nhật tối có viền xanh ở khoảng x 745–780, y 930–1120, trông như vật thừa.
  - **Ở mitigate, works-locally (cú liếc) và own-it:** khoảng 30% dưới khung (y ≈ 1200–1700) là một mảng xanh navy trống.

  File: `frame_works-locally_26.20.png`, `frame_own-it_39.90.png`, `frame_own-it_41.40.png`, `frame_mitigate_18.70.png`.
- **N6. Thứ tự giờ trong chat nhóm ngược** (escalate, ≈ 6,0–7,2 s). Tin của Hoa lúc 16:46 nằm trên tin của sếp lúc 16:45. File: `frame_escalate_7.00.png`.
- **N7. Cuối cảnh release, cú đẩy vào ly trà sữa (≈ 50,5–51,4 s) cắt chữ trên màn hình ở mép trái**, còn "h bản sửa" và "oán: 0 lỗi". Lúc 49,1 s, pháo giấy bay ngang chữ ("Anh Quân", "cả nhóm"). Lỗi thoáng qua, nhỏ. File: `pushin_release_end_10fps.png`, `frame_release_49.10.png`.
- **N8. Cảnh question: đồng hồ banner đứng yên ở 00:59:12** suốt 56,6–60,6 s, đúng bằng giá trị ở khung 0 chiều thứ Sáu, trong khi storyboard ghi "banner Siêu Sale vẫn chạy". Đoạn giữ thẻ câu hỏi thì là chủ ý (xem mục "Đã biết"). File: `frame_question_57.50.png`, `frame_question_60.40.png`.
- **N9. Chi tiết nhỏ:**
  - Hook: chồng thông báo "Thanh toán thất bại" che tên sản phẩm, giá và đồng hồ banner ("Tai nghe khôn…", "399.00…"). Đây là sự hỗn loạn có chủ ý, chỉ ghi lại để biết.
  - Works-locally ≈ 26,7–27,3 s: dấu "?" màu cam che số `0` ở dòng 15 (`frame_works-locally_27.10.png`).
  - Ở 26,2 s, 39,9 s và 43,2 s, hộp phụ đề nằm đè lên đầu ngón tay POV ở mép dưới.
  - Bốn nhóm phụ đề hiện dưới 0,4 s: "Cả nhóm" (0,36 s), "Lục từng" (0,36 s), "mười phút" (0,32 s), "chứ không" (0,29 s).
  - Thẻ "Đã sửa" ở fix-check hiện khoảng 1,8 s (≈ 41,7–43,5 s). Storyboard ghi khoảng 0,5 s. Không sai, chỉ ghi nhận.

### Đã biết, đúng chủ ý (ghi lại, không tính là lỗi)

- Freezedetect (−50 dB, 1,5 s) báo hai đoạn giữ hình: **36,03–38,20 s** (lộ tên "minh · thứ Ba") và **57,33 s → hết** (thẻ câu hỏi). Cả hai đúng như thông báo trước.
- Cảnh 13 postmortem (51,4–56,6 s) đặt trong phòng họp, khác bàn làm việc. Đúng storyboard. Tay POV, bảng màu và nhân vật vẫn nhất quán.
- Im lặng 43,44–44,81 s (fix-check, lúc vòng xoay chờ): storyboard ghi "mọi âm thanh im bặt, như cả phòng nín thở".
- Gần im lặng ≈ 35,3–35,9 s, sau "Ai viết dòng này vậy?": storyboard ghi "giọng ngắt một nhịp". Đoạn này ngắn hơn 1 s nên silencedetect không báo.
- Các số đo trước duyệt (1080×1920, 30 fps, 60,6 s, −17,0 LUFS, LRA 3,8, true peak −1,6 dBTP) khớp đúng với lần đo lại.

## 1. Định dạng (ffprobe)

| Mục | Mong đợi | Thực tế | Kết quả |
|---|---|---|---|
| Video | 1080×1920 | h264, 1080×1920 | Đạt |
| Khung hình/giây | 30 | 30/1 (1818 khung) | Đạt |
| Thời lượng | 30–70 s, ≈ 60,6 s theo storyboard (±0,1 s) | 60,600 s (lệch 0,0 s) | Đạt |
| Audio | 1 luồng | 1 luồng AAC, 48 kHz, stereo, 60,6 s | Đạt |

## 2. Hook (0–3 s), so với "The first second on screen"

- **Khung 0 dựng đầy đủ: Đạt.** Khung 0 không tối, không trống, không mờ dần từ đen. Ngay ở 0,0 s đã có (`frame_hook_0.00.png`):
  - viền đỏ báo động,
  - trang thanh toán Giỏ Hời với banner "SIÊU SALE THỨ SÁU · GIẢM ĐẾN 50%",
  - 3 thông báo "Thanh toán thất bại · #48213…",
  - dòng lớn "Thanh toán thất bại",
  - ô đếm "ĐƠN THANH TOÁN LỖI 47" (số cao khoảng 110 px),
  - pill "Thứ Sáu · 16:45",
  - tay POV trên bàn phím và ly trà sữa.
- **Điểm nhấn của hook (ô đếm đơn lỗi tăng, thông báo lỗi dồn lên): có từ 0,0 s, đọc tốt ở cỡ điện thoại.** Số đếm tăng như sau: 1,0 s là 102 với 6 thông báo; 1,8 s là 146; 3,4 s là 212, rồi ô đếm thu nhỏ bay về góc trên phải. Khớp storyboard (47 → 120 → 200+). File: `hook_0-3s_4fps.png`, `frame_hook_1.00.png`, `frame_hook_1.80.png`, `cuts_30fps_01-03.png` (hàng 1).
- **Chữ trên màn hình có từ đầu: Đạt.** "Thứ Sáu · 16:45" hiện từ 0,0 s (y ≈ 100–185 px), không chạm phụ đề.
- **Lời dẫn:** từ đầu tiên "Mười" bắt đầu ở **0,07 s**, theo `audio_meta.json` (frame 1, w0). Phụ đề "Mười phút" hiện từ 0,07 s. Âm thanh có ngay từ đầu: đỉnh −10,9 dBFS ở 0,1 s và −3,5 dBFS ở 0,2 s, không có đoạn nhạc dạo im lặng.
- **Không có mục nên sửa cho hook.** Xem thêm N9 (chồng thông báo che tên sản phẩm).

## 3. Hình ảnh theo từng cảnh

Kiểm tra trên mọi khung đã xem:
- Tay POV, bàn phím, màn hình và bảng màu (navy / teal / trắng ngà) nhất quán giữa các cảnh.
- Không có chữ giữ chỗ hay nội dung debug.
- Không có khung đen.
- Mọi chữ trên màn hình và phụ đề đều đúng dấu.

| Cảnh (start–end) | Khung đã xem | Kết quả |
|---|---|---|
| hook 0–3,6 | `frame_hook_0.00/1.00/1.80.png`, `hook_0-3s_4fps.png`, `sheet_01.png`, `cuts_30fps_01-03.png` | Đạt, xem mục 2. N9 (chồng thông báo che sản phẩm, có chủ ý). |
| escalate 3,6–7,2 | `frame_escalate_5.40/7.00.png`, `sheet_01.png`, `cuts_30fps_01-03.png` | Pill "10 phút sau khi phát hành" đúng. Có chat #nhóm-thanh-toán với tin 16:35 kèm pháo giấy. Thẻ "Cảnh báo tự động / Thanh toán lỗi tăng vọt" bật lên rồi bay vào ô đếm. Ô đếm 212 → 238. Tin cuối của sếp viền đỏ. Lỗi: N1, N6. |
| meeting 7,2–10,8 | `frame_meeting_9.00/10.60.png`, `sheet_01.png`, `cuts_30fps_01-03.png` | Pill "17:00 · Họp gấp" đúng. Khung sếp (nhãn "Sếp", mặt nghiêm). Tay với ly trà sữa ở chữ "ly trà sữa" (≈ 8,5–9,0 s) rồi rụt về. Ô đếm lên 300. Lỗi: N1, N3. |
| boss 10,8–16,1 | `frame_boss_13.45/15.90.png`, `sheet_01-02.png`, `cuts_30fps_04-06.png`, `cut_boss-mitigate_15fps.png` | Pill "Tích tắc… tích tắc…" ở góc đối diện ô đếm, không dùng màu lỗi. Pill cam "Hạn: 10 phút" hiện ở khoảng chữ "mười phút". Ô đếm lên 340, không nảy. Khung sếp có vòng sáng teal khi nói. Lỗi: N2, N3. Ghi chú: storyboard ghi "hai tay POV siết mép bàn", bản render để tay trên bàn phím. |
| mitigate 16,1–21,3 | `frame_mitigate_18.70/21.10.png`, `mitigate_priority-pill_19.4-21.2_10fps.png`, `sheet_02.png` | Nhãn "Anh Quân · trưởng nhóm" đúng, anh Quân giơ tay chốt (≈ 17 s). Ở chữ "Sửa lỗi tính sau!", thanh "Đang quay về bản cũ…" bật lên giữa màn hình kèm pill "Ưu tiên 1: khách dùng lại được" (≈ 19,8–20,9 s), rồi thu nhỏ vào ô đếm (378–380). Lỗi: N5 (mảng trống phía dưới). |
| works-locally 21,3–27,3 | `frame_works-locally_21.70/24.30/26.20/27.10.png`, `sheet_02-03.png` | Màn chia đôi "Máy của mình" (tick xanh) và "Hệ thống thật" (X đỏ), ô "(để trống)", tay giơ lên "ơ kìa". Mở code `thanh-toan.js` với dấu "?". Pill "Cùng thao tác, khác kết quả" hiện ≈ 22,2–25,6 s, tắt trước cú liếc. Ô đếm mờ khoảng 70%, 382 → 410. Ở 21,7 s, khi máy quay đang lia, chữ "Kiểm tra" bị cắt thành "ểm tra" và bị mờ chuyển động (thoáng qua, chấp nhận được). Lỗi: N1, N5, N9. |
| hunt 27,3–33,8 | `frame_hunt_28.10/30.55/33.60.png`, `sheet_03.png`, `cuts_30fps_07-09.png` | Các nhịp đều đúng thứ tự: ô đếm 463 chuyển xám có tick, kèm thông báo "Đã quay về bản cũ · Khách thanh toán lại được"; danh sách PR #231–#235 "Đã gộp" không có tên người viết; "+128 −46"; tìm "maGiamGia" ra "37 kết quả"; 17:11 và "Hạn: 10 phút" quay lại; ô hạn bị gạch và chuyển đỏ; giờ 17:28, rồi 17:35; tay che mặt và khung tối đi (≈ 32,5–33,0 s); dòng kết quả sáng lên. Pill "17:05 → 17:35 · vẫn chưa ra" đúng. Không thấy rõ đá tan dần trong ly (cần xem chuyển động). |
| discover 33,8–38,2 | `frame_discover_36.00.png`, `sheet_03-04.png`, `cuts_30fps_07-09.png` | Lịch sử thay đổi có cột tên lan / hoa / tuan / minh (không có mai hay quan). Dòng `const ma = maGiamGia.trim();` tô đỏ. Chú thích "minh · thứ Ba" dùng phông đơn cách, phóng to, có giọt mồ hôi. Pill "Ô mã để trống → dòng này báo lỗi" đúng. Lỗi: N4. |
| own-it 38,2–41,6 | `frame_own-it_39.90/41.40.png`, `sheet_04.png`, `cuts_30fps_07-09.png` | Xoay ghế sang bàn bên. Không có bong bóng thoại. Pill "Báo ngay, không giấu" chỉ hiện khoảng 1 s cuối (≈ 40,5–41,6 s). Lỗi: N5. |
| fix-check 41,6–44,8 | `frame_fix-check_43.20.png`, `sheet_04.png`, `cuts_30fps_10-13.png` | Thẻ "Đã sửa `const ma = (maGiamGia ?? "").trim();`" đúng. Điện thoại có nhãn "Bản thử giống hệ thống thật", ô "(để trống)", nút "Thanh toán" và vòng xoay chờ. Pill "Thử lại với ô mã để trống" hiện cùng lúc điện thoại xuất hiện. Thẻ "Đã sửa" hiện lâu hơn storyboard (N9). |
| qc-ok 44,8–46,8 | `frame_qc-ok_46.60.png`, `sheet_04.png`, `cuts_30fps_10-13.png` | "Thanh toán thành công" có tick xanh SVG. Chị Mai giơ ngón cái, cười. Pill "Kiểm thử: Đạt" đúng. Ở 46,6 s điện thoại đang mờ dần (thoáng qua). |
| release 46,8–51,4 | `frame_release_49.10.png`, `pushin_release_end_10fps.png`, `zoom_release_mouse_51.20.png`, `sheet_04-05.png` | Màn hình "Phát hành bản sửa · Thanh toán: 0 lỗi" có tick, không có thanh tiến trình. Ngoài cửa sổ trời tối. Ba người đập tay, có pháo giấy. Chat "Anh Quân · 18:45 Đã báo tình hình cho khách" và "Sếp · 18:46 Cảm ơn cả nhóm nhé!". Pill "Xong! Cả nhóm cùng xử lý" đúng. Cuối cảnh đẩy vào ly trà sữa đã tan hết đá, nhạt màu. Lỗi: N7. |
| postmortem 51,4–56,6 | `frame_postmortem_56.40.png`, `sheet_05.png`, `cuts_30fps_10-13.png` | Phòng họp sáng thứ Hai (đúng chủ ý), tay POV trên cuốn sổ. Màn hình hiện "Báo cáo rút kinh nghiệm" với 3 mục. Ở chữ "tìm cách" (≈ 53,5 s) anh Quân giơ tay chỉ, rồi hiện dòng "→ Thêm bước tự động thử: ô mã để trống". Ở chữ "người" (≈ 55,2 s), dòng "Ai viết dòng này?" bị gạch. Sticker "Không phải bản kiểm điểm đâu!" và pill "Tìm cách, không tìm người" đúng. Chữ đủ lớn để đọc. |
| question 56,6–60,6 | `frame_question_57.50/60.40.png`, `sheet_05-06.png` | Bàn làm việc "Thứ Hai 9:30", trang Giỏ Hời "Thanh toán thành công". Thẻ "Bạn sẽ làm gì? Bình luận nhé!" giữa màn hình, chữ lớn. Khung cuối (60,4 s) dựng đầy đủ, phụ đề "mới nói?". Lỗi: N8. |

Ở mọi điểm cắt cảnh (dải 30 khung/s, `cuts_30fps_*.png`), không có lớp phủ hay tư thế nhân vật nào biến mất đột ngột trong 1 khung khi máy quay đứng yên. Mọi thay đổi ở ranh giới đều nằm trong một chuyển cảnh (lia, mờ dần, bay về góc).

## 4. Nhịp (pacing)

Không có đoạn nào dài quá khoảng 8 s mà không có thay đổi nhìn thấy được. Đoạn đứng yên dài nhất khoảng 3,3 s (thẻ câu hỏi cuối video, có chủ ý). Mọi cảnh đều có chuyển động máy quay, phần tử mới hoặc trạng thái giao diện mới trong vòng 5 s.

## 5. Gợi ý tự động (chỉ để tham khảo)

- **blackdetect** (d=0,1, ngưỡng mặc định; và d=0,05 pix_th=0,10): không có đoạn đen nào. Nhịp tối đi ở chữ "vẫn bí" (≈ 32,5–33,0 s) chưa tới ngưỡng đen.
- **freezedetect** n=0,001 (−60 dB), d=2: không có.
- **freezedetect** −50 dB, d=1,5: 36,03–38,20 s và 57,33 s → hết. Cả hai đúng chủ ý.
- **freezedetect** −40 dB, d=1,5 (ngưỡng lỏng):
  - 22,00–23,57 s: màn chia đôi tick/X.
  - 36,03–38,27 s.
  - 39,17–41,93 s: own-it, đoạn giữ hình, nối sang đầu fix-check.
  - 57,60 s → hết.

  Tất cả đều dưới 3 s và khớp với các nhịp giữ hình trong storyboard.

## 6. Âm thanh (đã đo)

| Chỉ số | Giá trị | Kết quả |
|---|---|---|
| Độ to tích hợp | −17,0 LUFS | Không lỗi. TikTok và YouTube chuẩn hoá quanh −14 LUFS, nên bản này nhỏ hơn khoảng 3 dB. Người duyệt quyết định có cần nâng hay không. |
| LRA | 3,8 LU | Đều, phù hợp nghe trên điện thoại |
| True peak | −1,6 dBTP (ebur128, peak=true). Đỉnh mẫu −1,62 dBFS, RMS tổng −19,8 dBFS | Đạt, không clipping |
| Độ to tức thời khi có lời | Cực đại mỗi giây khoảng −11,7 đến −20,9 LUFS | Đều suốt video |
| Im lặng (< −40 dB, ≥ 1 s) | 40,49–41,66 s (1,17 s) và 43,44–44,81 s (1,37 s) | Đoạn thứ hai đúng chủ ý. Đoạn thứ nhất xem bên dưới. |
| Cuối video | Từ cuối "nói?" kết thúc lúc 59,76 s. Đỉnh/RMS: 60,4–60,5 s là −33,8/−48,6 dBFS; 60,5–60,6 s là −52,6/−78,6 dBFS | Lời dẫn không bị cắt. Chỉ còn đuôi nhạc rất nhỏ, tắt dần trước khung cuối. |

- **Đoạn im lặng 40,49–41,66 s** là im lặng số hoàn toàn: FTPK −inf từ khoảng 40,9 đến 41,5 s, cả nhạc nền cũng tắt. Đoạn này rơi đúng vào chỗ storyboard ghi "tiếng tim đập… tắt ngang đúng lúc anh Quân gật đầu", rồi nối sang fix-check. Nhiều khả năng là chủ ý, nhưng storyboard không ghi việc tắt nhạc. Cần nghe lại để chắc nó không giống lỗi mất tiếng (xem mục 7).
- Chữ phụ đề khớp `narration` ở cả 14 cảnh (so chuẩn NFC). Không có cụm từ ghép nào bị tách giữa hai trang phụ đề.

## 7. Cần người duyệt kiểm tra (QA không đánh giá được bằng công cụ)

- [ ] **Phát âm TTS** của 4 giọng có sẵn: người kể Hải Đăng, sếp Thiền Tâm Đức, anh Quân Thái Sơn, chị Mai Trúc Ly. Đặc biệt các chữ "code" (cảnh 4 và 7), "phăng phắc", "gộp", "ạ".
- [ ] **VieNeu có chèn hay bỏ từ không** (issue #213). Phụ đề lấy chữ từ `narration`, nên việc phụ đề khớp không chứng minh được audio khớp.
- [ ] **Cân bằng mix:**
  - nhạc nền nằm dưới lời dẫn ở cả ba đoạn nhạc (tension, comic-suspense, relief);
  - tiếng tim đập ở own-it nhỏ hơn giọng;
  - tiếng reo và đập tay ở release nhỏ hơn giọng;
  - hiệu ứng "qua loa máy tính" cho giọng sếp;
  - tiếng vang ở "Trời ơi… là mình!".
- [ ] **Thời điểm SFX:**
  - hook: "bùm", nhiễu và còi ở 0–1 s;
  - escalate: bíp khi thẻ cảnh báo bật lên (≈ 4 s), rồi "ting" dồn dập;
  - meeting và boss: tích tắc, tim đập, tiếng "thụp" sau câu của sếp;
  - mitigate: "vút" khi thanh quay về bản cũ chạy (≈ 19,7 s);
  - works-locally: "tưng" trước "Ơ kìa" (≈ 21,3 s);
  - hunt: chuông khi bộ đếm dừng (≈ 27,5 s), gạch bút ở chữ "nửa tiếng" (≈ 31,8 s), thở dài ở chữ "vẫn bí" (≈ 32,3 s);
  - discover: đĩa rít khi tên phóng to (≈ 35,5 s), "tèn tèn ten" sau "là mình!";
  - own-it: ghế xoay ở 38,2 s;
  - qc-ok: "ting" ngay trước "Ngon lành" (≈ 44,8 s);
  - release: thở phào cuối cảnh;
  - postmortem: "soạt" và "póc" (≈ 55 s);
  - question: "póc" khi thẻ câu hỏi hiện.
- [ ] **Đoạn im lặng hoàn toàn 40,49–41,66 s** nghe như nhịp nín thở có chủ ý hay như lỗi mất tiếng?
- [ ] **Đuôi nhạc ở 60,3–60,6 s** tắt êm, không bị cụt.
- [ ] **Chuyển động mà ảnh tĩnh không xác nhận được:** anh Quân gật đầu ở own-it, tay POV "hơi run", đá trong ly tan dần ở hunt, cú giật máy quay ở "Trời ơi".
- [ ] **Vùng an toàn của giao diện nền tảng.** Xem thử trong app TikTok/Shorts: pill trên cùng ở y ≈ 100–185 px có thể chạm thanh tab phía trên; phụ đề ở y ≈ 1707–1812 px có thể bị phần mô tả che.
- [ ] **Mức −17 LUFS** có cần nâng gần −14 LUFS hay không.
- [ ] **Cảm nhận tổng thể:** giọng hài hước nhẹ, nhịp 60 s có giữ được người xem tới câu hỏi cuối không.
- [ ] **Giấy phép nhạc và SFX:** QA không kiểm, xem `audio-manifest.json` và `assets/LICENSES.md`.

## 8. Tệp

Thư mục: `C:\majors-video\content\it\loi-production-sau-release\qa\loi-production-sau-release-20261028-8\`

- **Contact sheet:** `sheet_01.png` … `sheet_06.png`
- **Hook:** `hook_0-3s_4fps.png`, `frame_hook_0.00.png`
- **Khung full-res đã mở xem:**
  - `frame_hook_1.00.png`, `frame_hook_1.80.png`
  - `frame_escalate_5.40.png`, `frame_escalate_7.00.png`
  - `frame_meeting_9.00.png`, `frame_meeting_10.60.png`
  - `frame_boss_13.45.png`, `frame_boss_15.90.png`
  - `frame_mitigate_18.70.png`, `frame_mitigate_21.10.png`
  - `frame_works-locally_21.70.png`, `frame_works-locally_24.30.png`, `frame_works-locally_26.20.png`, `frame_works-locally_27.10.png`
  - `frame_hunt_28.10.png`, `frame_hunt_30.55.png`, `frame_hunt_33.60.png`
  - `frame_discover_36.00.png`
  - `frame_own-it_39.90.png`, `frame_own-it_41.40.png`
  - `frame_fix-check_43.20.png`
  - `frame_qc-ok_46.60.png`
  - `frame_release_49.10.png`
  - `frame_postmortem_56.40.png`
  - `frame_question_57.50.png`, `frame_question_60.40.png`
- **Phóng to làm bằng chứng:** `zoom_meeting_counter-over-clock_10.60.png`, `zoom_meeting_callgrid-bottom_10.60.png`, `zoom_boss_topbar-cropped_13.45.png`, `zoom_release_mouse_51.20.png`
- **Dải hình:** `cuts_30fps_01-03.png`, `cuts_30fps_04-06.png`, `cuts_30fps_07-09.png`, `cuts_30fps_10-13.png`, `cut_boss-mitigate_15fps.png`, `mitigate_priority-pill_19.4-21.2_10fps.png`, `pushin_release_end_10fps.png`
- **Khung đã trích nhưng không mở riêng:** các thời điểm này đã được phủ bởi contact sheet và dải 30 khung/s.
  - `frame_hook_0.50.png`, `frame_hook_3.40.png`
  - `frame_meeting_7.40.png`
  - `frame_boss_11.20.png`
  - `frame_hunt_29.60.png`, `frame_hunt_31.40.png`, `frame_hunt_32.50.png`, `frame_hunt_33.00.png`
  - `frame_discover_34.50.png`, `frame_discover_38.00.png`
  - `frame_own-it_38.60.png`
  - `frame_fix-check_42.00.png`, `frame_fix-check_44.00.png`, `frame_fix-check_44.60.png`
  - `frame_qc-ok_45.20.png`, `frame_qc-ok_45.80.png`
  - `frame_release_48.60.png`, `frame_release_50.90.png`, `frame_release_51.20.png`
  - `frame_postmortem_53.70.png`, `frame_postmortem_54.00.png`, `frame_postmortem_54.95.png`, `frame_postmortem_55.70.png`
  - `frame_question_58.60.png`
