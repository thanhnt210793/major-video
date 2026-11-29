# Render QA: tester-loi-he-thong-that-20261120-3

- Render: `videos/it/tester-loi-he-thong-that/renders/tester-loi-he-thong-that-20261120-3.mp4` (draft quality)
- QA run: 2026-11-20, independent render-qa agent. Evidence images are in `render-qa/`. The builder's own files in this folder were not used.
- Scene timings come from `videos/it/tester-loi-he-thong-that/tools/timing.json` (total 75.3 s). The start and duration values in the storyboard are pre-build estimates.

## Verdict: PASS (no blocking issues; 9 should-fix items, listed at the end)

## 1. Format

| Item | Expected | Actual | Result |
|---|---|---|---|
| Video | h264 1080×1920 | h264 1080×1920 | OK |
| Frame rate | 30 fps | 30/1 | OK |
| Duration | 30–90 s (agent rule) and ±0.1 s of the plan | 75.3 s; timing.json says 75.3 s | OK against the build plan |
| Storyboard `durationSeconds` | equal to the render | **84.6** (stale pre-build value) | Mismatch, non-blocking. The builder should update it. |
| Channel convention (CLAUDE.md) | 30–60 s | 75.3 s | Over by 15 s (see should-fix 1) |
| Audio | 1 stream | 1 × AAC | OK |

Automated hints: blackdetect (d=0.1) and freezedetect (n=0.001, d=2) found nothing.

## 2. Hook (0–3.4 s)

Evidence: `render-qa/frame_hook_0.00.png`, `render-qa/hook_0-3s_4fps.png`, `render-qa/frame_hook_1.70_mid.png`

- **Frame 0 is fully composed:** checklist with four "Đạt" rows, the red "Đặt món thất bại" card, chip "Hệ thống thật · 11:30 trưa", hands and keyboard. It is not black and does not fade in.
- **Hook moment** (green "Ô ghi chú cho quán · Đạt" row next to the red failure card) is on screen at 0.0 s. The card title is about 60 px tall, so it reads easily on a phone. A red vignette pulses at about 0.5 s together with the error SFX.
- **On-screen text** (the chip) is up at 0.0 s. The karaoke caption appears within the first 0.25 s strip tile.
- **First narration word** "Mình" starts at 0.06 s (`audio_meta.json`, frame 1).
- Critique: nothing visually links the highlighted "Ô ghi chú cho quán" row to the red card, so the contradiction ("I passed it, yet it fails") depends on reading. The "mình · thứ Hai" sub-label is about 20 px. The lower 40 % of the frame (hands and keyboard) is static.

## 3. Per-scene visual findings

Frames are named `render-qa/frame_<scene>_<t>_{mid|end}.png`. 3-up composites are `render-qa/trio_01..09.png`. Contact sheets are `render-qa/sheet_01..07.png` (2 fps, 12 s per sheet).

| Scene (s) | Findings |
|---|---|
| hook 0–3.4 | See above. Good. |
| alarm 3.4–9.5 | Counter goes 12 → 38 and the row gets an orange outline; matches the storyboard. **The push-in on the "Đạt" row drifts right**, so by 8.5–9.45 s the monitor's right edge, "Thứ Tư 11:3…" and part of the "Đạt" pill are cut off at the frame edge (`render-qa/alarm_pushin_7.5-9.45.png`, `frame_alarm_9.30_end.png`). The push is meant to frame the tick and "Đạt", so that pill is the thing that must stay in frame. |
| mai 9.5–14.2 | Mai is friendly and her name label is readable. **Awkward arm:** at about 13.5–14.0 s her pointing arm is a long straight beige rod running from her shoulder down to the phone, and it crosses the caption band (`frame_mai_14.00_end.png`, trio_01). The phone at the bottom-left touches the bottom frame edge. The team card shows the avatar label "**Minh**" without diacritics. If it means "Mình" (the narrator), it reads as a person named Minh. The same label appears in retro (M Q T Minh). |
| cant-repro 14.2–19.4 | Clear. **The "Đặt món thành công" toast half-covers the "12 Lê Lợi" field**, leaving a sliced line of text under it (`frame_cant-repro_19.20_end.png`). The same layering appears in repro (`frame_repro_28.00_end.png`) and same-bug. The chip "Bản thử: vẫn đặt được?!" only appears at about 16 s. |
| clue 19.4–24.0 | The emoji highlight lands on "biểu tượng cảm xúc" (about 22 s). This is the hook payoff, and it works. Icons are about 30 px before the highlight; the praying-hands icon reads as a beige cone. **The chip "Khách gõ kèm biểu tượng — mình chưa thử" (39 characters) appears at about 23.0 s, about 1 s before the cut**, which is too short to read. The monitor bezel runs off the right edge on the push-in; no text is cut. |
| repro 24.0–28.2 | Counter 1/3 → 3/3 matches "Lần nào cũng vậy". The chip "Thử 3 lần · lỗi cả 3" arrives at about 27.5 s with 0.7 s left, so it is effectively unreadable. |
| report 28.2–33.6 | Clear bug-report structure with good text size. The "Anh Tú" chat reply lands on "thấy lỗi ngay". Good. |
| stopgap 33.6–38.7 | The toggle is the hero; "Cách tạm · chưa phải bản sửa" is readable. Fine. |
| **same-bug 38.7–44.9 (the turn)** | The turn is weak visually. It uses the same phone template seen in cant-repro, repro and (later) confirm, so a viewer reads it as "another try" rather than a twist. **Caption ahead of the picture:** "Mình thử… cũng lỗi!" (voice at 41.7–42.4 s) shows while the phone still says "Đang đặt món…" (`frame_same-bug_41.80_mid.png`); the error card follows at about 42.0 s. **The error card covers the address field ("12 Lê Lợi, cổng sau 🌶")**, which is the new discovery the viewer needs to see. The red tag "Lỗi mới · chưa khách nào gặp" is only up about 1 s (42.5–43.3 s) before Anh Quân's message replaces it and covers the emoji panel and button (`frame_same-bug_44.70_end.png`). |
| confirm 44.9–51.0 | The suspense spinner works, and the chip "Bản sửa · thử lại đúng lỗi cũ" is readable. The tag "Ô địa chỉ · chặn tạm" (45–46 s) is confusing to a non-technical viewer and adds a third label to read. |
| regression 51.0–56.0 | The 0/24 → 24/24 counter is the hero. The second column repeats the first with "· 2" appended ("Đăng nhập · 2", "Tìm món · 2"…), which looks like filler. Text is about 28 px, readable but dense. |
| retro 56.0–60.1 | The strike-through of "Ai sót?" leading to "Vì sao bài kiểm tra sót?" reads well. The lower 40 % of the doc is empty beige. |
| new-tests 60.1–65.7 | Good callback to the hook row. The chip "Tự chạy mỗi lần cập nhật" is about 22 px, which is too small for the line the narration stresses. The scene chip arrives at about 64 s. |
| takeaway 65.7–71.2 | **The metaphor is ambiguous:** the bugs stand *on top of* the net like birds on a fence instead of being caught in it, and the net has a visible gap from the first frame. The chili "slipping through" and the red-X customer card read only on a second look. Below the cards, about 25 % of the frame is empty. The title wraps with "là hết lỗi" on its own line. |
| question 71.2–75.3 | CTA "Bạn sẽ gõ gì? Bình luận thử xem!" is large and readable. **Weak closing visual:** a mid-size phone with an empty note field, no motion except the caret, and the bottom 35 % of the frame empty. Voice ends at 73.66 s, leaving **1.6 s static and nearly silent** before the end. |

Checked and fine across the whole timeline: Vietnamese diacritics on all on-screen strings (apart from "Minh" and the intentional ASCII test data "ghi chu 1 · abc · test"), consistent palette and devices, no placeholder or debug text, and caption band position stays consistent.

**Hands.** The keyboard hands are round mitten shapes with tab-like thumbs. They look odd at full size, and they sit unchanged in the lower 40 % of 8 of 15 scenes (about 38 s). The phone hands are better.

**On-screen numbers vs narration.** The narration speaks no figures. On screen, 38 failed orders (alarm, stopgap), "Thử 3 lần" (repro) and 24/24 (regression) agree with the storyboard text and with each other.

## 4. Pacing

- No stretch longer than 8 s without visible change. Something changes every 1–4 s throughout.
- The lower half is visually identical across 28.2–38.7 s (report and stopgap, 10.5 s) and 51.0–65.7 s (regression, retro and new-tests, 14.7 s). The top half carries all the change, so this is a monotony risk rather than a rule violation.
- **Dead air between scenes:** the gaps between each scene's voice end and the next scene's start add up to about 12.9 s (0.5–1.6 s per cut; momentary loudness falls to about −34 LUFS at every cut). That is 17 % of the runtime with no narration. It is the main reason the video runs 75 s instead of the channel's 60 s, and these micro-pauses are where a TikTok viewer swipes.

## 5. Audio (measured)

| Measure | Value | Note |
|---|---|---|
| Integrated loudness | −15.4 LUFS | Near the −14 LUFS TikTok/Shorts norm; acceptable |
| Loudness range | 2.6 LU | Very even; short-term level stays at −14.5 to −18.7 LUFS |
| True peak | −1.6 dBFS | No clipping |
| Silences (−40 dB, ≥1 s) | none | — |
| Silences (−35 dB, ≥0.5 s) | 18.74–19.24 s, 74.55–75.3 s | The second one is the static tail |
| Last 0.3 s | RMS −55 dB, peak −43 dB | Narration is not cut off |

- The bed (`assets/bgm/bed.wav`, in-house room tone; no music) measures about −34 LUFS momentary in the gaps, about 19 LU under the speech. It works as tone, but it gives no musical lift at the turn or the payoff.
- The loudest momentary reading is −11.8 LUFS at about 6 s (notification pings and heartbeats over the voice). Other SFX peaks stay within about 3 LU of the speech, so from measurements nothing jumps out.

## 6. Needs human review (not checked by QA)

- [ ] VieNeu pronunciation, especially "biểu tượng cảm xúc", "Đặt món", "ô địa chỉ", and the names Tú and Quân
- [ ] Mix balance: are the heartbeat SFX at 7–10 s and the notification pings too prominent over the voice?
- [ ] Whether the music actually stops at "còn ô địa chỉ thì sao?" as the storyboard asks; there is no music, only room tone
- [ ] SFX sync: taps and chimes against the on-screen taps in cant-repro and repro
- [ ] Overall feel at phone size, and whether a 15-year-old understands "Hệ thống thật" vs "Bản thử" without explanation
- [ ] Whether "Minh" on the avatars is intended

Note for the builder (not a render defect): the same-bug `visual` field in `storyboard.json` contains garbled, partly deleted text ("…("Bản thử"),"Địa chỉ", "Ghi chú cho quán"… thẻ đỏ "Đặt món thất bại".Tú sửa cả hai nhé."…"). Repair it through the normal script flow.

## 7. Should-fix (prioritized)

1. **Trim inter-scene dead air (whole video, about 12.9 s total).** Cut each voice-end → next-scene gap to about 0.3–0.4 s. Keep only the intentional beats: the 0.6 s hold after "Mình đã sót chỗ nào?" (about 8.3–8.9 s) and the confirm spinner hold (49.7–51.0 s). This brings the video to about 64 s, close to the 60 s convention. Also end the video at about 74.0 s instead of 75.3 s, or keep the tail but animate it (see item 4).
2. **Mid-video turn, 38.7–44.9 s.** Give it a visual of its own. Hard push-in until the "Địa chỉ" field fills about 60 % of the frame at "vậy ô địa chỉ thì sao?". Keep that field and its chili visible with a red outline when it fails, and show the error as a smaller toast below it instead of covering it. Hold "Lỗi mới · chưa khách nào gặp" for at least 1.5 s before Anh Quân's message, and place his message where it does not cover the field. Start the error card exactly at "lỗi!" (41.72 s) or later, not while the caption runs ahead of the spinner.
3. **Takeaway, 65.7–71.2 s.** Redraw the metaphor so the bugs are visibly caught *in* the mesh, start with a small hole, and have the chili drop downward through the hole onto a customer phone, which then turns red-X. Fill the empty bottom area by moving the net and cards lower, or by scaling the whole illustration up.
4. **Closing, 71.2–75.3 s.** Scale the phone up about 1.3× with a slow push-in on the note field. Cycle placeholder ideas in the field (for example "🌶🌶🌶", "giao cổng sau 🙏", a very long note) to prompt comments. This removes the 1.6 s static tail.
5. **Late, short-lived chips** at 23.0 s (clue), 27.5 s (repro), 42.5 s (same-bug) and about 64 s (new-tests). Bring each chip in at the start of its scene's key sentence so it stays on screen for at least 1.5–2 s, or shorten it. For example, "Khách gõ kèm biểu tượng — mình chưa thử" could become "Khách gõ biểu tượng 🌶".
6. **Alarm push-in, 7.5–9.5 s.** Re-center the push so the whole "Ô ghi chú cho quán … Đạt" row, including the "Đạt" pill, stays in frame. Currently the right edge and "Thứ Tư 11:3…" are cut.
7. **Toast layering**, at about 16–19 s, 26–28 s and 42–45 s. The success and failure toasts half-cover the "Địa chỉ giao" input and slice its text. Either dim the screen behind the toast as a modal, or anchor the toast over the dish card so no input is half-hidden.
8. **Mai's pointing arm, about 13.3–14.2 s.** Replace the long straight rod arm with a short pointing gesture, or move the phone closer to her, so the arm no longer crosses the caption band. Fix the avatar label "Minh" → "Mình" (or "Em"), here and in retro at about 56–60 s.
9. **Small text and hands.** Enlarge "Tự chạy mỗi lần cập nhật" (about 62–65 s) to at least 32 px, and give the regression list (51–56 s) real distinct test names instead of "· 2" duplicates. Hook polish: at about 0.3 s, draw a short orange connector from the "Ô ghi chú cho quán · Đạt" row to the red card. The keyboard-hand art is out of scope for this render, but it is worth a library pass: add small finger motion or typing during the narrated desk scenes, because the lower half is otherwise static for 10–15 s stretches (28–39 s, 51–66 s).
