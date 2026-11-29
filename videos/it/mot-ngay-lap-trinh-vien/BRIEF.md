---
workflow: faceless-explainer
flow: automation
storyboard: no
message: "Người xem hiểu một ngày làm việc thật của lập trình viên (viết code chỉ là một phần), những khó khăn và thuận lợi của nghề, ở mỗi bậc công việc và lương thay đổi ra sao, và cần học ngành gì, rèn kỹ năng gì để vào nghề."
destination: tiktok-youtube
aspect: 1080x1920
language: vi
audience: "Học sinh THCS/THPT đang tìm hiểu nghề nghiệp"
length: 3-5min
angle: narrative
narration: yes
vo_mode: verbatim
voice: "VieNeu-TTS 3.8.3 · Hải Đăng (người kể)"
---

## Intent
Video dài 3–5 phút đầu tiên của loạt "Một ngày làm <nghề>" (series `mot-ngay`). Người xem là lập trình viên: đi qua một ngày ở văn phòng (8:25 → 17:30, điểm nhấn hài hước là 40 phút đi tìm một dấu cách thừa), rồi tối về trả lời em họ qua tin nhắn về khó khăn, thuận lợi, vẽ bậc thang lương trên bảng trắng khi gọi video, và gợi ý ngành học, kỹ năng. Chủ kênh duyệt kịch bản trong chat ngày 29/10/2026 ("ok. bạn hãy sản xuất video."). Video chạy tự động: không dừng chờ ở kế hoạch, phác thảo hay bản xem trước.

## Assets
- ../../../content/it/mot-ngay-lap-trinh-vien/storyboard.json — kịch bản đã duyệt: 37 cảnh, lời đọc, chữ trên màn hình, hình ảnh, âm thanh và 43 mục nguồn. Đây là nguồn chính.
- assets/fonts/BeVietnamPro-*.ttf, assets/fonts/JetBrainsMono-Variable.ttf — phông của kênh (OFL).
- assets/voice/NN.wav — lời đọc VieNeu-TTS (giọng có sẵn Hải Đăng): mỗi cảnh chọn lượt sinh động nhất trong 4 lượt mà Whisper nghe đúng chữ.
- assets/sfx/*.mp3 — hiệu ứng CC0 từ thư viện kênh `assets/audio/sfx/` (giấy phép ghi trong `assets/LICENSES.md`).
- assets/bgm/bgm.wav — nhạc nền CC0 ghép từ `assets/audio/music/` (tools/music-bed.mjs).
- Hình vẽ dùng lại (vẽ bằng code trong tools/office.mjs, home.mjs, board.mjs, cùng bản vẽ với thư viện chung): tường văn phòng, dải bàn, màn hình, bàn phím, tay POV (`assets/2d/backgrounds/office-*.svg`, `devices/*`, `hands/*`), chị Mai (`characters/coworker-mai.svg`), vịt cao su (`props/rubber-duck.svg`), bàn học buổi tối, điện thoại và tay cầm điện thoại (`backgrounds/study-desk-night.svg`, `devices/smartphone.svg`, `hands/pov-hands-phone.svg`); anh Quân, phòng họp và ly trà sữa từ `videos/it/loi-production-sau-release/tools/gen-frames.mjs`.
- Hình vẽ mới cho video này: ly cà phê bốc khói, điện thoại nằm trên bàn, anh Quân ló đầu giơ ngón cái, bảng việc trong phòng họp, em họ (khung chat, gọi video, sticker), thẻ minh hoạ (con chip, cánh cửa hẹp, đồng hồ cát, cúp, kính lúp, nhà và văn phòng, ngã ba, vòng tròn, bóng nói, ba bàn tay, thư mục dự án, trang web lớp), bảng trắng bậc thang lương, tay cầm bút dạ, dải bốn phần ở góc.

## Customizations
- Lời đọc tạo sẵn bằng VieNeu-TTS (/career-voiceover); không chạy audio.mjs generate, không chạy sync-durations. Thời lượng từng cảnh lấy từ giọng đọc (tools/fit-durations.mjs) và ghi lại vào storyboard.json.
- Các khung được tạo bằng một bộ dựng chung (tools/gen-frames.mjs) thay vì mỗi khung một sub-agent, để các khung dùng chung bối cảnh, máy quay và dải bốn phần.
- Phụ đề lấy từ `narration`, ngắt theo cụm từ tiếng Việt (tools/caption-phrases.mjs).
- Thứ tự dựng: tools/expressive_takes.py → tools/pick-takes.mjs → tools/make-voice.mjs → tools/fit-durations.mjs → scripts/build-audio-meta.mjs → tools/sfx-plan.mjs → tools/music-bed.mjs → tools/build.mjs.

## Notes
- VO_MODE verbatim; 37 khung tương ứng 1:1 với 37 cảnh.
- Mô phỏng giáo dục hư cấu; không thêm thông tin nghề nào ngoài storyboard. Mọi con số trên màn hình kèm nguồn và năm như storyboard.
- Bảng màu kênh (assets/style.json): navy #0F1E33, navy nhạt #1B2E4A, xanh ngọc #14B8A6, trắng ngà #F5EFE4, cảnh báo #F2A93B, lỗi #E5534B, thành công #3FB68B.
