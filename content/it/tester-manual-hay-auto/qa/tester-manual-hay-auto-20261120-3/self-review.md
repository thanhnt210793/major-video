# Tự đánh giá — tester-manual-hay-auto-20261120-3 (bản 3, draft)

Render: `videos/it/tester-manual-hay-auto/renders/tester-manual-hay-auto-20261120-3.mp4` · 77,1 s · 1080×1920 · 30 fps · render 1 phút 40 giây.
Đã xem: bảng 2 khung/giây, khung giữa cảnh, ảnh chụp thử trước render ở slip/learn/explore/found. Đo ebur128 toàn bài, đo riêng một đoạn chỉ có giọng (66,6–70,6 s) và một bản trộn chỉ có SFX dựng lại từ `index.html`.

## Điểm
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8 | 7,5 | 7 | 7 |

## Đã sửa so với bản 2
- SFX dùng bản chuẩn hoá đỉnh −3 dBFS (`assets/sfx-norm/`, tạo từ tệp CC0 gốc): tiếng ghế xoay (+14,7 dB) và chạm điện thoại (+15,6 dB) giờ nghe được. Bản trộn chỉ SFX: tension-hit/error-beep ≈ −23 LUFS (M), dưới giọng ≈ 8 dB; gõ phím/tích tắc −31 đến −39 — nền nhẹ đúng ý storyboard.
- Toàn bài **−13,5 LUFS**, đỉnh −1,6 dB (renderer chỉ hạ 0,7 dB; ở bản 2 hạ 2,8 dB vì tệp error-beep gốc đỉnh −0,2 dB — đó là lý do bản 2 nhỏ hơn).
- Cảnh found nối liền explore: tên người nhận vẫn còn, nhãn "Mạng yếu" vẫn hiện.
- Code ở learn 26 px, toàn bề ngang; khung kết quả 32 px.
- Slip: đẩy cận giữ cột ô đánh dấu, viền cam quanh bước 37 rõ.
- Phụ đề 50 px, rộng 980 px: câu 6 chữ không còn xuống dòng.

## Vấn đề còn lại (ưu tiên)
1. **Điện thoại (explore, found):** nội dung chỉ chiếm nửa trên màn hình, nửa dưới trống — trông như ứng dụng chưa tải xong. → hạ nội dung xuống, thêm thanh điều hướng dưới đáy (Trang chủ · Giỏ · Đơn hàng · Tôi).
2. **Cảnh suggest:** thẻ "50 bước" của chị Mai chữ 24 px, khó đọc. → thẻ rộng hơn, chữ 30 px.
3. **Thẻ câu hỏi cuối** còn nhỏ so với khung; nên là thẻ kết rõ ràng hơn (to hơn, có viền teal dày).
4. Nhỏ: phiếu báo lỗi (report) dòng phụ 26 px.

## Cần người nghe kiểm tra
- Như bản 2: phát âm "cốt", "khựng"; cân bằng SFX trên loa điện thoại.
