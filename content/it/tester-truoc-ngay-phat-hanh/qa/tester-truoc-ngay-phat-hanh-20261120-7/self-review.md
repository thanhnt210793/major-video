# Tự xem lại — tester-truoc-ngay-phat-hanh-20261120-7.mp4 (draft) — xử lý qa-report bản 6

**Kỹ thuật:** 1080×1920, 30 fps, 75,4 s (từ 82,4 s). −14,2 LUFS, LRA 2,5 LU, đỉnh −1,7 dBFS. Dưới −35 dB chỉ còn 0,71 s ở 27,36 s (khoảng "im bặt" có chủ ý giữa send và wait, nền được hạ 75 %) và 0,44 s fade cuối; trước đây là ≈19,5 s.

| Mục qa-report | Đã làm |
|---|---|
| 1 Khoảng chết | Nền room tone in-house (`room-tone-pad--inhouse-20261120.wav`) ở −36 LUFS (≈21 dB dưới giọng), hạ sâu ở hai khoảng lặng có chủ ý, fade 1 s cuối (`tools/make-bed.mjs`). Đuôi cảnh rút còn 0,3–0,6 s; đuôi video ~1 s. |
| 2 Đoạn chat đứng yên | Sau Enter hai tay rời bàn phím; "Anh Quân đang soạn tin" có hình đại diện nhấp nháy; dòng "Đã xem: anh Quân, chị Mai, anh Tú"; đồng hồ 16:33/16:34 bật nảy; hai nhịp đẩy cận. |
| 3 Bàn họp | Ba người to hơn, có vai và tay đặt lên bàn; anh Tú có thân, máy tính dời sang bên; nhãn tên "Chị Mai / Anh Quân / Anh Tú" trên ngực, nhãn của người đang nói chuyển màu teal và ghi vai trò; bỏ thanh xám; tờ ghi chú nằm trên tay (chữ không bị che); "Sửa: 2 ngày" hiện to ngay khung đầu. |
| 4 Phần dưới trống | mai: hàng 4 hình đại diện sáng lên ở "cả nhóm cùng thấy", thẻ "Ổn ạ ⌫" ở phần dưới; confirm: ly trà sữa nhảy + pháo giấy; takeaway: thẻ to, nhóm ba người ở dưới. |
| 5 Chị Mai ló | Bỏ; thay bằng máy quay liếc sang chị Mai rồi quay lại ô soạn tin. |
| 6 Thẻ chữ đè header | Đẩy cận lấy gốc ở phía trên màn hình nên mép trên không chạy lên vùng thẻ chữ; bảng họp hạ xuống 262 px. |
| 7 Tay lơ lửng | Tay cầm điện thoại có phần lòng bàn tay sau máy; bỏ ngón cái của chị Mai. |
| 8 Lan | "đã rời · 0đ" thay vì gạch ngang; dòng đỏ hiện ở chữ "mà"; thêm "Lẽ ra: 0đ". |
| 9 Mở đầu | "một lỗi trừ tiền…" màu đỏ; phím Enter có vòng cam nhấp nháy ngay trên đầu ngón tay. |
| 10 speak-up | Tờ ghi chú + hai tay vào ngay từ 0,1 s; dòng chữ nằm đúng dòng kẻ; gạch chân cam dưới "Mất tiền thật" (trước bị sai id, không bao giờ hiện); dấu đỏ "Khách thật · tiền thật" trên giấy. |
| 11 Nhỏ | Chip ◀◀ không đè tiêu đề; next-day: chạm vào "Chia tiền nhóm" → "Sắp có" nảy, ly trà sữa vào từ dưới, không mờ lên tay; confirm: Lan "đã rời · …" → "0đ" sau khi thử lại; question: bỏ bong bóng anh Quân lấp ló, dòng mời bình luận nằm ngay dưới thẻ. |

| Hạng mục | Điểm |
|---|---|
| Kịch bản | 8 |
| Hình ảnh | 8,5 |
| Âm thanh | 8 |
| Nhịp | 8 |

## Còn lại cho bản 8
1. send/wait vẫn chủ yếu là màn hình chat ở cỡ điện thoại → thêm khung lớn ở phần dưới: mặt anh Quân + bong bóng "Anh Quân đang soạn…" (chấm chạy), anh Quân nhíu mày, nghiêng đầu, chớp mắt.
2. wait: lúc tin "Họp nhanh 5 phút nhé." đến, đẩy cận 1,24 làm cắt mép trái chat → 1,16.
3. Check báo tương phản 2,0:1 ở hình đại diện chị Mai (chữ trắng trên nâu nhạt) → nền đậm hơn.
