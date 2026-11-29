# Mở đầu — it/tester-truoc-ngay-phat-hanh

Chế độ: **bản nháp**. Phương án đứng đầu đã được đưa vào cảnh 1. Người duyệt có thể đổi sang một trong hai phương án dự phòng khi duyệt kịch bản.

## Chất liệu từ câu chuyện

- **Chi tiết cụ thể nhất:** ô soạn tin đã gõ sẵn "Ổn ạ", ngón tay lơ lửng trên Enter, 16:30, "9:00 sáng mai lên nhé!"; bạn Lan bỏ kèo trà sữa phút chót mà vẫn bị trừ 25.000đ.
- **Điều đang bị đe doạ:** cả nhóm đang vui vì sắp phát hành; nói ra thì sợ làm mọi người phải chờ, im thì khách có thể mất tiền thật (cảnh `hesitate`).
- **Điều video dạy:** nói rõ rủi ro, ai bị, có hay gặp không, nặng cỡ nào (`speak-up`, `send`), để cả nhóm cùng quyết (`decide`); người kiểm thử "bật đèn" chứ không "chặn cửa" (`mai`).
- **Điểm bắt đầu muộn nhất:** khoảnh khắc sắp bấm gửi chữ "Ổn ạ".

## Ba lựa chọn tốt nhất

| # | Kiểu | Khung đầu tiên | Chữ trên màn hình | Lời đọc (số âm tiết) | Trả lời ở cảnh |
|---|---|---|---|---|---|
| 1 ✅ | `wrong-move` | Khung chat: anh Quân hỏi "Bản cuối ổn chưa em? 9:00 sáng mai lên nhé!", ô soạn tin đã gõ "Ổn ạ", ngón tay trên Enter, nhãn 16:30 | "Nhưng mình vừa thấy một lỗi…" | "Chỉ cần gõ chữ ổn… là sáng mai phát hành." (10) | `hesitate` → `decide` |
| 2 | `relatable` | Điện thoại thử: "Lan đã rời nhóm", dòng đỏ "Đã trừ 25.000đ" | "16:30 · Sáng mai phát hành" | "Bỏ kèo trà sữa rồi… mà vẫn bị trừ tiền?" (10) | `bug` → `decide` |
| 3 | `countdown` | Danh sách kiểm tra "118/118 đạt", một ô mới còn đỏ, nhãn "Phát hành: 9:00 sáng mai" | "Còn 16 tiếng" | "Một trăm mười tám ô xanh… còn một ô đỏ." (10) | `speak-up` → `decide` |

Điểm (Dừng lướt / Cụ thể / Vòng mở / Gần gũi / Nhanh / Khớp & trả lời):

1. 2 / 1 / 2 / 2 / 2 / 2 = **11/12**. Đặt ngay vào câu hỏi chính của tập: gõ "ổn" cho êm hay nói ra? Ai cũng từng gõ "ok" trong nhóm chat cho xong chuyện. Chữ trên màn hình mở vòng thứ hai (lỗi gì?) và cảnh `bug` trả lời ở giây 8–14, nên người xem có thêm một cái móc giữa chừng. Điểm Cụ thể chỉ 1 vì lỗi chưa được nêu ở 0–3 s. Rủi ro: TTS phải đọc rõ "chữ ổn" là một từ được trích; nghe lại khi tạo giọng.
2. 2 / 2 / 1 / 2 / 2 / 2 = **11/12**. Vui và rất gần học sinh ("bỏ kèo trà sữa"). Nhưng vòng mở về lỗi đóng ngay ở cảnh 3, còn câu hỏi thật của tập (nói hay im) không có trong mở đầu, nên đoạn giữa dễ hụt hơi. Chuyện "bỏ kèo" đã được giữ làm cảnh `bug` và câu đùa ở cảnh `next-day`.
3. 2 / 1 / 1 / 1 / 2 / 2 = **9/12**. Đúng không khí trước ngày phát hành, nhưng "một ô đỏ" còn trừu tượng và gần với mở đầu của tập `tester-manual-hay-auto` (danh sách bước, bộ đếm). Dễ trùng hình.

## Bị loại

- `pov-stakes` "POV: bạn là người kiểm thử. Cả nhóm chờ mình nói ổn… nhưng mình vừa thấy lỗi." 9/12: lời đọc 15 âm tiết, chữ chốt rơi sau 3 s; chữ "POV: bạn là…" lặp lại ý của lời đọc.
- `myth-vs-reality` "Tưởng người kiểm thử là người nói không được phát hành…" Loại: cần nguồn cho vế "thực tế" về mọi công ty, và dễ biếm hoạ nghề.
- `result-first` "Mình vừa đề nghị tắt tính năng mới nhất… trước giờ phát hành." 8/12: phải thêm câu nối "Quay lại lúc 15:00…", và kể trước kết quả làm mất hồi hộp ở cảnh `decide`.
- "Một lỗi làm công ty mất tiền tỷ" vi phạm luật 3 (không có nguồn) và luật 4 (giật gân).
- "Phát hành hay hoãn: người kiểm thử quyết?" vi phạm luật 2: trong truyện, cả nhóm quyết, không phải người kiểm thử.
