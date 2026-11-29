# Tự đánh giá — tester-manual-hay-auto-20261120-6 (bản 6, BẢN CUỐI, chất lượng đầy đủ)

Render: `videos/it/tester-manual-hay-auto/renders/tester-manual-hay-auto-20261120-6.mp4` · 77,1 s · 1080×1920 · 30 fps · h264 + aac 48 kHz · 17,5 MB · render 1 phút 49 giây (không `--quality draft`).
Nội dung giống bản 5; chỉ khác chất lượng mã hoá.

## Điểm
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8 | 8,5 | 7 | 7,5 |

## Đã kiểm
- ffprobe: đúng định dạng, 1 luồng âm thanh, 77,1 s (= `durationSeconds` mới trong storyboard.json).
- Bảng 2 khung/giây toàn bài + dải mở đầu 0–3 s: khung 0 đầy đủ, huy hiệu "Lần thứ 100" và dòng chữ trên cùng có từ 0 s; không khung đen/đứng hình (blackdetect/freezedetect trống).
- Âm thanh: −13,5 LUFS tích hợp, LRA 2,8 LU, đỉnh dưới −1 dBTP (renderer hạ 0,7 dB); các khoảng lặng > 0,8 s chỉ ở nhịp dừng có chủ đích và 1,8 s cuối cho thẻ câu hỏi.

## Kết luận
Bản 5 và bản 6 liên tiếp không còn vấn đề đáng kể tự phát hiện được → dừng vòng lặp ở bản 6.

## Cần người xem/nghe kiểm tra (Claude không tự kiểm được)
- Xem trên điện thoại thật: cỡ chữ các màn hình "texture" (thanh trạng thái, code ở learn).
- Nghe: "cốt" (code) ở suggest/check/maintain/question; "khựng" ở slip; "máy" ở report; giọng chị Mai (Trúc Ly).
- Cân bằng SFX: tension-hit (slip, turn), error-beep (automate, turn, found), gõ phím.
