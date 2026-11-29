# Self-review — tester-ngay-binh-thuong-20261120-6 (v6, full quality)

Render: `videos/it/tester-ngay-binh-thuong/renders/tester-ngay-binh-thuong-20261120-6.mp4` · default quality (looks, CRF 16) · render 2 m 20 s · 22.6 MB

## Format
1080×1920, 30/1 fps, h264 + aac 48 kHz stereo, 73.53 s (storyboard `durationSeconds` 73.52 ✓). Loudness −15.0 LUFS, LRA 3.0 LU, true peak −1.3 dBTP; silences ≥ 1 s only at the payoff hold (39.1–40.2) and end card (72.3–73.5). blackdetect/freezedetect: no hits.

## Scores
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8.5 | 8.5 | 8 | 8.5 |

## Finding
- **Chat bubble partly hidden** at ≈14.6–16.0 s (end of "ask", start of "answer"): after the message is sent the input box keeps its 3-line height (typed text was only made transparent), covering the bubble's last line "giảm giá ạ?". Fix: hide the typed text with `display: none` on send so the box collapses → v7 (full quality).

Everything else identical to v5 (no material issues).
