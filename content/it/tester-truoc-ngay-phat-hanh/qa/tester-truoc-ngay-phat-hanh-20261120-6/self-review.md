# Tự xem lại — tester-truoc-ngay-phat-hanh-20261120-6.mp4 (bản cuối, chất lượng đầy đủ)

**Kỹ thuật:** 1080×1920, 30 fps, h264 + aac, 82,4 s (= storyboard.json `durationSeconds` sau khi đồng bộ). −14,1 LUFS, LRA 3,3 LU, đỉnh −1,6 dBFS (không clip). Không khung đen/đứng hình. 23,2 MB.

Nội dung giống bản 5 (chỉ khác chất lượng render). Xem lại toàn bộ 7 tấm contact sheet 2 khung/giây: không thấy chữ bị cắt, thiếu dấu, khung đen, hay đoạn > 8 s đứng yên.

| Hạng mục | Điểm |
|---|---|
| Kịch bản | 8 |
| Hình ảnh | 8 |
| Âm thanh | 7,5 |
| Nhịp | 7,5 |

**Kết luận:** hai lần xem liên tiếp (bản 5, bản 6) không còn vấn đề đáng kể → dừng. Chưa chạy `/career-qa` đầy đủ (fact-check độc lập) — để ở Bước 7 khi người duyệt chốt.

## Cần người nghe bằng tai
- Whisper nghe lệch ở 12/15 cảnh, đều có vẻ là nghe nhầm chính tả: "gõ"→"có" (cảnh 1, 4, 15), "bỏ kèo"→"kẹo" (12), "Họp nhanh năm phút nhé"→"Học 5 nha" (7), "kiểm thử"→"kiềm thư" (14). Nghe kỹ cảnh 7 và 12; nếu VieNeu đọc sai thật, sửa `ttsNarration` rồi tạo lại riêng cảnh đó.
- Mức SFX so với giọng (đã đo bằng số, chưa nghe).
