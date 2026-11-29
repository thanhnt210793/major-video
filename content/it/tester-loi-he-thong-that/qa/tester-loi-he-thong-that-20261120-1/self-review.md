# Tự xem bản 1 — tester-loi-he-thong-that-20261120-1.mp4 (draft)

- ffprobe: h264 1080×1920, 30 fps, 75,3 s, 1 luồng AAC. Không có khung đen/đứng hình (blackdetect/freezedetect trống).
- Âm lượng: −15,4 LUFS, LRA 2,6 LU. Không có khoảng lặng ≥0,4 s ở −40 dB (nền room tone lấp các chỗ cắt). Ở −35 dB chỉ có 3 chỗ: 18,7–19,2 s (nhịp lặng sau "Khách đã gõ gì mà mình chưa gõ?", cố ý), 38,2–38,6 s (cuối stopgap, cố ý), đuôi video.
- Mở đầu: khung 0 đủ (danh sách kiểm tra "Đạt", thẻ đỏ "Đặt món thất bại", tay trên bàn phím, nhãn "Hệ thống thật · 11:30 trưa"); 0,45 s thẻ đỏ rung + viền đỏ + tiếng bíp; máy quay đẩy vào thẻ 0,3–0,9 s. Lời đọc bắt đầu 0,06 s.

## Điểm
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8 | 7 | 7 | 7,5 |

## Chỗ một bạn 15 tuổi có thể lướt đi
- 60,1–62 s (new-tests): màn hình chỉ có một dòng ở trên, 2/3 màn hình trống trong 2 s.
- 65,7–66,3 s (takeaway): khung đầu chỉ có lưới và 4 điện thoại, chưa có gì xảy ra.

## Lỗi cần sửa
1. Đầu ngón tay phải lấp ló ở mép dưới trước khi tay đưa vào (đầu cảnh cant-repro 14,2 s và same-bug 38,7–41 s): `handIn` bắt đầu ở +1150 px, chưa đủ ra ngoài khung.
2. Cảnh mai, 9,5–10,3 s: khi xoay ghế, màn hình máy tính trống trơn (chỉ thanh tiêu đề) → giữ nội dung cảnh alarm (38 đơn, dòng "Đạt" khoanh cam).
3. new-tests: thêm dòng "Dữ liệu thử cũ: ghi chu 1 · abc · test" (mờ) ngay từ đầu để màn hình không trống và để thấy rõ "cũ → mới".
4. takeaway: hai con lỗi đã nằm trên lưới từ khung đầu, hai con rơi tiếp; cảnh có chuyển động ngay.
5. Phiếu báo lỗi (report) và danh sách 24 bài (regression) chữ còn nhỏ trên điện thoại → đẩy cận nhẹ.
6. loudness.txt cắt mất dòng True peak (sửa review.sh).

## Đạt
- Bước ngoặt giữa video (same-bug) có cú hích hình ảnh: đẩy cận ô địa chỉ, chờ, thẻ đỏ + viền đỏ + rung + nhãn "Lỗi mới · chưa khách nào gặp"; thẻ đỏ rơi đúng chữ "cũng lỗi".
- Số trên màn hình khớp lời đọc (38, 3/3, 24/24); dữ liệu khách ẩn "Khách ***"; biểu tượng vẽ SVG.
- Chị Mai có tay, cử chỉ mở tay rồi chỉ vào điện thoại thử; miệng mấp máy theo từng chữ.
- Phụ đề không che thanh dưới điện thoại, không có nhóm một chữ.
