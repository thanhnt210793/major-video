# Tự đánh giá — tester-manual-hay-auto-20261120-2 (bản 2, draft)

Render: `videos/it/tester-manual-hay-auto/renders/tester-manual-hay-auto-20261120-2.mp4` · 77,1 s · 1080×1920 · 30 fps · render 1 phút 35 giây.
Đã xem: 7 bảng 2 khung/giây, dải mở đầu, khung giữa mỗi cảnh; đo ebur128, silencedetect, black/freeze.

## Điểm
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8 | 7 | 6 | 7 |

## Đã sửa so với bản 1 (đã kiểm trên render)
- Âm lượng tích hợp −18,0 → **−15,6 LUFS** (lời đọc chuẩn hoá −15 LUFS, giới hạn đỉnh −1,5 dB; bản gốc VieNeu giữ ở `voice-raw/`).
- Khoảng lặng > 0,8 s: 14 → 9, chỉ còn ở các nhịp dừng có chủ đích (slip, automate, turn, found, takeaway, câu hỏi cuối). Thời lượng 80,5 → 77,1 s.
- Phụ đề theo vế câu, không còn chữ đứng một mình, không tách "kiểm | thử", "bấm | tay".
- Routine hiện giá đúng 120.000đ; slip hiện 210.000đ + viền cam quanh dòng 37 khi "khựng lại".
- Maintain: dòng code 38 px đọc được, "Thanh toán" → "Đặt hàng" rõ, 3 dòng đỏ → xanh, 50/50.
- Lịch để bàn giữ suốt learn → automate; chip "Hôm trước: Đạt" to, nằm sát dòng đỏ.
- Câu hỏi cuối: hết khung tối đầu cảnh; thẻ ngắt dòng sau dấu hỏi.

## Vấn đề còn lại (ưu tiên)
1. **SFX gần như không nghe thấy**: tiếng gõ phím (đỉnh tệp −4,6 dB nhưng trung bình −32 dB, ×0,35), chạm điện thoại (đỉnh −18,6 dB), ghế xoay (đỉnh −17,7 dB) nằm sâu dưới lời đọc −15 LUFS. → tạo bản chuẩn hoá đỉnh (−3 dBFS) của từng SFX trong `videos/…/assets/sfx/`, đặt lại âm lượng theo vai trò (click 0,35; chạm 0,6; gõ phím 0,45; ghế 0,6; tension 0,5; beep 0,35).
2. **Lỗi liền mạch cảnh found:** khung đầu tên người nhận trống lại và nhãn "Mạng yếu" biến mất, sóng đầy lại. → found bắt đầu đúng trạng thái cuối của explore.
3. **Cảnh learn:** code 21 px vẫn khó đọc trên điện thoại; trình soạn chỉ chiếm 2/3 màn hình. → code toàn bề ngang, 26 px.
4. **Cảnh slip:** đẩy cận 1,25 cắt cột ô đánh dấu bên trái. → dời tâm đẩy sang trái.
5. **Phụ đề 6 chữ dài xuống 2 dòng** ("kiểm thử cũng phải sửa theo."). → cỡ 50 px, rộng tối đa 980 px.
6. Nhỏ: nửa dưới điện thoại ở explore/found khá trống; thẻ câu hỏi cuối có thể to hơn.

## Cần người nghe kiểm tra
- Cân bằng SFX/giọng (đặc biệt tension-hit và error-beep), phát âm "cốt" (code) ở suggest/maintain/question, chữ "khựng" ở slip, "máy" ở report (Whisper nghe thành "Mai").
