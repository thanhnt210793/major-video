# POV: Kiểm thử phần mềm — 50 bước lặp lại lần thứ 100, bằng tay hay tự động?

Bản tổng hợp được tạo từ `storyboard.json`; tệp JSON vẫn là nguồn chính. Trạng thái: **cho phép dựng bản xem thử**. Người duyệt đọc và duyệt ở `kichban/it/6-tester/kichban_tester-manual-hay-auto_final.md`.

## 1. Đối tượng và mục tiêu

- **Đối tượng:** học sinh THCS/THPT tò mò về nghề kiểm thử phần mềm.
- **Mục tiêu:** Hiểu người kiểm thử phần mềm làm gì, và vì sao kiểm thử bằng tay với kiểm thử tự động không bên nào hơn bên nào: máy lo phần lặp lại, người lo phần khám phá và suy xét, nên một nhóm cần cả hai, và code kiểm thử cũng cần được bảo trì khi ứng dụng thay đổi.
- **Định dạng:** 87,2 giây, 1080×1920, 14 cảnh. POV một người kiểm thử phần mềm mới vào nghề tại văn phòng, dùng lại bối cảnh bàn làm việc và chị Mai (nay là trưởng nhóm kiểm thử) của các video IT trước. Giọng nghiêm túc, rõ ràng, không hài.
- **Câu hỏi kết:** Bạn thích tự tay tìm lỗi, hay viết code cho máy?

## 2. Các thông tin cần kiểm chứng

| Mã | Nội dung | Nguồn | Trạng thái |
|---|---|---|---|
| fact-001 | Kiểm thử hồi quy (regression testing) là kiểm tra lại sau mỗi thay đổi phần mềm (kể cả sau khi sửa lỗi) để xác nhận thay đổi đó không gây ra vấn đề, kể cả ở những phần không bị sửa. | https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf | đã kiểm chứng (high) |
| fact-002 | Bộ kiểm thử hồi quy được chạy lại nhiều lần và lớn dần qua mỗi lần phát hành, nên rất nên tự động hoá; tự động hoá giúp giảm việc lặp lại bằng tay, tránh những sai sót đơn giản của con người nhờ chạy lần nào cũng như nhau, và cho người kiểm thử thêm thời gian để nghĩ ra những phép thử mới, sâu hơn. | https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf | đã kiểm chứng (high) |
| fact-003 | Kiểm thử tự động không thay thế hoàn toàn kiểm thử của con người: dù tự động hoá nhiều, vẫn cần kiểm thử bằng tay, nhất là từ góc nhìn người dùng; dựa vào công cụ quá mức là bỏ qua tư duy phản biện của con người. | https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf | đã kiểm chứng (high) |
| fact-004 | Kiểm thử khám phá (exploratory testing) là vừa nghĩ ra, vừa thực hiện, vừa đánh giá phép thử trong lúc người kiểm thử tìm hiểu sản phẩm; nó bổ sung cho các cách kiểm thử có kịch bản và giúp tìm ra những hành vi không có trong kịch bản nào. | https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf | đã kiểm chứng (high) |
| fact-005 | Kiểm thử tự động là viết kịch bản kiểm thử (code) để công cụ tự điều khiển phần mềm, ví dụ các công cụ như Selenium hay Playwright tự điều khiển trình duyệt web. | https://www.selenium.dev/documentation/ | đã kiểm chứng (medium) |
| fact-006 | Kiểm thử tự động phải bỏ công để làm và để duy trì: kịch bản kiểm thử cần được bảo trì; các bài kiểm thử chạy qua giao diện dễ vỡ, một thay đổi của ứng dụng có thể làm hỏng nhiều bài kiểm thử cùng lúc và phải sửa lại; và một kết quả báo lỗi có thể hoá ra không phải lỗi thật của phần mềm. | https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf | đã kiểm chứng (high) |
| fact-007 | Nhân vật "mình" (người kiểm thử mới vào nghề), chị Mai (trưởng nhóm kiểm thử), ứng dụng bán hàng, danh sách 50 bước, lần kiểm tra thứ 100, bước 37, việc đánh dấu theo thói quen, hai tuần học và viết code (tờ lịch Ngày 1 → Ngày 14), thời gian chạy vài phút (3 phút), việc máy báo đỏ ở bước 37 vì giá hiện sai (120.000đ thành 210.000đ), một tuần sau 12 bước báo đỏ vì nút "Thanh toán" đổi tên thành "Đặt hàng" trong khi ứng dụng vẫn đúng, việc sửa một dòng code cho khớp, các ý tưởng thử (tên có dấu dài, mạng chập chờn, bấm hai lần), lỗi bấm "Đặt hàng" hai lần tạo hai đơn và trừ tiền hai lần, và bước 51 là tình huống hư cấu để dẫn chuyện. | — | tình huống giả lập |

## 3. Kịch bản từng cảnh

| Thời gian (giây) | Lời đọc | Chữ trên màn hình | Hình ảnh | Âm thanh | Hình vẽ dùng lại | Hiệu ứng (mã) |
|---|---|---|---|---|---|---|
| 0–3,6 | 50 bước y hệt… lần thứ 100. | Kiểm thử bằng tay hay tự động: ai hơn? | Khung đầu tiên (0,0 s): màn hình máy tính đã mở danh sách "Kiểm tra trước khi phát hành" gồm các ô đánh dấu, dòng trên cùng "Bước 1/50"; góc phải có huy hiệu lớn màu cam "Lần thứ 100"; hai tay POV đặt trên bàn phím và chuột; chữ trên màn hình đã có sẵn. 0,3–0,9 s: máy quay đẩy nhẹ vào huy hiệu "Lần thứ 100" (chuyển động duy nhất), huy hiệu bật sáng một lần (không nảy, vì là con số) cùng tiếng "cạch" của chuột. | Một tiếng "cạch" chuột rõ đúng lúc huy hiệu "Lần thứ 100" bật sáng; nền yên tĩnh của văn phòng. | backgrounds/office-wall-wide.svg, backgrounds/office-desk-band.svg, devices/desktop-monitor.svg, devices/keyboard-mouse.svg, hands/pov-hands-keyboard.svg | mouse-click |
| 3,6–10,4 | Mình làm kiểm thử phần mềm. Trước mỗi bản cập nhật, mình tự tay bấm lại từng bước, xem phần cũ còn chạy đúng không. | Có thay đổi → kiểm tra lại phần cũ | Con trỏ chuột đi lần lượt qua các bước trên trang thử của một ứng dụng bán hàng chung chung: đăng nhập, tìm sản phẩm, thêm vào giỏ, thanh toán; mỗi bước xong thì ô tương ứng trong danh sách được đánh dấu xanh. Bộ đếm "Bước 4/50" → "Bước 12/50" chạy nhanh. | Tiếng chuột "cạch cạch" đều đặn theo từng bước, hơi đơn điệu. | backgrounds/office-desk-band.svg, devices/desktop-monitor.svg, devices/keyboard-mouse.svg, hands/pov-hands-keyboard.svg | mouse-click |
| 10,4–16,8 | Bước 37… mình đánh dấu "đạt" theo thói quen, rồi khựng lại: mình đã nhìn kỹ chưa nhỉ? | Đánh dấu theo thói quen | Bộ đếm dừng ở "Bước 37/50". Con trỏ bấm vào ô đánh dấu "Đạt" rất nhanh, rồi khựng lại; máy quay đẩy chậm vào màn hình của bước 37, nơi giá tiền hiện ra chỉ một thoáng trước khi ô đã được đánh dấu. Hai tay POV dừng trên chuột. Sau câu hỏi, giữ yên khung hình chừng nửa giây, chỉ con trỏ còn nhấp nháy. | Tiếng "cạch" rồi im bặt; một tiếng trầm ngắn khi mình giật mình. | devices/desktop-monitor.svg, devices/keyboard-mouse.svg, hands/pov-hands-keyboard.svg | mouse-click, tension-hit |
| 16,8–23,2 | "Bước nào lặp lại y hệt, em viết code cho máy chạy thay. Còn mắt em, để dành tìm lỗi mới." _(giọng Trúc Ly)_ | Kiểm thử tự động: viết code để máy chạy lại các bước | Xoay ghế sang bàn bên: chị Mai (nhãn tên "Chị Mai · trưởng nhóm kiểm thử") nhìn sang màn hình của mình, gật đầu, chỉ vào danh sách 50 bước. Khi chị nói, các bước lặp lại trong danh sách sáng lên màu xanh ngọc. | Tiếng ghế xoay nhẹ; giọng chị Mai (giọng nữ) điềm tĩnh, rõ ràng. | backgrounds/office-wall-wide.svg, backgrounds/office-desk-band.svg, characters/coworker-mai.svg | chair-swivel |
| 23,2–29,6 | Hai tuần liền, mình biến từng bước bấm tay thành dòng lệnh… chạy hỏng thì sửa, sửa xong lại chạy. | Tự động hoá: phải bỏ công trước | Góc màn hình có tờ lịch nhỏ lật từ "Ngày 1" đến "Ngày 14". Trình soạn code mở bên trái danh sách 50 bước: mỗi bước bấm tay được viết thành vài dòng lệnh, các dòng hiện dần theo tiếng gõ. Giữa chừng có một lần chạy thử hiện dòng chữ màu vàng cam, mình sửa một dòng, chạy lại thì dòng đó chuyển xanh. Hai tay POV gõ phím, nhịp đều, không vội. | Tiếng gõ phím đều, xen tiếng tích tắc nhẹ khi tờ lịch lật; không có tiếng báo lỗi to, chỉ là công việc kiên nhẫn. | devices/desktop-monitor.svg, devices/keyboard-mouse.svg, hands/pov-hands-keyboard.svg | keyboard-typing, clock-tick |
| 29,6–37,8 | Mình bấm chạy. Cả 50 bước xong trong ba phút… và máy báo đỏ: đúng bước 37, chỗ hôm trước mình đánh dấu "đạt"! | Bước 37: giá hiện sai | Tờ lịch ở góc dừng ở "Ngày 14". Mình bấm chạy: bên phải, một trình duyệt tự bấm qua các bước rất nhanh, không có tay người; bộ đếm chạy 1→50, đồng hồ nhỏ ghi "3 phút". Mọi dòng xanh, trừ một dòng đỏ: "Bước 37 · Giá mong đợi 120.000đ · Thực tế 210.000đ". Máy quay đẩy nhẹ vào dòng đỏ, rồi một khung nhỏ hiện lại ô "Đạt" mình đã đánh dấu ở bước 37 hôm trước. Giữ yên khung hình chừng nửa giây. | Một tiếng "cạch" khi bấm chạy, rồi tiếng các bước tự chạy lướt nhanh; đến dòng đỏ thì một tiếng báo lỗi ngắn và mọi thứ khựng lại. | devices/desktop-monitor.svg, devices/keyboard-mouse.svg, hands/pov-hands-keyboard.svg, icons/success-tick.svg | mouse-click, error-beep |
| 37,8–43,4 | Một tuần sau, máy báo đỏ cả loạt: 12 bước! Ứng dụng hỏng hết rồi sao? | Một tuần sau: 12 bước đỏ cùng lúc | Sáng sớm, màn hình kết quả tự động: hàng loạt dòng chuyển đỏ cùng lúc, bộ đếm "12 bước báo đỏ" màu cam. Máy quay đẩy nhanh một nhịp vào bộ đếm, rồi dừng. Hai tay POV rời bàn phím. | Vài tiếng báo lỗi dồn liền nhau, rồi một tiếng trầm ngắn; sau đó im hẳn. | devices/desktop-monitor.svg, devices/keyboard-mouse.svg, hands/pov-hands-keyboard.svg | error-beep, tension-hit |
| 43,4–51 | Mình bấm tay thử lại: ứng dụng vẫn chạy đúng! Hoá ra nút "Thanh toán" đã đổi tên thành "Đặt hàng", còn code vẫn tìm chữ cũ. | Ứng dụng đúng, code kiểm thử đã cũ | Mình tự tay bấm lại trên trang thử: đăng nhập, thêm vào giỏ, thanh toán, mọi thứ chạy đúng, đơn hàng tạo bình thường. Rồi màn hình chia đôi: bên trái ảnh trang cũ với nút "Thanh toán", bên phải trang mới với cùng nút ấy giờ ghi "Đặt hàng"; trong code, một dòng có chữ "Thanh toán" được tô vàng. | Tiếng chuột "cạch" chậm rãi theo từng bước bấm tay; yên tĩnh, tập trung. | devices/desktop-monitor.svg, devices/keyboard-mouse.svg, hands/pov-hands-keyboard.svg | mouse-click |
| 51–56,6 | "Máy chỉ làm đúng điều em dặn. Ứng dụng đổi thì code kiểm thử cũng phải sửa theo." _(giọng Trúc Ly)_ | Code kiểm thử cũng cần bảo trì | Chị Mai ghé sang, nhìn màn hình, gật đầu. Mình sửa đúng một dòng: "Thanh toán" → "Đặt hàng", bấm chạy lại; 12 dòng đỏ lần lượt chuyển xanh, bộ đếm về "50/50". Hàng loạt dòng đỏ chỉ chuyển xanh sau khi chị Mai nói xong câu đầu, để mỗi lúc chỉ có một điểm nhấn. | Giọng chị Mai điềm tĩnh; vài tiếng gõ phím ngắn khi sửa dòng code, rồi một tiếng "ting" nhẹ khi các dòng chuyển xanh. | backgrounds/office-desk-band.svg, characters/coworker-mai.svg, devices/desktop-monitor.svg | keyboard-typing, success-chime |
| 56,6–64,6 | Máy lo phần lặp lại, mình thử những điều chưa có trong danh sách: tên có dấu thật dài, mạng chập chờn, bấm nút hai lần thật nhanh… | Kiểm thử khám phá: vừa nghĩ vừa thử | Mình cầm điện thoại thử (nhãn nhỏ góc màn hình "Bản thử") của ứng dụng bán hàng: nhập một cái tên có dấu thật dài, bật chế độ mạng chập chờn (biểu tượng sóng yếu), rồi đưa ngón tay lên nút "Đặt hàng". Bên cạnh, một tờ ghi chú nhỏ viết tay "Nếu… thì sao?" với ba dòng ý tưởng được gạch lần lượt. | Tiếng chạm màn hình điện thoại nhẹ, đều; nhịp chậm, tập trung. | devices/smartphone.svg, hands/pov-hands-phone.svg | phone-tap |
| 64,6–71,4 | Bấm "Đặt hàng" hai lần liền… ra hai đơn, trừ tiền hai lần. Danh sách 50 bước không hề có bước này. | Bấm 2 lần → 2 đơn hàng | Ngón tay chạm "Đặt hàng" hai lần thật nhanh. Màn hình "Đơn hàng của tôi" hiện hai đơn giống hệt nhau, cùng giờ, cùng số tiền, mỗi đơn đều ghi "Đã trừ tiền"; nhãn "Bản thử" vẫn hiện ở góc, cho thấy đây là tiền thử, không phải khách thật. Hai đơn được khoanh viền cam. Máy quay đẩy nhẹ vào hai đơn. Giữ yên khung hình chừng nửa giây sau câu cuối. | Hai tiếng chạm liền nhau; một tiếng báo lỗi ngắn khi đơn thứ hai hiện ra. | devices/smartphone.svg, hands/pov-hands-phone.svg | phone-tap, error-beep |
| 71,4–76,2 | Mình báo lỗi cho nhóm, rồi thêm bước này để máy kiểm tra từ lần sau. | Lỗi mới → thêm bước 51 cho máy | Quay về máy tính: phiếu báo lỗi "Bấm Đặt hàng 2 lần tạo 2 đơn" được gửi cho nhóm; ngay sau đó, trong danh sách kiểm tra tự động xuất hiện thêm dòng "Bước 51: bấm Đặt hàng 2 lần → chỉ 1 đơn", bộ đếm đổi thành "51 bước". | Tiếng gõ phím ngắn; tiếng "ting" khi phiếu báo lỗi được gửi đi. | devices/desktop-monitor.svg, devices/keyboard-mouse.svg, hands/pov-hands-keyboard.svg | keyboard-typing, notification |
| 76,2–83,4 | Vậy ai hơn ai? Máy giỏi lặp lại, không mệt. Người giỏi hỏi: nếu làm khác đi thì sao? Cần cả hai. | Không ai hơn ai: cần cả hai | Màn hình chia đôi bằng hình vẽ đơn giản: bên trái biểu tượng trình duyệt tự chạy với nhãn "Máy: lặp lại, không mệt", bên dưới dòng nhỏ "làm đúng điều được dặn"; bên phải bàn tay cầm điện thoại với nhãn "Người: hỏi 'nếu… thì sao?'". Hai nửa trượt lại gần, khớp với nhau như hai mảnh ghép. | Yên tĩnh; một tiếng "póc" nhẹ khi hai mảnh ghép khớp vào nhau. | icons/success-tick.svg | soft-pop |
| 83,4–87,2 | Bạn thích tự tay tìm lỗi, hay viết code cho máy? | Bạn chọn kiểu nào? Bình luận nhé! | Quay lại bàn làm việc, màn hình hiện bộ kiểm tra tự động đang chạy xanh; thẻ câu hỏi hiện giữa màn hình. | Yên tĩnh, chỉ một tiếng "póc" nhẹ khi thẻ câu hỏi hiện ra. | backgrounds/office-desk-band.svg, devices/desktop-monitor.svg | soft-pop |

## 4. Mở đầu

- **Kiểu:** `oddly-specific`, chi tiết lạ mà cụ thể. Người kiểm tra tiếng Việt chấm 10/12. Không đổi khi kéo dài video.
- **Khung đầu tiên:** danh sách "Bước 1/50" và huy hiệu lớn "Lần thứ 100" đã hiện sẵn, hai tay đặt trên bàn phím và chuột. Chữ "Kiểm thử bằng tay hay tự động: ai hơn?" hiện từ 0,0 s.
- **Lời đọc:** "Năm mươi bước y hệt… lần thứ một trăm." (9 âm tiết, khoảng 2,8 giây trong cảnh 3,6 giây).
- **Lời hứa:** lặp lại 50 bước bằng tay đến lần thứ 100 thì sao, và bằng tay với tự động thì ai hơn? Cảnh `slip` trả lời vế đầu, cảnh `takeaway` (`hook.payoffSceneId`) trả lời vế sau.
- **Cú lật giữa video (37,8 giây, cảnh `turn`):** vì video dài hơn 60 giây, giữa video có câu hỏi mới: "Một tuần sau, máy báo đỏ cả loạt: 12 bước! Ứng dụng hỏng hết rồi sao?" Cảnh `check` và `maintain` trả lời: ứng dụng vẫn đúng, chỉ code kiểm thử đã cũ, phải sửa theo. Cú lật này làm câu "ai hơn ai?" khó hơn: máy vừa thắng ở bước 37, giờ lại báo nhầm.
- **Hai cách dự phòng** (chi tiết trong `hook-options.md`):
  - `curiosity-question`: "50 bước đều đạt… sao vẫn lọt lỗi này?"
  - `wrong-move`: "Đánh dấu "đạt"… mà mình chưa nhìn kỹ."
- **Khi dựng:** huy hiệu "Lần thứ 100" và bộ đếm "12 bước báo đỏ" chỉ bật sáng hoặc phóng nhẹ, không nảy, vì là con số.

## 5. Giọng đọc và phát âm

- **Người kể:** giọng Hải Đăng của kênh. **Chị Mai** ở cảnh `suggest` và `maintain` dùng giọng Trúc Ly, giống các tập trước.
- **Nhịp đọc:** tính theo 4,4 âm tiết/giây, cộng khoảng 0,3 giây cho mỗi chỗ ngắt "…", ".", "?", "!" hoặc ":". Mỗi cảnh còn dư 0,4–1,2 giây để thở; các cảnh `slip`, `automate`, `turn`, `found` có ghi giữ yên khung hình sau câu cuối.

| Cảnh | Âm tiết (lời đọc TTS) | Thời lượng | Giọng |
|---|---|---|---|
| hook | 9 | 3,6 | Hải Đăng |
| routine | 25 | 6,8 | Hải Đăng |
| slip | 20 | 6,4 | Hải Đăng |
| suggest | 21 | 6,4 | Trúc Ly |
| learn | 20 | 6,4 | Hải Đăng |
| automate | 28 | 8,2 | Hải Đăng |
| turn | 17 | 5,6 | Hải Đăng |
| check | 26 | 7,6 | Hải Đăng |
| maintain | 17 | 5,6 | Trúc Ly |
| explore | 27 | 8,0 | Hải Đăng |
| found | 23 | 6,8 | Hải Đăng |
| report | 16 | 4,8 | Hải Đăng |
| takeaway | 22 | 7,2 | Hải Đăng |
| question | 11 | 3,4 | Hải Đăng |

- **Cách đọc:**
  - "code" đọc là "cốt" ở các cảnh suggest, check, maintain, question; phụ đề vẫn viết "code". Nếu khi nghe thử "cốt" nghe lạ, đổi cả phụ đề lẫn lời đọc thành "lập trình".
  - Số đọc thành chữ: 50 → "năm mươi", 100 → "một trăm", 37 → "ba mươi bảy", 12 → "mười hai".
  - Bỏ ngoặc kép quanh "đạt", "Đặt hàng", "Thanh toán" trong lời đọc.
- **Báo khác lời sẽ gặp nhưng không phải lỗi:** khi so lời đọc thật với kịch bản, các cặp sau sẽ bị báo khác nhau, nhưng đó là do cách đọc ở trên: 50/năm mươi, 100/một trăm, 37/ba mươi bảy, 12/mười hai, code/cốt.
- **Cần nghe kỹ:** "cốt" không được nghe như "cốt truyện"; giọng phải lên ở "nhỉ?", "rồi sao?" và ở câu hỏi cuối; "thanh toán" và "đặt hàng" trong cảnh `check` đọc như tên nút, hơi nhấn; có chữ "đổi tên thành" để người nghe hiểu đó là tên nút.

## 6. Điểm còn chưa chắc chắn

- Không có thông tin nào chưa kiểm chứng. Kiểm tra chặt đã đạt.
- **fact-006 mới** (kiểm thử tự động cần bỏ công và bảo trì; bài kiểm thử qua giao diện dễ vỡ khi ứng dụng đổi; báo lỗi có thể không phải lỗi thật): nguồn ISTQB §6.2, §2.1.4, §5.5 và Martin Fowler "Test Pyramid", mở ngày 19/11/2026. Nên chạy lại `fact-checker` độc lập cho fact-006 trước khi đăng.
- Các trích dẫn từ tài liệu ISTQB được đọc qua bản chuyển sang chữ. Trước khi đăng, nên có người mở bản PDF gốc, đối chiếu lại các câu trích.
- Lương nghề kiểm thử (theo ITviec 2025-2026: trung vị Tester 28,8 triệu, dưới 1 năm kinh nghiệm 14,15 triệu) đã tìm được nguồn nhưng **không** đưa vào video. Video tập trung vào cách làm việc và tránh dùng lương để kéo người xem.
- Bản 86,8 giây chỉ còn 3,2 giây dưới giới hạn 90 giây. Sau khi tạo giọng đọc thật, nếu tổng vượt 90 giây, cắt bớt khoảng nghỉ ở `explore` và `learn` trước.

## Vấn đề còn mở

- Người duyệt cần xem lại 4 cảnh mới (`learn`, `turn`, `check`, `maintain`) và bản kịch bản trong `kichban/` chưa được cập nhật theo bản kéo dài.


Approved by Theo (Thanh Nguyen) on 2026-11-19 for building review videos (chat: "Hãy thực hiện generate ra 5 videos… tôi sẽ review sau khi có 5 videos đó"). The reviewer will still review the content after watching; the Duyệt box in the kichban file is left for them.
