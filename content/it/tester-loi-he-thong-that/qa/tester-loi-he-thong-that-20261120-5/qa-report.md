# Render QA: tester-loi-he-thong-that-20261120-5

- Render: `videos/it/tester-loi-he-thong-that/renders/tester-loi-he-thong-that-20261120-5.mp4` (draft)
- QA run: 2026-11-20, independent render-qa agent. Evidence is in `render-qa/` only. The builder's files in this folder were not used.
- Scene timings come from `videos/it/tester-loi-he-thong-that/tools/timing.json`. The storyboard's start and duration values are stale.
- Known and accepted, so not counted here: room-tone bed instead of music, the garbled `visual` text for same-bug in the storyboard, and the length above 60 s.

## Verdict: **PASS (draft)**. Nothing is blocking. There are 5 material should-fix items.

No text errors, missing diacritics, black frames, freezes, clipping or cut-off narration were found. The material issues are clutter and overlap in the mid-video turn (same-bug), a long low-energy desk stretch (26.7–36.6 s), and stale storyboard metadata.

## 1. Format

| Item | Expected | Actual | Result |
|---|---|---|---|
| Video | h264 1080×1920 | h264 1080×1920 | OK |
| Frame rate | 30 fps | 30/1 | OK |
| Duration | 30–90 s, within 0.1 s of storyboard `durationSeconds` | 71.30 s. timing.json total is 71.3, storyboard `durationSeconds` is **84.6** | Render OK, **metadata stale** (should-fix) |
| Audio | one stream | 1 × AAC 48 kHz stereo | OK |

## 2. Visual scan

Evidence: `render-qa/sheet_01..06.png` (2 fps, whole video), `frame_<scene>_<t>_mid|end.png` (middle of each scene and 0.2 s before each boundary), `frame_hook_0.00.png`, `hook_0-3s_4fps.png`, `frame_extra_{29.90,40.50,44.50,71.20}.png`, `strip_same-bug_39.2-40.4_5fps.png`, `strip_confirm-regression_48.0-49.2_5fps.png`.

Automated hints (`blackdetect`, `freezedetect` n=0.001 d=2): **no black segments, no freezes ≥ 2 s**.

### Hook (0–3.2 s): good
- Frame 0 (`frame_hook_0.00.png`) is fully composed. It shows the checklist with "Ô ghi chú cho quán · Đạt · mình · thứ Hai" next to a large red "Đặt món thất bại" card, the POV hands and the label "Hệ thống thật · 11:30 trưa". It is not black and does not fade in.
- The hook moment (green "Đạt" tick next to the red failure card) is on screen from 0.0 s. A red vignette flash at about 0.5 s and the orange highlight on the row by 0.75 s add emphasis. At phone size the card is readable: its title is about 50 px tall in the 1080 frame.
- The on-screen text is up from frame 0. The first narration word "Mình" starts at **0.06 s** (`audio_meta.json`, frame 1).
- Nitpick: the red card extends past the monitor's right bezel. It reads as an intentional pop-over, so it is fine.

### Per scene
| Scene (s) | Frames | Findings |
|---|---|---|
| hook 0–3.2 | above | OK. |
| alarm 3.2–9.2 | `frame_alarm_6.20_mid`, `_9.00_end` | The counter jumps 12→25→38 in the first ~1.5 s and matches the label "38 đơn thất bại · lỗi ở ô ghi chú". Narration only says "cứ tăng", which is consistent. About 5.5–9.2 s is a near-static hold (slow push-in only, about 3.7 s). That is intended for "Mình đã sót chỗ nào?" and is within the limit. |
| mai 9.2–13.6 | `frame_mai_11.40_mid`, `_13.40_end` | The whip-pan from the monitor to Mai works. **Mai's pointing arm is far too long**: it reaches past the desk edge toward the bottom-left phone (13.4 s) and looks like a rubber arm. The phone at bottom-left is cropped by the frame edge. Mai sits at her own desk, while the storyboard has her standing beside the chair (minor). |
| cant-repro 13.6–18.6 | `frame_cant-repro_16.10_mid`, `_18.40_end` | While the "Đặt món thành công" toast fades, "Cơm gà xôi mỡ" shows through it (about 0.3 s, text-on-text). The caption "vẫn đặt được." sits on the right fingertip. It is 5 s of repetitive typing ("ghi chu 1", "abc") whose outcome a viewer can guess, so it is a mild swipe risk. |
| clue 18.6–22.8 | `frame_clue_20.70_mid`, `_22.60_end` | Strong payoff for the hook. Emoji tiles light up in orange boxes, and the "Dữ liệu thử của mình: ghi chu 1 · abc · test" sticky note makes the contrast instantly readable. Customer data is masked ("Khách ***"). |
| repro 22.8–26.7 | `frame_repro_24.75_mid`, `_26.50_end` | The "Thử 1/3 → 3/3 · lỗi" tags and red flashes are clear. The right index finger covers the "Đặt món" label ("Đặt ·ón"). That is natural for a tap, so it is a nitpick. |
| report 26.7–31.8 | `frame_report_29.25_mid`, `frame_extra_29.90`, `_31.60_end` | The form is legible: steps, expected and actual. **Anh Tú's reply card covers the "Đã gửi" button** (29.9 s), and the cursor also sits on it. The keyboard hands do not move while "mình ghi rõ từng bước" is spoken. Only single keys light up. |
| stopgap 31.8–36.6 | `frame_stopgap_34.20_mid`, `_36.40_end` | The hero is the toggle, which matches the storyboard, and the "Cách tạm · chưa phải bản sửa" tag is clear. Anh Quân's card covers the lower dashboard for about 2 s. That is acceptable. |
| **same-bug 36.6–42.5** (mid-video turn) | `frame_same-bug_39.55_mid`, `frame_extra_40.50`, `_42.30_end`, `strip_same-bug_39.2-40.4_5fps` | The reveal is in sync: the red "Đặt món thất bại" appears at about 40.0 s and the word "lỗi!" is spoken at 40.32 s, with a red flash. The scene is **cluttered, and several elements collide**: (a) the error banner covers the note field, and the half-hidden placeholder "Ví dụ: ít cay" peeks out below it; (b) with the push-in, the top label "Thử chỗ tương tự → tìm thêm một lỗi" sits over the phone's status bar, and "12:05" shows through it; (c) "Lỗi mới · chưa khách nào gặp" first fades in *behind* the "Đặt món" button (40.5 s), then lands on top of it and cuts the button text (42.3 s); (d) the "Anh Tú đang sửa… 00:45" pill overlaps the phone's left edge; (e) the caption covers the emoji row. That makes five competing elements, with no single hero, at the most important beat of the video. |
| confirm 42.5–48.5 | `frame_extra_44.50`, `frame_confirm_45.50_mid`, `_48.30_end` | Around 43.8–44.2 s, Anh Quân's message "Ô địa chỉ cũng đã chặn tạm…" fades out while the label and the phone header fade in. Text overlaps text for about 0.4 s. The washed-out phone with the spinner works as the "nín thở" beat (about 2 s). |
| regression 48.5–53.2 | `frame_regression_50.85_mid`, `_53.00_end`, `strip_confirm-regression_48.0-49.2_5fps` | The success screen appears at 48.6 s, exactly on "Thành công!". The payoff lands, but the phone shot lasts only about 1.5 s and the "Thành công!" caption sits on the phone body. The checklist counter 9/24 → 24/24 matches the label. Done rows are **solid green squares without ticks**, while the storyboard asks for `success-tick.svg`. |
| retro 53.2–57.0 | `frame_retro_55.10_mid`, `_56.80_end` | The "Ai sót?" line is struck through and "Vì sao bài kiểm tra sót?" types in. It reads clearly. |
| new-tests 57.0–62.3 | `frame_new-tests_59.65_mid`, `_62.10_end` | It reuses the hook's row, which is a good callback. New emoji data rows pop in, then "Tự chạy mỗi lần cập nhật" ticks. The table text (about 26–30 px) is small but readable. |
| takeaway 62.3–67.5 | `frame_takeaway_64.90_mid`, `_67.30_end` | Hard cut from the POV desk to an abstract diagram (net of bugs, a chili falling through, a "Khách thật" phone turning red, then the net patched with "+ dữ liệu có biểu tượng"). The metaphor works, but it is the only non-POV scene, and about 450 px of empty dark space separates the title from the net. The net/bug drawing is small for the hero. |
| question 67.5–71.3 | `frame_question_69.40_mid`, `frame_extra_71.20`, `_71.10_end` | Strong close: "ít cay nha 🌶" is typed and deleted, then an empty field with a blinking cursor and an orange "?" appears, with a large card "Bạn sẽ gõ gì? Bình luận thử xem!". The final frame is composed and suits looping. Nitpick: the phone clock says 11:42 while the retro and new-tests scenes are Thứ Năm 9:00–9:20. |

Diacritics: every on-screen string and caption checked at full resolution has correct Vietnamese (for example "Huỷ đơn", "Ví điện tử", "ít cay nha shop", "Đánh dấu "đạt" chưa có nghĩa là hết lỗi"). No placeholder or debug text was found.

Consistency: palette, phone shell, monitor and keyboard art are consistent throughout. The hands are consistent too, but look like mittens: round palms with capsule fingers. The keyboard hands never animate, including in scenes whose narration describes typing.

**Pacing**: no stretch longer than 8 s without visible change. Every scene runs 3.8–6 s and something new appears within each one. The weakest stretch is **26.7–36.6 s (report → stopgap)**: about 10 s of the same framing (monitor plus motionless keyboard hands) with form and dashboard UI changes only. It is process-heavy for a 15-year-old and is the most likely swipe point. The second weakest is 13.6–18.6 s (cant-repro).

Story arc: hook → payoff (clue, 18.6 s) → turn (same-bug, 40 s) → resolution (regression, 48.6 s) → closing question (67.5 s). Each beat lands on its narration. The turn is the beat most weakened by clutter.

## 3. Audio (`render-qa/loudness.txt`, `silences.txt`)

- Integrated loudness is **−15.3 LUFS**, LRA 2.1 LU, true peak **−1.5 dBTP**. No clipping. This is about 1 LU under the usual −14 LUFS target for short-form platforms, which is acceptable because platforms normalise.
- silencedetect (−40 dB, ≥ 1 s) found **no silences**. Inter-scene gaps (for example 13.3–13.6, 26.4–26.7, 56.8–57.0) sit at about −36 dB RMS. That is room tone, not dead air.
- End: the voice ends at 69.96 s and the last 0.3 s is at −54 dB RMS. The narration is **not cut off**, and the 1.3 s tail fits the closing question.
- Per-scene voice consistency, measured on the mix over each scene: −14.8 to −15.9 LUFS, a spread of 1.1 LU. Raw voice WAVs: −15.1 to −16.2 LUFS. Mai's scene (preset "Trúc Ly") is −14.8 mix / −15.2 voice, **level-matched to the narrator**.
- The bed (`assets/bgm/bed.wav`) is −35.1 LUFS, about 20 LU under the voice.
- Post-voice tails: alarm (1.1 s) is −29.7 LUFS and confirm (1.2 s) is −31.5 LUFS, with about −28 dB RMS over 47.3–48.5 s. Both are clearly louder than the bed, presumably the heartbeat and drone. The storyboard asks for near-silence with "một nhịp tim rất khẽ" in confirm, so check it by ear.

## Should-fix list (prioritised)

**Material**
1. **36.6–42.5 same-bug: declutter the mid-video turn.** Make the error card the single hero.
   - Put the "Đặt món thất bại" banner where it does not half-cover the note field. A full-width toast over the keyboard area works, or hide the note placeholder.
   - Place "Lỗi mới · chưa khách nào gặp" below the button, not on it, and do not let it fade in behind the button at 40.5 s.
   - Hide or shrink the "Anh Tú đang sửa…" pill during the push-in.
   - Limit the push-in so the top label does not sit over the phone status bar.
2. **26.7–36.6 report → stopgap: add motion or tighten.** This is about 10 s of the same monitor-and-still-hands shot.
   - Animate finger taps while "mình ghi rõ từng bước" plays.
   - Push in on the form fields as they fill.
   - Use a slight camera move or cut-in to the toggle at 31.8 s.
3. **9.2–13.6 mai: fix the over-long pointing arm** (worst at 13.4 s). Shorten it, or have her point from beside the chair as the storyboard describes. Keep the phone fully inside the frame.
4. **29.9–31.8 report: move Anh Tú's reply card** so it does not cover the "Đã gửi" button.
5. **Storyboard metadata:** update `durationSeconds` (84.6 → 71.3) and the scene start/duration values to match timing.json. The format check depends on them.

**Nitpicks**
- 48.6–50.0 regression: give the success screen about 0.5 s more, and move the "Thành công!" caption off the phone body. Draw ticks in the green checklist squares (`success-tick.svg`).
- 43.8–44.2 confirm: stagger Anh Quân's message fade-out before the label and phone header fade in.
- 15.5–16.5 cant-repro: the success toast fades over the item name. Make it opaque, or fade it faster.
- 62.3–67.5 takeaway: scale the net and bugs up or move them up to use the empty band under the title. Consider a softer transition from the POV desk.
- 67.5 question: phone clock 11:42 → about 9:30 to match the "Thứ Năm" timeline, or hide the clock.
- Hands across the video: mitten-like and static on the keyboard. Consider subtle finger motion in typing scenes.

## Needs human review (not checked by QA)
- [ ] TTS pronunciation of all 15 scenes, especially "Khoan đã…", "quả ớt", "biểu tượng cảm xúc", and Mai's line in Trúc Ly's voice.
- [ ] Mix balance by ear: SFX vs voice, and whether the heartbeat or drone tails in alarm (8.1–9.2 s) and confirm (47.3–48.5 s) are as "rất khẽ" as intended.
- [ ] SFX timing against on-screen actions: error beeps at 0.45 s, 24.8 s and 40.0 s; the success chime at 48.6 s; the toggle click at about 33 s.
- [ ] Whether Mai's voice is clearly distinguishable from the narrator. Levels match, but the timbre was not judged.
- [ ] Overall feel for a 15-year-old: does the takeaway metaphor (net and bugs) read without explanation?
