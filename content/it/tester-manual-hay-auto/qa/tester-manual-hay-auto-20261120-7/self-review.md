# Tự đánh giá — tester-manual-hay-auto-20261120-7 (bản 7, draft)

Render: `videos/it/tester-manual-hay-auto/renders/tester-manual-hay-auto-20261120-7.mp4` · 76,8 s · render 1 phút 40 giây · −13,5 LUFS.
Bản này sửa theo báo cáo render-qa độc lập của bản 6 (`../tester-manual-hay-auto-20261120-6/qa-report.md`). Đã xem 7 bảng 2 khung/giây (kỹ sheet_02, 04, 06), ảnh chụp thử ở các cảnh đã sửa; đo âm lượng từng đoạn.

## Điểm
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8 | 9 | 8 | 8 |

## Đã sửa so với bản 6 (theo thứ tự ưu tiên của QA)
1. **Hết khoảng lặng:** nền "room tone" tự tạo bằng ffmpeg (brown noise lọc thấp + pad sine La trưởng rất nhỏ), `assets/audio/music/room-tone-pad--inhouse-20261120.wav`, có dòng trong LICENSES.md và audio-manifest. Bản cho video (`assets/bgm/bed.wav`, `tools/make-bed.mjs`) ở −35 LUFS (giọng ≈ −13,5 → thấp hơn ≈ 21 dB; RMS khoảng nghỉ −33 dB so với giọng −16 dB), hạ thêm ≈ 10 dB ở ba nhịp dừng có chủ đích (13,2–14,1; 30,9–32,1; 61,3–62,3 s) và tắt dần 1,6 s cuối. silencedetect −50 dB: 0 khoảng lặng. Câu hỏi cuối giữ 1,4 s thay vì 1,8 s.
2. **turn:** đẩy cận 1,12 lấy tâm ở nhãn "12 bước báo đỏ", không cắt chữ bên trái; các dòng đỏ lần lượt (0,14 s/dòng) kèm hai nhịp viền đỏ quanh khung và viền đỏ giữ lại khi "12 bước!".
3. **suggest / maintain:** tờ checklist in "50 bước · lần 100" với tên bước thật trên bàn chị Mai (lấp nửa dưới khung); chị Mai đưa tay chỉ vào tờ giấy; tay áo khác màu áo nên thấy rõ cánh tay; các bước lặp tô xanh ngọc + nhãn "lặp lại → máy chạy". Maintain bỏ cú lia nhoè, thay bằng hai cú cắt (chị Mai → màn hình).
4. **slip:** bộ đếm đứng ở "Bước 37/50"; trang thử giữ giá sai 210.000đ suốt cảnh, có khung cam nét đứt quanh giá khi "khựng lại"; đẩy cận 1,15 vào dòng 37 + bảng giá, bộ đếm nằm trong khung.
5. **takeaway:** hai mảnh ghép có ngay từ 0–0,12 s, to hơn (×1,18), mỗi mảnh nảy nhẹ khi được nhắc tên; chữ nhỏ 34 px; kết luận thay cho "Ai hơn ai?" ở trên cùng.
6. **explore / found:** vẽ lại tay cầm điện thoại (lòng bàn tay đỡ góc dưới, ngón cái trên mép) và bàn tay phải có ngón trỏ bấm nút; điện thoại giữa hơn; phụ đề ở hai cảnh này hạ 110 px để thấy thanh điều hướng; đơn thứ hai rung + viền đỏ khung + nhãn đỏ "Trừ tiền 2 lần!"; ý "Bấm 2 lần" được khoanh đỏ thay vì gạch.
7. **automate:** danh sách mờ đi khi băng đỏ hiện (không còn chữ lấp ló); trình duyệt chuyển sang trang "Kiểm tra giá 210.000đ" chữ đỏ; đẩy cận không cắt đầu màn hình.
8. **question:** danh sách đứng yên, tối + nhoè sau thẻ câu hỏi.
9. Maintain: bỏ lia nhoè (xem 3).
10. **hook:** con trỏ dời khỏi chữ; huy hiệu cuộn 99 → 100 ở 0,35–0,65 s (không nảy).
11. **Liên mạch:** tổng tiền đơn 120.000đ; thanh tiêu đề đổi "So sánh · code kiểm thử" khi hiện code; learn cắt thẳng vào màn hình (không còn khung lia từ chị Mai).

## Vấn đề còn lại (ưu tiên)
1. check: khung so sánh chiếm nửa trên màn hình, nửa dưới trống; mũi tên giữa hai nút nhỏ; danh sách bấm tay còn lấp ló 1 khung khi chuyển.
2. report: nửa dưới màn hình trống (3 dòng nhỏ).
3. Nhỏ: tay chỉ của chị Mai hơi thẳng/cứng; trang thử ở routine bước 12 hiện form đăng nhập.
