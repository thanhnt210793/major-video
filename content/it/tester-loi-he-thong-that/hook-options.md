# Mở đầu — it/tester-loi-he-thong-that

## Chất liệu từ câu chuyện

- **Chi tiết cụ thể nhất:** dòng "Ô ghi chú cho quán · Đạt · mình · thứ Hai" nằm cạnh thẻ đỏ "Đặt món thất bại"; 38 đơn lỗi giờ cơm trưa; ghi chú của khách có quả ớt, trái tim, hai tay chắp, còn dữ liệu thử của mình chỉ là "ghi chu 1 · abc · test".
- **Điều đang bị đe doạ:** khách không đặt được món ngay giờ cao điểm, ở đúng phần mình đã đánh dấu "đạt" (cảm giác "mình đã kiểm tra rồi mà…").
- **Điều video dạy:** làm lỗi hiện lại (`cant-repro` → `repro`), báo lỗi rõ (`report`), thử bản sửa và phần cũ (`confirm`), sửa cách kiểm tra chứ không tìm người để trách (`retro`), kiểm thử không chứng minh được là hết lỗi (`takeaway`).
- **Điểm bắt đầu muộn nhất:** lúc thẻ đỏ hiện ngay cạnh dấu tick xanh của chính mình.

## Ba lựa chọn tốt nhất

| # | Kiểu | Khung đầu tiên | Chữ trên màn hình | Lời đọc (số âm tiết) | Trả lời ở cảnh |
|---|---|---|---|---|---|
| 1 ✅ | `in-medias-res` | Dòng "Ô ghi chú cho quán · Đạt" có tick xanh, đè lên là thẻ đỏ lớn "Đặt món thất bại" | "Hệ thống thật · 11:30 trưa" | "Mình đã đánh dấu đạt… vậy mà khách không đặt được món." (14) | `clue` |
| 2 | `curiosity-question` | Chia đôi: điện thoại "Bản thử" xanh "Đặt món thành công" / điện thoại khách đỏ "Đặt món thất bại", cùng một món | "Cùng một món, khác kết quả" | "Mình thử thì đặt được… sao khách thử lại lỗi?" (11) | `clue` |
| 3 | `oddly-specific` | Ô ghi chú "ít cay nha shop" + quả ớt, cạnh đó bộ đếm "38 đơn thất bại" | "11:30 · giờ cơm trưa" | "Một quả ớt… làm hỏng ba mươi tám đơn trưa nay." (11) | `clue` → `repro` |

Điểm (Dừng lướt / Cụ thể / Vòng mở / Gần gũi / Nhanh / Khớp & trả lời):

1. 2 / 2 / 2 / 2 / 1 / 2 = **11/12**. Tick xanh "Đạt" và thẻ đỏ cùng hiện ở khung 0 nên mâu thuẫn hiện ra ngay bằng hình; lời đọc đặt người xem vào đúng cảm giác của người kiểm thử (đây là tập nhìn từ phía người kiểm thử). "Không đặt được món" là chuyện học sinh hiểu ngay. Trừ 1 điểm Nhanh: câu 14 âm tiết, chữ "không đặt được món" rơi vào khoảng 2,4–3 s; bù lại, khung 0 đã cho thấy lỗi.
2. 2 / 1 / 2 / 2 / 2 / 2 = **11/12**. Ngắn, rõ, câu hỏi đúng thứ cảnh `clue` trả lời. Nhưng thiếu chi tiết "mình đã đánh dấu đạt", tức thiếu nỗi day dứt của người kiểm thử; dễ giống tập "làm việc ở máy mình thì chạy" của lập trình viên (it/loi-production-sau-release, cảnh "Ơ kìa… trên máy mình vẫn chạy ngon lành mà!"). Giữ làm dự phòng.
3. 2 / 2 / 2 / 2 / 2 / 1 = **11/12**. Lạ và vui, rất hợp học sinh hay dùng biểu tượng cảm xúc. Nhưng nói ngay "quả ớt" là lộ nút thắt của cảnh `clue`, vòng mở chuyển thành "vì sao ớt lại làm hỏng" — vẫn có lực, nhưng mất khoảnh khắc vỡ lẽ ở giữa video. Dùng được nếu muốn video vui hơn và chuyển nút thắt sang "vì sao bài kiểm tra bỏ sót".

## Bị loại

- `pov-stakes` "POV: bạn là người kiểm thử, và 38 đơn vừa lỗi" — 9/12; đổi người kể sang "bạn" ở chữ trên màn hình và nghe nặng nề, dễ gây áp lực.
- `countdown` "Giờ cơm trưa… mỗi phút thêm vài đơn lỗi." — 8/12; tạo gấp gáp nhưng phần trả lời (dữ liệu thử) không liên quan đến đồng hồ.
- `result-first` "Dữ liệu thử của mình vừa có thêm… một quả ớt." — 8/12; quá khó hiểu ở giây đầu nếu chưa biết chuyện.
- "Lỗi này là do mình bỏ sót?" — vi phạm luật 5 (chỉ vào người có lỗi) và đi ngược thông điệp "không tìm người để trách".
- "Một sai lầm khiến công ty mất cả trăm đơn hàng" — vi phạm luật 4 (giật gân) và có số liệu không có thật trong truyện.
