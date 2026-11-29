# Mở đầu — it/tester-sau-ngay-phat-hanh

## Chất liệu từ câu chuyện

- **Chi tiết cụ thể nhất:** danh sách kiểm tra sau phát hành xanh 5/5, nhưng góp ý đầu tiên của khách lại là "Mẹ tôi tìm mãi không thấy nút Đặt hàng"; năm máy thử đều thấy nút; ảnh khách gửi có chữ to bất thường; bát cháo.
- **Điều đang bị đe doạ:** một người dùng thật (mẹ của khách) không tự đặt được món, dù mọi bài kiểm tra đều đạt.
- **Điều video dạy:** phát hành chưa phải vạch đích; người dùng thật dùng theo cách nhóm chưa nghĩ tới, và góp ý của họ trở thành bài kiểm tra mới (`mai`, `report`, `takeaway`).
- **Điểm bắt đầu muộn nhất:** 8:15, ngay khi thẻ góp ý hiện lên trên danh sách toàn dấu tích xanh.

## Ba lựa chọn tốt nhất

| # | Kiểu | Khung đầu tiên | Chữ trên màn hình | Lời đọc (số âm tiết) | Trả lời ở cảnh |
|---|---|---|---|---|---|
| 1 ✅ | `curiosity-question` | Danh sách "Kiểm tra sau phát hành" 5 dấu tích xanh, phía trước là điện thoại với thẻ góp ý "Mẹ tôi tìm mãi không thấy nút Đặt hàng." | "Sáng sau ngày phát hành · 8:15" | "Xanh hết cả… mà khách không thấy nút Đặt hàng?" (10) | `found` |
| 2 | `result-first` | Máy thử để chữ to hết cỡ, nút "Đặt hàng" bị khuất khoanh cam; góc màn hình là bong bóng hồi tưởng điện thoại của bà nội | "Sáng sau ngày phát hành" | "Lỗi khó nhất hôm nay… mình tìm ra nhờ bà nội." (11) | `insight` → `found` |
| 3 | `oddly-specific` | Năm điện thoại thử xếp hàng, mỗi máy một dấu tích xanh; bên cạnh là ảnh khách gửi, chỗ nút để trống | "Máy thử: 5/5 · Máy khách: 0" | "Năm máy thử đều thấy nút… máy của khách thì không." (12) | `found` |

Điểm (Dừng lướt / Cụ thể / Vòng mở / Gần gũi / Nhanh / Khớp & trả lời):

1. 2 / 2 / 2 / 1 / 2 / 2 = **11/12**. Một câu hỏi người xem không đoán được (vì sao đạt hết mà vẫn hỏng?), hình, chữ và lời cùng nói một khoảnh khắc. Cảnh `found` trả lời đúng câu hỏi. Rủi ro: "xanh hết cả" chỉ rõ nghĩa khi dấu tích xanh to và nổi ngay từ 0,0 s.
2. 2 / 2 / 2 / 2 / 2 / 1 = **11/12**. Gần gũi nhất với học sinh (ai cũng từng chỉnh điện thoại cho ông bà), nhưng lộ trước nút bị khuất ở khung đầu, nên cú "à ra thế" ở cảnh `found` yếu đi, và cần câu nối "Quay lại lúc 8 giờ…" ở cảnh 2.
3. 2 / 2 / 2 / 1 / 1 / 2 = **10/12**. Rất cụ thể, nhưng 12 âm tiết làm chữ "không" rơi sau 2 s, và con số "5/5 · 0" hơi giống bảng điểm.

## Bị loại

- `pov-stakes` "POV: bạn kiểm tra ứng dụng sáng sau ngày phát hành" (vòng 1). Đạt 7/12: khung đầu là cảnh chuẩn bị, chưa có vấn đề, điều bị đe doạ còn mơ hồ.
- `result-first` "Lỗi hôm nay… do một bà cụ bảy mươi tuổi tìm ra." (vòng 2). Đạt 9/12, nhưng dễ nghe như đem người lớn tuổi ra làm trò cười (luật 5), và nói luôn đáp án nên mất cú bất ngờ.
- `myth-vs-reality` "Tưởng phát hành xong là được nghỉ? Không hẳn." (vòng 4). Đạt 8/12: chung chung, tự trả lời ngay, không có chi tiết cụ thể.
- `relatable` "Điện thoại ông bà bạn có để chữ to hết cỡ không?" (vòng 4). Đạt 9/12, nhưng lộ nguyên nhân lỗi ngay câu đầu, vòng mở đóng quá sớm.
- `countdown` "Phát hành xong 12 tiếng… và tin nhắn đầu tiên đến." (vòng 3). Đạt 8/12: không có hạn chót thật, sự gấp gáp không liên quan đến phần trả lời.
