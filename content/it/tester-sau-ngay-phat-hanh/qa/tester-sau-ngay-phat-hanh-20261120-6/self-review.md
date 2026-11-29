# Tự rà soát — tester-sau-ngay-phat-hanh-20261120-6 (draft)

Render: `videos/it/tester-sau-ngay-phat-hanh/renders/tester-sau-ngay-phat-hanh-20261120-6.mp4` · 77,6 s · −13,8 LUFS · đỉnh −1,5 dBTP · không khoảng lặng ≥ 1 s, không khung đen/đứng hình.

## Kiểm lại các điểm QA bản 5 nêu (sheet 2 fps, dải mở đầu 4 fps, ảnh chụp đúng giây)
- confirm: nút ghim hẹp hơn thẻ, cách đáy 44 px, vòng xanh nằm gọn trong màn hình, ngón cái không che chữ. "Tổng tiền 50.000đ" trọn phía trên nút. Sạch.
- found: chú thích "Nút ở dưới này" + mũi tên ở bên trái điện thoại, ngoài vùng nút của TikTok/Shorts. Chỉ thấy viền xanh mỏng — đọc đúng "bị đẩy khỏi màn hình".
- feedback: tô sáng sát chữ, không còn khe trước dấu chấm / hai khoảng trắng.
- mai: nhãn tên tắt hẳn rồi nhãn câu nói mới hiện.
- Mở đầu: chớp viền cam + "ting" ở ~0,75 s, trong quãng nghỉ sau "rồi…", không lấn lời. Khung 0 vẫn đầy đủ, thẻ góp ý đọc được ngay.
- ba-noi: màn "Đang gọi video…" tắt nhanh; tay bà cầm máy có ngón; tay bà tự chạm nút; bà cười. payoff: tim ở góc trên phải thẻ.
- Thẻ câu hỏi cuối: tay rút xuống, chỉ còn thẻ + bàn phím mờ.

## Còn lại
Không còn lỗi đáng kể. Một khung 0,1 s chuyển sang "Đặt hàng thành công" (54 s) vẫn bắt được trên sheet 2 fps nhưng không đọc được bằng mắt ở 30 fps.

## Điểm
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8,5 | 9 | 8 | 8,5 |

→ Chốt nội dung; đồng bộ thời lượng cảnh vào storyboard.json (chỉ start/duration, durationSeconds 77,61); render bản đầy đủ (looks) làm bản 7.
