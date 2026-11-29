# Self-review — tester-ngay-binh-thuong-20261120-8 (v8, draft)

Render: `videos/it/tester-ngay-binh-thuong/renders/tester-ngay-binh-thuong-20261120-8.mp4` · draft · render 2 m 28 s
Addresses the independent render-qa pass on v7 (`../tester-ngay-binh-thuong-20261120-7/qa-report.md`), S1–S6, S8–S13.

## Format
1080×1920, 30 fps, h264 + aac 48 kHz stereo, 66.96 s (storyboard timings to be re-synced). Loudness −13.4 LUFS, LRA 2.9 LU, true peak −1.7 dBTP. **No silence anywhere** (silencedetect −50 dB / 0.3 s: none) — v7 had 12 gaps of 0.4–1.2 s.

## Scores
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8.5 | 8.5 | 8.5 | 9 |

## Fixed vs v7 (QA item → change)
- **S1** Room-tone bed: self-generated in-house (`assets/audio/music/room-tone-bed--inhouse-tester-20261120.wav`, FFmpeg lavfi only, LICENSES.md row added; the video-1 agent's room-tone file has no LICENSES row, so it was not used). Per-video cut `assets/bgm/bed.wav` at −36 LUFS (≈ 20–22 dB under the voice), −8 dB dips in the guess pause and the payoff hold, 1 s fade-out. Cut gaps tightened to ≤ ~0.3 s (TAIL 0.08 s, voice offset 0.04 s); found → pushback hold 1.1 s → ~0.4 s. Total 73.5 s → 67.0 s.
- **S2** Hook: frame 0 = ticket + highlighted 200.000đ + POV tag; the sticky "Trước hay sau mã giảm giá?" slaps on at 0.48–0.70 s (pop + 4-frame shake) — visible event before 0.8 s. "…" pause cut from 0.48 s to 0.2 s (audio edit of 01.wav, original in `assets/voice-raw/`). Hook monitor clock removed.
- **S3** Lunch: one clean beat — opaque lunch strip (three boxes + "Cơm trưa cả nhóm") over a 90 % dimmed desk, phone with the order tracker; tag shows only "12:00 Cơm trưa", switching to "15:00 Bản thử mới" at "3 giờ chiều" with a hard cut to the desk; the toast is now compact top-right and leaves the panel title readable.
- **S4** Pushback: tension tag "Ai đúng?" (storyboard onScreenText changed, coordinator-directed), big "?" lands at 0.5 s into the beat, anh Tú shown as a clear shrug figure (palms up).
- **S5** Phone push-ins anchored at the phone top (scale 1.10 / 1.06 from y 240): status bar and "Bản thử" stay visible. Phone hands: skin "hand backs" drawn under the phone so the shared pov-hands-phone fingers connect to a hand; step counter moved inside the phone width (no finger show-through). Phone clocks follow the scene clock (15:10).
- **S6** Number line: chips below the panel title, axis label no longer struck by the 200k tick, 16 px gap between 199k/200k chips, dashed checklist placeholders fill the lower panel during the guess.
- **S8** 15.000đ set up visually in scene 06 ("199.000đ → phí giao hàng 15.000đ", "… = 190.000đ → phí 15.000đ"); no narration change.
- **S9** Captions without quote marks; single-word groups merged (partly — see below).
- **S10** HUD pills cut with the scene (no fade → no empty pill); question scene has no lone clock.
- **S11** Typing hand motion doubled (±16 px) on every typing cue.
- **S12** "Dễ?" 76 px.
- **S13** Tú's screenshot is a readable mini cart (Món ăn / Mã giảm / Tạm tính 190.000đ / Phí giao Miễn phí, circled).

## Remaining (prioritised)
1. **S7** chị Mai is still the same seated, armless shot in 02, 04 and 14 → standing at the board with arms (02, 14, 15), closer crop in 04.
2. Captions: a few single-word groups remain ("Trưa,", "mới!", "hỏi.", "em!", "này?") and one merge crosses a sentence ("thử. 3 giờ chiều,"). Rebalance by borrowing a word from the same sentence instead.
