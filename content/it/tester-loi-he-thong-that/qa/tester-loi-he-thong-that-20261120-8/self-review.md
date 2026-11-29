# Tự xem bản 8 — tester-loi-he-thong-that-20261120-8.mp4 (draft)

- ffprobe: h264 1080×1920, 30 fps, 72,2 s, 1 AAC; black/freeze: không. −15,0 LUFS, LRA 2,3 LU, đỉnh −1,4 dBFS. Khoảng lặng duy nhất là 0,4 s cuối video (nền tắt dần, cố ý).
- 4 mục đáng sửa của báo cáo độc lập bản 7 đã sửa và đã xem lại trên khung hình: confirm không còn tin nhắn che điện thoại (nhãn "Bản sửa" luôn thấy), regression giữ cảnh thành công ~1,5 s và ghi rõ hai ô, stopgap không cắt chữ, câu hỏi cuối để ô trống + "?".

## Điểm
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 9 | 8,5 | 7,5 | 8,5 |

## Lỗi tìm thấy khi tự xem (sửa trong bản 9)
1. Chữ được "gõ" ra (ô ghi chú ở cant-repro, dòng "Vì sao bài kiểm tra sót?" ở retro) hiện sẵn ký tự/chữ đầu tiên ngay từ đầu cảnh ("g" đè lên "Ví dụ: ít cay"; "Vì" đứng một mình ~1,5 s): GSAP không trả về chuỗi rỗng khi tua lại. Sửa: giá trị rỗng dùng ký tự rộng 0 (U+200B) — đã kiểm tra lại ở 13,7 s và 54,3–57 s.
