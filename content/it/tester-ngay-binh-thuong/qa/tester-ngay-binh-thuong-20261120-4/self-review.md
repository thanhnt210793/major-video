# Self-review — tester-ngay-binh-thuong-20261120-4 (v4, draft)

Render: `videos/it/tester-ngay-binh-thuong/renders/tester-ngay-binh-thuong-20261120-4.mp4` · draft · render 2 m 28 s

## Format
1080×1920, 30 fps, h264 + aac 48 kHz stereo, 73.93 s. Loudness **−15.9 LUFS** (v3: −14.1), LRA 2.6 LU, true peak −3.7 dBTP.

## Scores
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8.5 | 8.5 | 7.5 | 8 |

## Fixed vs v3
- Scenes 6, 11, 14 use fresh VieNeu takes; Whisper now transcribes "Sát mốc", "các bước", "báo lỗi … Bắt lỗi" as scripted (v3 takes read as "mộc", "cấp", "bao/Bạn"). Old takes kept in the session scratchpad only.
- Number-line layout moved up: checklist line 3 ("… → tính phí giao hàng") and its "?" note fully visible in checks / routine.
- chị Mai nods at "Họp nhanh" (standup no longer static after the pan).

## Remaining (prioritised)
1. **Whole mix 1.8 dB quieter than v3** with identical per-clip gain — a constant offset across the timeline (checked per 0.25 s window: exactly −1.8 dB everywhere), i.e. a master-gain change inside the HyperFrames audio mix stage, not in our sources. Compensate: per-clip voice target −15 → −13.5 LUFS and re-measure.
2. 1.3 s silent hold at the end of the takeaway (68.6–69.9 s) — trim the takeaway minimum 6.6 → 6.2 s.
3. Lunch scene: monitor menu-bar clock shows "9:00" — should read 12:00.
