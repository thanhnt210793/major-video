# Self-review — tester-ngay-binh-thuong-20261120-5 (v5, draft)

Render: `videos/it/tester-ngay-binh-thuong/renders/tester-ngay-binh-thuong-20261120-5.mp4` · draft · render 2 m 08 s

## Format
1080×1920, 30 fps, h264 + aac 48 kHz stereo, 73.53 s. Loudness **−15.0 LUFS**, LRA 3.0 LU, true peak −1.3 dBTP. Silences ≥ 1 s: 39.1–40.2 (deliberate hold after "Đúng chỗ sáng nay mình hỏi") and 72.3–73.5 (end card).

## Scores
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8.5 | 8.5 | 8 | 8.5 |

## Fixed vs v4
- Voice clips static-gained to −13.5 LUFS (limiter −1.5 dBTP) to offset the mix-stage drop: overall −15.0 LUFS (v4 −15.9).
- Lunch scene monitor clock 12:00 → 15:00 (was 9:00). Takeaway tail trimmed to 6.2 s (no 1.3 s dead hold).

## Checked, no material problem
- Hook (`hook_0-3s_4fps.png`, `frame_0.0.png`): frame 0 fully composed; ticket + yellow **200.000đ** + sticky "Trước hay sau mã giảm giá?" + POV tag readable at 0.0 s; first word at 0.09 s; one SFX accent (pop) at 0.45 s.
- Every scene matches its storyboard visual and narration; story arc hook → question at 9:00 → boundary tests → bug at 15:00 on the morning's question → pushback → clear report → fix + retest → takeaway → closing question.
- Something changes every 2–6 s throughout; one hero per moment; overshoot only on stickers/ticks/icons (never on numbers).
- All Vietnamese text has diacritics; nothing clipped; captions one group at a time.

## Minor, not worth another round
- Lunch scene: phone is shown small (0.62×), so its "Đơn của bạn đang được giao" reads ~31 px.
- Some "15:10 / 15:20 / 15:30" clock labels are invented in-between times (fictional, harmless).

→ Content settled; next render is the full-quality final.
