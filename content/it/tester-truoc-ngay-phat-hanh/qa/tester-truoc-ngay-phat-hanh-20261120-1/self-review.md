# Tự xem lại — tester-truoc-ngay-phat-hanh-20261120-1.mp4 (draft)

**Kỹ thuật:** 1080×1920, 30 fps, h264 + aac, 81,3 s (storyboard ước 86,8 s; giọng thật ngắn hơn). Loudness −13,9 LUFS, LRA 3,1 LU, đỉnh −1,5 dBFS (không clip). Không có khung đen/đứng hình > 2 s. Khoảng lặng > 1 s chỉ ở chuyển cảnh 3→4, 11→12, 14→15 và đuôi câu hỏi (cố ý).

**Mở đầu (0–3 s):** khung 0 đủ màn hình chat, ô soạn tin "Ổn ạ", nút Gửi sáng, thẻ cam "Nhưng mình vừa thấy một lỗi trừ tiền…" có từ 0,0 s, đọc được trên điện thoại. Lời đọc bắt đầu 0,13 s; tim "thụp" 0,3 s; đẩy cận 0,3–0,9 s. Đạt.

| Hạng mục | Điểm | Nhận xét |
|---|---|---|
| Kịch bản | 8 | Truyện chạy rõ: mở → lỗi → do dự → ba câu hỏi → gửi → chờ → họp → đường thứ ba → chốt → chị Mai → hôm sau → bản sửa → bài học → câu hỏi. Giọng đọc nhanh, gần như liền mạch; cần thở ở vài nhịp. |
| Hình ảnh | 6 | Màn hình chat và lưới 118 ô tốt. Điện thoại quá nhỏ, chữ trong máy chỉ ~26 px. Cảnh họp: nhân vật nhỏ, nửa dưới khung trống. Chị Mai "liếc" chỉ là cái đầu mờ lơ lửng ở mép màn hình. |
| Âm thanh | 6 | Mức to ổn; SFX đủ vai. Chưa nghe được bằng tai — Whisper báo lệch ở 12/15 cảnh, xem từng cảnh đều là nghe nhầm chính tả ("có/gõ", "kẹo/kèo", "Học/Họp"), không thấy VieNeu thêm chữ. |
| Nhịp | 6 | Nhiều thẻ chữ (onScreenText) hiện muộn, ở < 2 s rồi cắt cảnh (check báo line_unread ở 10 chỗ). Khoảnh khắc "Đã trừ 25.000đ" hiện ở chữ cuối cùng của cảnh → chỉ 1,1 s. Takeaway 1,5 s đầu chỉ có tiêu đề. |

## Danh sách sửa (theo thứ tự ưu tiên)
1. Điện thoại to hơn (scale 0,72 → 0,86, căn giữa), chữ trong máy ≥ 40 px; nội dung tránh vùng phụ đề.
2. Cảnh họp (weigh/tu/decide): nhân vật to hơn, bảng gọn hơn, tay POV + tờ ghi chú trên bàn ở tiền cảnh (lấp nửa dưới, giữ góc nhìn thứ nhất), nhãn tên đặt ngay dưới người nói. Ở decide, bảng công tắc thay chỗ hai thẻ cũ, không che thẻ thứ ba.
3. hesitate: chị Mai ló đầu qua vách ngăn bàn (rõ, không mờ), mắt liếc sang.
4. Thẻ chữ hiện sớm hơn, đủ thời gian đọc; chữ nhỏ (thanh trên màn hình, nhãn tên người gửi, giờ điện thoại) ≥ 28 px hoặc đánh dấu là hoạ tiết.
5. bug: chuyển sang "Ví của Lan" sớm hơn, dòng đỏ hiện ở "vẫn", giữ ≥ 1,7 s; thêm 0,3 s cuối cảnh.
6. wait: tin "Họp nhanh 5 phút nhé." là hero → bong bóng to.
7. mai: bỏ hiệu ứng filter làm tối 1 khung khi bóng đèn bật; thẻ "Ổn ạ ⌫" to hơn.
8. takeaway: thẻ 1 hiện ngay đầu cảnh; không để chữ "rõ" rớt dòng.
9. question: dời dòng "Bạn chọn nút nào? Bình luận nhé!" vào dưới hai nút.
10. Phụ đề: không tách "hai chữ".
