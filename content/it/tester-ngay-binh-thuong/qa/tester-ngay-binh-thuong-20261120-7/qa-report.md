# Render QA (independent pass): tester-ngay-binh-thuong-20261120-7

- Render: `videos/it/tester-ngay-binh-thuong/renders/tester-ngay-binh-thuong-20261120-7.mp4` (23.7 MB, file time 2026-11-20 01:11)
- Storyboard: `content/it/tester-ngay-binh-thuong/storyboard.json` (status approved, 15 scenes, 73.52 s)
- QA run: 2026-11-20 01:15, by the render-qa agent. Frames are in `render-qa/`. The builder's files in this folder (`self-review.md`, `sheet_*.png`, `mid_*.png`, …) were left as they were.

## Verdict: PASS, with should-fix items

Nothing blocks publishing on technical grounds. The format is correct. On-screen Vietnamese diacritics are correct everywhere I looked. No text is cut off, no placeholder or debug content shows, and there is no clipping. Before publishing, I strongly recommend fixing S1–S4 below: they are the likely swipe-away points.

## 1. Format (ffprobe)

| | Expected | Actual | |
|---|---|---|---|
| Video | 1080×1920, 30 fps | h264 1080×1920, 30/1 | ok |
| Duration | 30–90 s, ±0.1 s of 73.52 | 73.533 s | ok (note: above the 30–60 s target in CLAUDE.md, but approved at this length) |
| Audio | 1 stream | aac, 1 stream | ok |

## 2. Hook (0–3 s): `render-qa/frame_0.0.png`, `render-qa/frame_extra_0.10.png`, `render-qa/hook_0-3s_4fps.png`

- **Frame 0 is fully composed:** the ticket, the yellow "200.000đ", the orange sticky "Trước hay sau mã giảm giá?" with "?", and the POV chip. It is not black and does not fade in.
- **The hook moment is on screen from 0.0 s.** "200.000đ" is about 60 px tall and the sticky text about 40 px, so both read at phone size.
- **The on-screen text (POV chip) is up from frame 0.** The caption appears at 0.10 s.
- **The first narration word ("Đơn") starts at 0.04 s**, from audio_meta frame 1.
- **Weakness:** the 0–3 s strip shows only a slight push-in and sticky tilt. Nothing really happens. Narration has a 0.46 s silent gap at 1.06–1.53 s (the "…"), right inside the most important second.
- **Logic slip:** the hook monitor clock reads "9:00", then scene 2 says "Tua lại 9 giờ sáng". That is a flashback to the time already on screen.

## 3. Per-scene visual findings

All 7 contact sheets (`render-qa/sheet_01..07.png`, 2 fps, 0–73.5 s) were read. Full-resolution frames were read for the scenes cited. For the rest I relied on the sheets.

| Scene | t | Finding | Frame |
|---|---|---|---|
| 01 hook | 0–3.46 | Composed, readable. Hands are static blobs. Monitor clock 9:00 clashes with "Tua lại 9 giờ". | frame_0.0, hook strip |
| 02 standup | 3.46–8.3 | Mai is seated with an armless white body blob (looks unfinished at full size). The band from 1340 to 1640 px between her name tag and the caption is empty. The "Dễ?" tag is tiny (about 18 px at full res) and easy to miss. Storyboard wants her standing and dragging the card. | frame_02-standup_mid_5.88 |
| 03 ask | 8.3–15.22 | Good: the handwritten maths on the sticky and the sent message are fully legible. The sticky runs against the right frame edge (cropped paper corner at 15.0 s, text intact). | frame_03-ask_mid_11.76, frame_03-ask_end_15.02 |
| 04 answer | 15.22–19.42 | Same Mai shot as scene 02 (second use). The thumbs-up is small. The tick and the teal line on the ticket land well. | sheet_02 |
| 05 guess | 19.42–23.22 | The value chips overlap the panel title "Kế hoạch thử · Miễn phí giao hàng" (title text cut through by the chip tops). The orange 200k tick line strikes through the "200.000đ" axis label. The lower half of the monitor (y 650–1000) is empty. At 22.4–23.4 s the pill briefly shows "10:00" with an empty text pill. | frame_05-guess_mid_21.32, frame_extra_22.70 |
| 06 checks | 23.22–28.7 | The 199.000đ and 200.000đ chips butt into and overlap each other. The axis label is still struck through. The checklist is readable. | frame_extra_34.40 (same layout) |
| 07 routine | 28.7–34.5 | Weakest frame. Three floating lunch-box icons hover over a blurred monitor whose ghost text is still half-legible, which looks cluttered. The phone's lower half is empty. The top pill shows "12:00 Cơm trưa · 15:00 Bản thử mới" from the start, which spoils the time jump. The "Bản thử mới" toast covers the panel title ("Kế hoạc…"). | frame_07-routine_mid_31.60, frame_extra_34.40 |
| 08 found (payoff) | 34.5–40.1 | The circled "Phí giao hàng / Miễn phí" is big and clear, and the sticky slides in with an arrow. But the push-in crops the phone top: the top pill sits over the phone status bar and hides "Bản thử". The phone-holding hands are floating finger capsules with no visible palm connection, which looks amateur at this zoom. The "Mong đợi: 15.000đ" pill introduces 15.000đ, which is never said and never shown before. | frame_08-found_mid_37.30 |
| 09 pushback (mid turn) | 40.1–42.7 | The chat is readable. The "shrug" glyph (orange arcs plus a frowning dot) does not read as a shrug. The big "?" only appears in the last about 0.5 s (42.2 s). The top pill "Anh Tú · lập trình viên" duplicates the chat header. Caption orphan: `em!”` with a dangling closing quote. | frame_09-pushback_mid_41.40, _end_42.50 |
| 10 doubt | 42.7–47.7 | The steps panel layers over the phone and the finger capsules. Dark finger shapes show through and around the panel edges (45.2 s). The phone clock reads 15:00 while the pill reads 15:10. The pill covers the top phone bezel. | frame_10-doubt_mid_45.20 |
| 11 report | 47.7–52.94 | Clear and legible: title, steps, Mong đợi / Thực tế, "anh-chup.png", "Đã gửi". | frame_11-report_end_52.74 |
| 12 repro | 52.94–56.34 | Tú's "screenshot" is an almost empty box. The sweat-smile emoji is fine. | frame_12-repro_mid_54.64 |
| 13 fix | 56.34–63.02 | Readable, and the third row turns teal with 15.000đ. The phone's lower 45% is empty. The "Đạt!" beat is a one-word caption with no visual celebration beyond a tick. | frame_13-fix_end_62.82 |
| 14 takeaway | 63.02–69.22 | Third use of the identical Mai shot. When the avatars and "Cả đội cùng thắng" come in (about 66.5 s), the chips jump up over Mai's torso and she dims, which looks crowded. | frame_extra_66.80, sheet_06 |
| 15 question | 69.22–73.52 | The CTA card is clear. The top pill shows a lone "17:30" with no text. The blank sticky's right edge meets the frame edge. The last 1.24 s is silent. | frame_extra_72.00 |

**Consistency:**
- Palette, font and keyboard hands are consistent.
- The keyboard and monitor composition with the same static hands appears in scenes 01, 03, 05, 06, 07, 09, 11, 12, 13a and 15, about 55% of runtime. With no hand motion, this is the biggest "same frame again" fatigue source.

**Numbers on screen vs narration:**
- These all match: 200 / 210 / 20 / 190 / 199 nghìn and the times 9 giờ, 3 giờ chiều, 5 giờ chiều.
- Only 15.000đ (scenes 08, 11, 13) appears on screen with no narration or setup.

**Pacing:**
- I found no stretch of 8 s or more without visible change. Changes come every 2–5 s.
- freezedetect and blackdetect reported no hits.

## 4. Audio

- **Loudness:** −15.0 LUFS integrated, LRA 3.0 LU, true peak −1.3 dBTP, so no clipping.
- **No music bed:** `audio_meta.json` has `bgm: null`. The gaps between lines are true digital silence (−inf dB in the last 0.2 s).
- **Silences below −40 dB:**
  - Over 1 s: 39.12–40.21 (right after the payoff, before the mid-video turn) and 72.29–73.53 (end card).
  - 0.4–0.9 s at almost every cut: 2.90–3.61, 7.76–8.54, 14.86–15.43, 18.79–19.64, 22.43–23.42, 33.91–34.71, 47.13–47.97, 52.64–53.10, 61.73–62.22, 68.62–69.48.
  - Inside the hook: 1.06–1.53.
- **End:** the narration ends at 72.25 s, so it is not cut off. The last 0.2 s is silent.

## Prioritized improvements

### Should-fix (big impact)

- **S1. Audio: dead air at the cuts.** This affects every cut and is especially bad at 39.1–40.2 s and 72.3–73.5 s.
  - With no BGM, each 0.5–1 s gap drops to digital silence, so the video feels thin and "stop-start".
  - Add a low music bed (about −24 to −28 LUFS under the voice; music/ is still empty, so it needs licensing) or at least room tone.
  - Tighten the gaps to ≤0.3 s, especially found→pushback, where the climax deflates.
- **S2. Hook, 0–1.5 s.** Today it is a static screen plus a 0.46 s pause at 1.06–1.53 s.
  - Land a visible event by about 0.8 s, for example the sticky slapping on with its pop, or "200.000đ" being highlighted live.
  - Shorten the "…" pause.
  - Change the hook monitor clock (15:00, or no clock) so that "Tua lại 9 giờ sáng" makes sense.
- **S3. Scene 07 (routine), 28.7–34.5 s.**
  - Problem: this is the most likely swipe point. The floating lunch boxes sit over a blurred, still-legible monitor, which reads as a cluttered transition, not a lunch.
  - Fix: show one clean beat (phone with the delivery screen plus three boxes on a desk band). Hide the "15:00" half of the pill until the 3.5 s jump. Hard-cut to the 15:00 toast.
- **S4. Scene 09 (pushback, mid turn), 40.1–42.7 s.**
  - Problem: the turn doesn't land visually.
  - Fix:
    - Bring the "?" in at about 40.6 s instead of 42.2 s.
    - Replace the unreadable orange shrug glyph with a clear 🤷-style icon (or the drawn Tú avatar shrugging).
    - Drop the duplicate top pill and show a tension label instead (e.g. "Ai đúng?").

### Should-fix (polish)

- **S5. Scene 08 (found), 34.5–40.1 s, and scene 10, 42.7–47.7 s.**
  - Problem: the push-in cuts the phone top, and the pill hides the "Bản thử" badge. The finger capsules float and show through the steps panel at 45.2 s.
  - Fix: pull the zoom back about 8%, or move the pill. Draw a proper hand-holding-phone pose, or hide the fingers behind the panel.
- **S6. Scenes 05 and 06, 19.4–28.7 s.**
  - Move the chips below the panel title. Break the 200k tick line around its label or offset the label.
  - Add a 12–16 px gap between the 199k and 200k chips.
  - Fill the empty lower monitor (bigger axis, or move the checklist up).
- **S7. Mai shot used three times (scenes 02, 04, 14).**
  - Redraw or vary it: standing at the board as the storyboard says, a closer crop in 04, a wider team shot in 14.
  - Give her arms (the body is currently an armless blob).
  - In 14, keep the chips below her, not over her torso.
- **S8. 15.000đ** appears on screen (scenes 08, 11, 13) without being set up. Add "phí giao hàng 15.000đ" to the scene 06 checklist line for 199k, or say it once in the narration.
- **S9. Captions.**
  - Avoid one-word orphan groups: `em!”`, `hỏi.`, `mới!`, `đó:`, `này?`.
  - Merge them with the previous group and drop the curly quotes from captions (the voice change already signals the speaker).
- **S10. Empty top pill** at 22.4–23.4 s ("10:00" only) and in scene 15 (a lone "17:30"). Either hide the time chip with the text, or keep the text up until the cut.
- **S11. Same keyboard frame for about 55% of the runtime.** Add small hand motion (typing on the typing SFX cues at 12.6, 25.3, 48.2 s) so the POV feels alive.
- **S12. Scene 02, 3.46–8.3 s.** Make the "Dễ?" tag at least 2× larger. It carries the irony of the whole video and is currently unreadable on a phone.
- **S13. Scene 12, 52.9–56.3 s.** Put a recognizable mini cart in Tú's screenshot (Tạm tính 190.000đ / Miễn phí), not an empty box.
- **S14. Length.** At 73.5 s the video is well above the channel's 30–60 s target. Consider trimming: 07 could be about 3 s, and 14 could merge into 15.

## Needs human review (not verifiable by QA)

- [ ] Mix balance of the three VieNeu voices (narrator, Trúc Ly, Quốc Tuấn) at phone volume
- [ ] Pronunciation: "Tú", "mốc", the numbers read from ttsNarration, "Đạt!"
- [ ] SFX timing and taste: comedic "hả?" at 42.3 s, heartbeat in scene 10, error beeps
- [ ] Whether the silence between lines feels intentional or empty (S1), on a real phone
- [ ] Overall feel and whether 73 s holds a teenage viewer to the end
