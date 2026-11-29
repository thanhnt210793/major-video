# Mở đầu — it/tester-manual-hay-auto

## Chất liệu từ câu chuyện

- **Chi tiết cụ thể nhất:** danh sách 50 bước, lần thứ 100; bước 37 đánh dấu "đạt" theo thói quen; bấm "Đặt hàng" hai lần ra hai đơn.
- **Điều đang bị đe doạ:** lặp lại quá nhiều thì mắt người dễ lướt qua, lỗi có thể lọt (cảnh `slip`).
- **Điều video dạy:** máy lo phần lặp lại (`automate`), người lo phần khám phá (`explore`, `found`), nên không ai hơn ai (`takeaway`).
- **Điểm bắt đầu muộn nhất:** đang ở giữa danh sách 50 bước, lần thứ 100.

## Ba lựa chọn tốt nhất

| # | Kiểu | Khung đầu tiên | Chữ trên màn hình | Lời đọc (số âm tiết) | Trả lời ở cảnh |
|---|---|---|---|---|---|
| 1 ✅ | `oddly-specific` | Danh sách "Bước 1/50", huy hiệu lớn "Lần thứ 100", tay trên chuột | "Bằng tay hay tự động: ai hơn?" | "Năm mươi bước y hệt… lần thứ một trăm." (9) | `takeaway` |
| 2 | `curiosity-question` | Điện thoại hiện hai đơn hàng giống hệt, cạnh đó danh sách "50/50 đạt" | "50/50 đạt" | "Năm mươi bước đều đạt… sao vẫn lọt lỗi này?" (11) | `found` |
| 3 | `wrong-move` | Con trỏ bấm ô "Đạt" ở bước 37 khi giá tiền còn chưa hiện rõ | "Bước 37/50" | "Đánh dấu đạt… mà mình chưa nhìn kỹ." (9) | `suggest` → `automate` |

Điểm (Dừng lướt / Cụ thể / Vòng mở / Gần gũi / Nhanh / Khớp & trả lời):

1. 2 / 2 / 2 / 1 / 2 / 2 = **11/12**. Chữ trên màn hình mang đúng câu hỏi của người duyệt, và cảnh `takeaway` trả lời thẳng. Rủi ro: lời đọc không tự gợi câu hỏi, nên chữ trên màn hình phải hiện từ 0,0 s và đủ to.
2. 2 / 2 / 2 / 1 / 2 / 1 = **10/12**. Cần đổi cảnh: lỗi bấm hai lần được tìm ra trước khi có bộ tự động, nên "năm mươi bước đều đạt" phải hiểu là bước bấm tay. Dễ gây hiểu nhầm là máy bỏ sót lỗi.
3. 2 / 2 / 1 / 2 / 2 / 2 = **11/12**. Gần với học sinh, vì ai cũng từng làm bài theo thói quen. Nhưng cảnh `slip` sẽ bị lặp lại, nên phải gộp hai cảnh. Đây là thay đổi cấu trúc.

## Bị loại

- `myth-vs-reality` "Làm kiểm thử là ngồi bấm cả ngày? Không hẳn." Đạt 9/12, nhưng lời đọc tự trả lời ngay, và dễ bị hiểu là chê kiểm thử bằng tay.
- `relatable` "Bấm nút hai lần liền… có khi ra hai đơn hàng." Đạt 8/12, và tiết lộ lỗi ngay từ đầu, nên vòng mở đóng quá sớm.
- "Kiểm thử tự động lương cao hơn?" vi phạm luật 4 (câu kéo bằng lương).
- "Máy sắp thay người kiểm thử?" vi phạm luật 4 (gây sợ cho tương lai người xem) và luật 3 (không có nguồn).
