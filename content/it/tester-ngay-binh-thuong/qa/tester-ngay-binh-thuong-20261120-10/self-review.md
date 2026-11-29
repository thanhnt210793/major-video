# Self-review — tester-ngay-binh-thuong-20261120-10 (v10, FINAL, full quality)

Render: `videos/it/tester-ngay-binh-thuong/renders/tester-ngay-binh-thuong-20261120-10.mp4` · default quality (looks, CRF 16) · render 2 m 10 s · 22.2 MB

## Format
| | expected | actual |
|---|---|---|
| video | 1080×1920, 30 fps | h264 1080×1920, 30/1 ✓ |
| duration | storyboard 66.96 s (re-synced) | 66.97 s ✓ |
| audio | one stream | aac 48 kHz stereo ✓ |

Loudness −13.4 LUFS integrated, LRA 2.9 LU, true peak −1.7 dBTP. No silence ≥ 0.3 s below −50 dB anywhere (room-tone bed + ≤ 0.3 s cut gaps). blackdetect/freezedetect: no hits. `validate-storyboard --strict`: OK (one heuristic warning: the syllable estimate says the hook narration overruns 2.81 s; the real clip is 2.68 s and fits).

## Scores
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8.5 | 9 | 8.5 | 9 |

## Fixed vs v9
- Takeaway: chị Mai lets the card go to "Xong" (card text stays readable), then points at the three habit pills as they pop.
- Seated chị Mai (scene 04) gets a soft outline on her sleeves and blouse, so her arms read. The outline is added at build time; the shared asset file is unchanged.
- Question scene monitor clock 17:30 (was 9:00).

## Status of the independent QA items (v7 report)
S1 ✓ bed + tight gaps · S2 ✓ hook slap by 0.7 s, shorter pause, no clock · S3 ✓ one clean lunch beat, 15:00 only at the jump · S4 ✓ "?" at 0.5 s, shrug figure, "Ai đúng?" · S5 ✓ phone top/badge visible, connected hands, no show-through · S6 ✓ · S7 ✓ · S8 ✓ (visual only) · S9 ✓ (only "À…", "Đạt!" stand alone) · S10 ✓ · S11 ✓ · S12 ✓ · S13 ✓ · S14 ignored as instructed (66.96 s, within 30–90 s).

## Minor, not worth another round
- First ~0.2 s of the question scene: chị Mai's arm is back at the board pose while the pan blur is on (barely visible).
- Lunch phone is small (0.62×); its text reads ~31 px.

## Needs human review
Voices (Hải Đăng / Trúc Ly / Quốc Tuấn) balance and pronunciation ("Tú", "mốc", numbers); the hook's shortened "…" pause (0.2 s, an audio edit) sounds natural; the bed level (should be felt, not heard) on a phone; the comedic "hả?".
