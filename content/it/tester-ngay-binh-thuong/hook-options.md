# Mở đầu — it/tester-ngay-binh-thuong

## Chất liệu từ câu chuyện

- **Chi tiết cụ thể nhất:** dòng yêu cầu "miễn phí giao hàng cho đơn từ 200.000đ"; giỏ 210.000đ trừ mã 20.000đ còn 190.000đ mà vẫn miễn phí; câu "Trên máy anh vẫn chạy mà em!".
- **Điều đang bị đe doạ:** một câu chữ mơ hồ có thể biến thành lỗi thật (cảnh `found`), và một lời báo lỗi mơ hồ có thể thành cãi nhau (cảnh `pushback`).
- **Điều video dạy:** đọc kỹ, hỏi sớm (`ask`, `answer`), thử sát mốc (`checks`), báo lỗi rõ (`report`, `repro`), cùng một đội (`takeaway`).
- **Điểm bắt đầu muộn nhất:** lúc mình đang nhìn chằm chằm vào con số "200.000đ" và dán tờ giấy nhớ hỏi.

## Ba lựa chọn tốt nhất

| # | Kiểu | Khung đầu tiên | Chữ trên màn hình | Lời đọc (số âm tiết) | Trả lời ở cảnh |
|---|---|---|---|---|---|
| 1 ✅ | `curiosity-question` | Thẻ yêu cầu, "200.000đ" tô vàng, giấy nhớ cam "Trước hay sau mã giảm giá?" | "POV: một ngày bình thường làm kiểm thử" | "Đơn từ hai trăm nghìn… là trước hay sau khi trừ mã giảm giá?" (14) | `answer` (câu trả lời) → `found` (vì sao quan trọng) |
| 2 | `oddly-specific` | Điện thoại "Bản thử": tạm tính 190.000đ, "Phí giao hàng: Miễn phí" khoanh cam | "Mong đợi: 15.000đ" | "Trừ mã xong còn một trăm chín mươi nghìn… mà vẫn miễn phí giao hàng?" (16) | `found` → `report` |
| 3 | `result-first` | Khung chat: "Trên máy anh vẫn chạy mà em!" ở trên, "Phiếu rõ quá, cảm ơn em" ở dưới | "Từ câu này… đến câu này" | "Trên máy anh vẫn chạy mà… mười phút sau, anh cảm ơn mình." (14) | `repro` |

Điểm (Dừng lướt / Cụ thể / Vòng mở / Gần gũi / Nhanh / Khớp & trả lời):

1. 2 / 2 / 2 / 2 / 2 / 1 = **11/12**. Ai từng đặt đồ ăn cũng gặp "miễn phí giao hàng từ … đ" và mã giảm giá, nên học sinh hiểu ngay và tự đoán thử. Câu hỏi nghe nhỏ, nhưng cảnh `found` cho thấy lỗi nằm đúng chỗ đó: đây là cú ngoặt của video. Trừ 1 điểm "Khớp & trả lời" vì câu trả lời đúng nghĩa đen đến sớm (14 s, cảnh `answer`); vòng mở thật ("vì sao câu này quan trọng?") phải nhờ chữ và giọng lên ở dấu hỏi. Rủi ro: khung đầu là một câu hỏi chứ chưa phải sự cố, nên tờ giấy nhớ phải bật lên trước 0,9 s và đủ to.
2. 2 / 2 / 2 / 2 / 1 / 2 = **11/12**. Mạnh nhất về "sự cố", nhưng tiết lộ lỗi ngay, nên cảnh `ask`/`answer` buổi sáng phải kể lại dạng hồi tưởng — cấu trúc rối hơn và mất cú ngoặt "đúng chỗ mình hỏi sáng nay". 16 âm tiết, từ khoá "miễn phí" rơi sau giây thứ 2.
3. 2 / 1 / 2 / 1 / 2 / 2 = **10/12**. Hài, gần gũi kiểu "đổ tại máy", nhưng câu "trên máy anh vẫn chạy" đã dùng ở video `loi-production-sau-release`, nên lặp lại trong loạt; và mở bằng câu của lập trình viên dễ bị đọc là đặt người kiểm thử đối đầu lập trình viên.

## Bị loại

- `myth-vs-reality` "Tưởng kiểm thử chỉ ngồi bấm bấm? Sáng nay mình chỉ… đọc." Đạt 8/12: chung chung, gần với tập `tester-manual-hay-auto`, và dễ bị hiểu là chê việc bấm thử.
- `countdown` "9 giờ họp, 3 giờ chiều đã thấy lỗi." Đạt 7/12: ngày bình thường không có đồng hồ đếm ngược thật; dễ lấn sang tập "trước ngày phát hành".
- `wrong-move` "Đọc lướt yêu cầu… rồi cứ thế kiểm tra." Đạt 9/12, nhưng nhân vật làm sai ở đầu thì phải đổi cả câu chuyện; video này muốn cho thấy thói quen đúng.
- "Một câu hỏi lúc 9 giờ… cứu cả bản cập nhật." Phóng đại (vi phạm luật 2: video không có cảnh "cứu bản cập nhật") và lấn sang tập "trước ngày phát hành".
