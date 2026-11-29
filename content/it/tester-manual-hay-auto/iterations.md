# Các vòng chỉnh sửa — it/tester-manual-hay-auto

## Kéo dài lên 75–90 giây (19/11/2026)

Lý do: người duyệt thấy dưới 1 phút thì câu chuyện chưa nói hết. Giới hạn kênh nay là 30–90 giây; quá 60 giây thì cần một cú lật thứ hai ở giữa video.

Điểm xuất phát: 59 giây, 10 cảnh. Giữ nguyên mở đầu, mạch chính và các câu đã qua kiểm tra. Thêm 4 cảnh:
- `learn`: hai tuần biến từng bước bấm tay thành dòng lệnh, chạy hỏng thì sửa. Cho thấy tự động hoá phải bỏ công trước (trước đây chỉ là nửa câu "Hai tuần viết code").
- `turn` (cú lật giữa video, 37,8 giây): một tuần sau máy báo đỏ 12 bước. "Ứng dụng hỏng hết rồi sao?"
- `check`: bấm tay thử lại, ứng dụng vẫn đúng; nút "Thanh toán" đã đổi thành "Mua ngay", code kiểm thử vẫn tìm chữ cũ.
- `maintain`: chị Mai: "Máy chỉ làm đúng điều em dặn. Ứng dụng đổi, code kiểm thử cũng phải sửa theo." Nguồn mới: fact-006 (ISTQB §6.2, §2.1.4, §5.5; Martin Fowler "Test Pyramid"), đã kiểm chứng.

### Vòng 1 — tổng 90,0 → 88,4 giây
- Người xem 15 tuổi / biên tập: 90 giây chạm trần, không còn chỗ cho giọng đọc thật. Câu kết luận lặp lại nguyên câu của chị Mai ("chỉ làm đúng điều được dặn") nên thừa; bỏ khỏi lời đọc, chỉ giữ thành dòng chữ nhỏ trong hình. `takeaway` 8,4 → 7,2 giây.
- Ngôn ngữ / sự thật: `check` dài (29 âm tiết), rút còn 26: "Hoá ra nút "Thanh toán" đã đổi thành "Mua ngay", còn code vẫn tìm chữ cũ." `automate` đổi "chỗ mình từng đánh dấu" thành "chỗ hôm trước mình đánh dấu" cho tự nhiên hơn, và có thêm khung nhỏ hiện lại ô "Đạt" của cảnh `slip` để khoảnh khắc này có chỗ thở.

### Vòng 2 — 88,4 → 87,4 giây
- Biên tập: `learn` nói thay vì cho thấy ("Viết code không dễ như mình tưởng"). Hai tuần và vòng chạy hỏng/sửa đã đủ cho thấy cái giá; câu mới: "Hai tuần liền, mình biến từng bước bấm tay thành dòng lệnh… chạy hỏng thì sửa, sửa xong lại chạy." Chữ trên màn hình "Tự động hoá: phải bỏ công trước" giữ ý.
- Sự thật: kiểm lại fact-006 khớp từng ý trong `learn`, `turn`, `check`, `maintain`; câu của chị Mai dựa thêm vào fact-003 (kiểm thử tự động luôn là kiểm thử theo kịch bản). Không có con số chung nào về chi phí bảo trì.

### Vòng 3 — 87,4 → 86,8 giây
- Biên tập: cắt bớt khoảng nghỉ dư ở `routine`, `found`, `learn`; gộp nhãn "Một tuần sau" vào chữ trên màn hình của `turn` để cảnh chỉ có một dòng chữ.
- Ngôn ngữ: kiểm lại lời đọc TTS (12 → "mười hai", code → "cốt" ở `check`, `maintain`), bỏ ngoặc kép trong lời đọc. Chạy `validate-storyboard.mjs --strict`: đạt.

Kết quả: 86,8 giây, 14 cảnh.
