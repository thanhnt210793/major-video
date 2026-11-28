# Checklist trước khi đăng — loi-production-sau-release-20261028-8.mp4

Theo `ai-career-pov-2d-pipeline.md` §9. Ngày kiểm tra: 28/10/2026.
✅ = Claude đã kiểm tra, có bằng chứng · ❌ = chưa đạt · 👤 = cần người xem.

Kết luận: **không có mục ❌**. Video sẵn sàng đăng khi người duyệt xác nhận các mục 👤.

## Nội dung và kiểm chứng
- ✅ **Có mục tiêu học tập rõ ràng.** `learningObjective` trong storyboard.json; câu hỏi kết ở cảnh `question`.
- ✅ **Mỗi thông tin quan trọng có nguồn đáng tin cậy.** 10 mục `verified`: Google SRE, Atlassian, git, MDN, Twelve-Factor, GitHub, GitLab. Fact-checker mở lại toàn bộ ngày 28/10/2026, tất cả vẫn đúng. Các ghi chú nguồn đã sửa theo góp ý của fact-checker.
- ✅ **Không có claim chưa xác minh.** `validate-storyboard.mjs --strict` đạt.
- 👤 **Tách bạch thông tin thực tế và tình huống giả lập.** Trong hồ sơ đã tách rõ: fact-009 ghi mọi chi tiết hư cấu. Trên video không có nhãn "hư cấu". Khi đăng, ghi vào phần mô tả, ví dụ: "Tình huống hư cấu, dựa trên cách các nhóm phần mềm thật xử lý sự cố."
- ✅ **Không minh họa hành động nguy hiểm.** Nhóm IT không thuộc nhóm nhạy cảm về an toàn. Đoạn code duy nhất là một dòng sửa lỗi đúng.

## Hình ảnh 2D
- ✅ **Tỷ lệ 9:16 và độ phân giải đúng.** 1080×1920, h264, 30 fps, 1818 khung (qa-report.md).
- ✅ **Bàn tay, thiết bị, bố cục và màu sắc nhất quán.** Cùng một bàn làm việc, một đôi tay và một bảng màu suốt video. Riêng cảnh 13 là phòng họp, có chủ đích.
- ✅ **Chuyển động phục vụ nội dung.** Đoạn đứng yên lâu nhất khoảng 3,3 s. Hai đoạn giữ hình (36,0–38,2 s và câu hỏi cuối) là có chủ đích.
- 👤 **Không có chữ lỗi, vật thể thừa hoặc thành phần bị cắt.** Dấu tiếng Việt đúng hết, chữ chạy dưới khớp lời đọc ở cả 14 cảnh. Còn vài chỗ nhỏ không chặn việc đăng (qa-report.md, N1–N9):
  - chữ bị cắt mép khi máy quay đẩy vào, ở cảnh sếp và cuối cảnh phát hành lại;
  - bộ đếm đỏ đè lên đồng hồ;
  - lúc phát hiện lỗi, chú thích "minh · thứ Ba" che dòng báo lỗi;
  - chị Mai và anh Quân giữ nguyên dáng từ 16 s đến 45 s.

  Người duyệt đã chấp nhận bản này ngày 28/10. Nếu muốn sửa thì làm một lần dựng nữa.
- ✅ **Tất cả asset có nguồn và giấy phép phù hợp.** 32 file nhạc và hiệu ứng trong audio-manifest.json đều là CC0 1.0 và đều có dòng trong assets/LICENSES.md. Giọng đọc là giọng có sẵn của VieNeu (Apache-2.0). Hình vẽ bằng code cho kênh.

## Âm thanh
- 👤 **TTS phát âm đúng tiếng Việt và thuật ngữ.** Bốn giọng VieNeu. Nghe kỹ chữ "code", "Bản cũ" và "code vừa gộp". Lúc đối chiếu, Whisper nghe nhầm vài chữ (số đọc thành chữ số, "bạn/bản"); đây là lỗi nghe của Whisper, không phải lỗi giọng, nhưng cần tai người xác nhận.
- ✅ **Lời dẫn không bị cắt.** Chữ cuối kết thúc ở 59,76 s. 0,1 s cuối chỉ còn khoảng −53 dBFS.
- 👤 **Nhạc nền không lấn lời.** Tổng −17,0 LUFS, LRA 3,8 LU, đỉnh −1,6 dBTP, nhạc được hạ xuống dưới giọng. Cần tai người xác nhận. Từ 40,49 s đến 41,66 s im lặng hoàn toàn, ngay lúc anh Quân gật đầu; nghe thử xem có giống mất tiếng không.
- 👤 **SFX khớp hành động.** 32 tiếng hiệu ứng đã đặt theo từng chữ trong lời đọc (tools/sfx-plan.mjs). Cần xem và nghe cùng lúc để xác nhận.
- ✅ **Đã kiểm tra giấy phép và yêu cầu ghi công.** CC0 không yêu cầu ghi công (cột `attribution: No` trong manifest).

## Xuất bản
- ✅ **Độ dài.** 60,6 s. §9 ghi 30–60 s; giới hạn của kênh được nâng lên 70 s ngày 27/10/2026 (CLAUDE.md).
- 👤 **Phụ đề dễ đọc trên màn hình điện thoại.** Có 4 cụm chữ hiện dưới 0,4 s. Xem trên điện thoại. Khi đăng, xem thử dải chữ trên cùng (y ≈ 100–185) và phụ đề (y ≈ 1707–1812) có bị giao diện TikTok/Shorts che không.
- ✅ **Hook xuất hiện trong 1–3 giây đầu.** Khung 0 đã đủ hình, bộ đếm đọc được từ 0,0 s. Chữ "Mười" bắt đầu ở 0,07 s.
- ✅ **Có câu kết hoặc câu hỏi gợi tương tác.** Cảnh `question`.
- 👤 **Đã xem toàn bộ video sau khi render.** Claude đã xem các bảng khung hình 2 khung/giây. Người duyệt xem trọn video trên điện thoại.
- ✅ **Đã lưu source, manifest, asset và bản render.** Mã nguồn, manifest và asset đã đẩy lên GitHub (commit 73ea133). Các bản render, kể cả bản này, nằm trong `videos/it/loi-production-sau-release/renders/` trên máy này; git không lưu render.
- 👤 **Không khiến người xem nhầm mô phỏng thành footage thật.** Toàn bộ là hình vẽ 2D phẳng, không có cảnh quay thật hay hình AI tả thực. Kèm dòng "Tình huống hư cấu" ở phần mô tả như trên.
