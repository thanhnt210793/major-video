# Tự đánh giá — tester-manual-hay-auto-20261120-1 (bản 1, draft)

Render: `videos/it/tester-manual-hay-auto/renders/tester-manual-hay-auto-20261120-1.mp4` · 80,5 s · 1080×1920 · 30 fps · h264 + aac · render 1 phút 45 giây.
Đã xem: 7 bảng 2 khung/giây (`sheet_01–07.png`), dải mở đầu 0–3 s (`hook_0-3s_4fps.png`), khung 0,0 s, khung giữa mỗi cảnh (`mid_*.png`); đo âm lượng (ebur128), khoảng lặng (silencedetect), khung đen/đứng hình.

## Điểm
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8 | 6 | 5 | 5 |

## Đã kiểm
- **Định dạng:** đúng 1080×1920, 30 fps, 1 luồng âm thanh, 80,5 s (trong 30–90 s; ngắn hơn `durationSeconds` 87,2 s vì khung được đặt theo độ dài giọng thật + khoảng nghỉ).
- **Mở đầu:** khung 0 đã đầy đủ (màn hình, danh sách, huy hiệu cam "Lần thứ 100", tay, dòng chữ trên cùng). Huy hiệu đọc được ngay từ 0 s; lời đọc bắt đầu 0,07 s; tiếng cạch chuột ở 0,5 s cùng lúc đẩy máy quay. Đạt "first second on screen".
- **Câu chuyện:** mở đầu → thói quen → trượt ở bước 37 → chị Mai gợi ý → 2 tuần viết code → máy bắt lỗi bước 37 (trả lời cho cảnh trượt) → cú lật 12 bước đỏ → hoá ra code cũ → bảo trì → khám phá → lỗi bấm 2 lần → bước 51 → mảnh ghép → câu hỏi. Mạch đúng storyboard, có cú lật giữa video và khoảnh khắc "wow" ở mảnh ghép.
- **Chữ tiếng Việt:** đủ dấu ở mọi khung đã xem; không có chữ bị cắt ngoài các dòng bị đẩy cận cố ý.
- Không có khung đen hay đứng hình > 2 s.

## Vấn đề (ưu tiên)
1. **Nhịp — khoảng lặng cuối mỗi cảnh 0,9–1,6 s** (silencedetect: 14 khoảng). Không có nhạc nền nên mỗi lần lặng nghe như video bị hẫng; 80 s cảm giác dài. → giảm phần đệm sau giọng, chỉ giữ khoảng dừng có chủ đích ở slip, automate, found, turn, câu hỏi cuối.
2. **Âm thanh — quá nhỏ:** tích hợp −18,0 LUFS (giọng từng cảnh −18,8 đến −20,7 LUFS). Shorts/TikTok cần khoảng −14 đến −16. → chuẩn hoá lời đọc (loudnorm −15 LUFS, true peak −1,5) trước khi render; giữ SFX dưới giọng.
3. **Phụ đề ngắt vụn:** nhóm 2–5 chữ, có chữ đứng một mình ("mềm.", "nhỉ?", "sao?", "sau."). → nhóm theo vế câu, chia đều, tối đa 6 chữ, không để một chữ lẻ.
4. **Logic hình ảnh cảnh routine:** trang "Kiểm tra giá" hiện 210.000đ ngay từ các bước đầu — làm nhoà cú phát hiện ở bước 37 (giá đúng phải là 120.000đ). → routine hiện 120.000đ; chỉ bước 37 hiện 210.000đ.
5. **Cảnh slip thiếu điểm nhấn:** đẩy máy quay ở "khựng lại" gần như không thấy; ô bước 37 nhỏ. → đẩy cận rõ hơn (1,22) vào dòng 37 + giá, viền cam quanh dòng 37 khi khựng lại.
6. **Cảnh maintain:** chữ code 15 px không đọc được trên điện thoại — đúng phần là hero (sửa "Thanh toán" → "Đặt hàng"). → thẻ code một dòng chữ lớn + danh sách kết quả bên dưới.
7. **Tờ lịch** che bảng trình duyệt ở đầu cảnh automate và bị ẩn sớm (storyboard: lịch dừng ở "Ngày 14"). → đặt lịch để bàn cạnh chân màn hình, giữ suốt automate.
8. **Cảnh explore:** ngón tay dừng ở mép dưới điện thoại, không ở nút "Đặt hàng"; nhãn "Bản thử" nhỏ. → đưa ngón tay lên đúng nút, nhãn to hơn.
9. **Cảnh question:** khung đầu tối gần đen (bộ lọc brightness nội suy từ 0); thẻ câu hỏi xuống dòng xấu ("…Bình luận / nhé!") và đè lên danh sách. → sửa bộ lọc, thẻ ngắt dòng sau dấu hỏi, làm tối màn hình phía sau.
10. **Nhỏ:** chip "Hôm trước: Đạt" nhỏ, nằm xa dòng đỏ; con trỏ ở cảnh check không trúng nút.

## Cần người nghe kiểm tra (không tự kiểm được)
- Whisper báo MISMATCH ở 10/14 cảnh, nhưng đều là nghe nhầm chính tả/chữ số ("khượng"/"khựng", "3"/"ba", "cốt"/"code", "Mai"/"máy" ở cảnh report). Cần nghe lại cảnh report ("để máy kiểm tra") và slip ("khựng").
- Cân bằng SFX/giọng, phát âm "cốt" (code).
