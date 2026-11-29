# Tự rà soát — tester-sau-ngay-phat-hanh-20261120-3 (draft)

Render: `videos/it/tester-sau-ngay-phat-hanh/renders/tester-sau-ngay-phat-hanh-20261120-3.mp4` · 77,83 s · −13,9 LUFS · đỉnh −1,3 dBTP · không khoảng lặng, không khung đen.

Bản này được một agent render-qa **độc lập** rà soát (báo cáo: `render-qa/qa-report.md`, kết luận FAIL với 2 lỗi chặn). Tự rà soát của mình ở bản 2 đã bỏ sót cả hai — ghi lại để rút kinh nghiệm: mình nhìn "khung nét đứt Đặt hàng" như một chú thích, còn người xem lần đầu thấy đó là cái nút đang hiện.

## Lỗi chặn (đồng ý hoàn toàn)
1. **found 29,7–35 s:** nhãn "Đặt hàng" màu cam nét đứt nằm giữa hai ngón cái → đọc như nút vẫn hiện, ngược với lời "bị đẩy khỏi màn hình". Phá bài học chính.
2. **confirm 53,6–55,4 s:** bản đã sửa trông như lỗi mới: nút che nửa "50.000đ", chữ "Nhà riêng" trượt dưới thanh giờ.

## Nên sửa (chọn lọc từ báo cáo + của mình)
- report ~47 s: phiếu lỗi và danh sách mờ chồng lên nhau → đợi phiếu bay xong mới hiện danh sách.
- Bà nội: điện thoại của bà che nửa mặt lúc bà cười; bàn tay cầm máy không có ngón ("cụt"); biểu tượng ảnh hỏng sau nhãn "Bản sửa đã phát hành"; "Đặt hàng" xuống 2 dòng; đồng hồ cuộc gọi đứng ở 00:09. Thể hiện bà: ấm, tôn trọng — giữ.
- feedback 12,9–18,1 s: "anh-chup.png" trông như chữ giữ chỗ → "Ảnh chụp màn hình"; thêm nhịp tô sáng "tự đặt một bát cháo".
- Đồng hồ lệch: nhãn 8:14 nhưng màn hình 8:15; màn hình đứng 8:15 ở mọi cảnh; điện thoại bà trong hồi tưởng hiện 8:30.
- relief: đẩy cận cắt chữ mép trái; thẻ góp ý mới cắt ngang tin nhắn của chị Mai.
- Chị Mai: thân là khối trắng không thấy tay, tai nghe quanh cổ giống gối kê cổ, gật đầu khó thấy, hai nhãn chồng nhau ở trên.
- payoff: câu "Mẹ tôi tự đặt được cháo rồi." hiện 3 lần cùng lúc (nhãn trên, thông báo, phụ đề); tim che dấu ngoặc.
- takeaway: danh sách 4 dòng (nơi khác 5 dòng, thiếu "Thông báo"); "Viết" mơ hồ.
- why: nhãn "Mặc định" che núm thanh trượt — đúng chỗ bằng chứng.
- insight: chấm bong bóng đè nhãn "Máy thử 4" và phụ đề.
- Tiếng ghế xoay 41,1 s gần to bằng giọng.

## Không sửa (ghi lý do)
- Tay trên bàn phím kiểu "găng tay": art dùng chung của cả kênh, các video IT khác cũng dùng; đổi ở một video sẽ lệch kênh. Ghi vào ghi chú cho chủ kênh.
- Khoảng trống dưới cùng ở các cảnh 6 máy / gọi video: vùng ~1650–1920 px là chỗ giao diện TikTok/Shorts che (mô tả, nút) — để trống có chủ đích.
- Thời lượng 77,8 s > 60 s: kịch bản 81 s đã được duyệt; không cắt cảnh khi không có người duyệt.
- "Không có nhạc nền": thực ra đã có nền room tone tự tạo (index.html `bgm-bed`), chỉ là `audio_meta.json` để `bgm: null` vì nền được trộn trong index; sẽ ghi rõ trong audio-manifest.

## Điểm
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8,5 | 6,5 (hai lỗi chặn kéo xuống) | 7,5 | 8 |
