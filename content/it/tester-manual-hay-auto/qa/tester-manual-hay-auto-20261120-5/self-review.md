# Tự đánh giá — tester-manual-hay-auto-20261120-5 (bản 5, draft)

Render: `videos/it/tester-manual-hay-auto/renders/tester-manual-hay-auto-20261120-5.mp4` · 77,1 s · render 1 phút 40 giây · −13,5 LUFS.
Đã xem: 7 bảng 2 khung/giây, dải mở đầu 0–3 s, khung giữa cảnh; ebur128, silencedetect, black/freeze (không có).

## Điểm
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8 | 8,5 | 7 | 7,5 |

## Đã sửa so với bản 4
- Takeaway: dấu tick xanh (`assets/2d/icons/success-tick.svg`) bật ra ở chỗ hai mảnh ghép khớp, cùng tiếng "póc"; chữ "Không ai hơn ai: cần cả hai" 56 px; cụm hình dời xuống giữa khung.
- Storyboard.json: cập nhật `start`/`duration` từng cảnh và `durationSeconds` = 77,1 theo bản dựng; sửa ghi chú fact-006 ("Mua ngay" → "Đặt hàng" cho khớp lời đọc). `validate-storyboard.mjs --strict`: OK.

## Kiểm lại toàn bài
- Mở đầu: khung 0 đầy đủ, huy hiệu "Lần thứ 100" đọc được từ 0 s, chữ trên cùng có từ 0 s, lời đọc 0,07 s, tiếng cạch 0,5 s.
- Mỗi cảnh một hero, có thay đổi ít nhất mỗi 5–8 s; cú lật giữa video (turn, 32 s) và khoảnh khắc wow (takeaway, 66–72 s) rõ.
- Chữ tiếng Việt đủ dấu ở mọi khung đã xem; phụ đề không tách từ ghép, không chữ lẻ.
- Âm thanh: −13,5 LUFS, đỉnh −1,6 dB, không cắt cụt lời ở cuối (1,8 s yên lặng sau câu hỏi, có chủ đích).

## Vấn đề còn lại
Không còn vấn đề đáng kể để sửa bằng tự xem. Những điểm nhỏ còn lại (chữ "texture" trên màn hình như thanh trạng thái 22 px, đẩy cận turn cắt mép trái) là chủ ý. → Chuyển sang bản cuối chất lượng đầy đủ.

## Cần người nghe kiểm tra
- Phát âm "cốt" (code) ở suggest, check, maintain, question; "khựng" ở slip; "máy" ở report.
- Cân bằng SFX trên loa điện thoại (tension-hit, error-beep, tiếng gõ phím).
