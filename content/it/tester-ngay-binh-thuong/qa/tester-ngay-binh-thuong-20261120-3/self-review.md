# Self-review — tester-ngay-binh-thuong-20261120-3 (v3, draft)

Render: `videos/it/tester-ngay-binh-thuong/renders/tester-ngay-binh-thuong-20261120-3.mp4` · draft · render 2 m 17 s

## Format
1080×1920, 30 fps, h264 + aac 48 kHz stereo, 74.17 s. Loudness −14.1 LUFS, LRA 2.5 LU, true peak −1.8 dBTP. Silences ≥ 1 s: only the payoff hold (39.4–40.4) and end hold (72.9–74.2).

## Scores
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8 | 8 | 7.5 | 8 |

## Fixed vs v2
- Guess pause now has an audible tick-tock every 0.5 s (≈ −33…−37 dB RMS between voice lines).
- Text-heavy monitor scenes pushed in to 1.14×: chat bubbles 34–43 px effective, bug-report fields ~31 px — readable at phone size.
- Takeaway: pills lift, team row (mình · chị Mai · anh Tú, 190 px avatars) + "Cả đội cùng thắng" sits under chị Mai instead of on her face.

## Remaining (prioritised)
1. **Checklist line 3 clipped** (checks/routine/found, 26–39 s): "210.000đ − mã 20.000đ = 190.000đ → tính phí / giao hàng" wraps and its second line is cut by the bottom of the screen; the "?" note next to it is also below the visible area. Move the whole number-line layout ~80 px up.
2. **Possible TTS slips** flagged by Whisper and confirmed by re-transcribing two fresh takes: scene 6 "Sát mốc" heard as "mộc", scene 11 "các bước" as "cấp bước", scene 14 "báo lỗi"/"Bắt lỗi" as "bao lỗi"/"Bạn lỗi". The fresh takes transcribe correctly → swap in (06 alt2, 11 alt2, 14 alt1). Needs human ears to confirm.
3. Minor: repro opens with a 0.25 s fade of the chat window (reads as a dip); acceptable.
