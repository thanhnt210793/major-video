# Render QA: it/tester-sau-ngay-phat-hanh, render 5

- Render: `videos/it/tester-sau-ngay-phat-hanh/renders/tester-sau-ngay-phat-hanh-20261120-5.mp4` (draft)
- QA run: 2026-11-20, independent render-qa agent. Every frame cited is in this folder. No builder files were used as evidence.
- Scene timings are from `videos/it/tester-sau-ngay-phat-hanh/tools/timing.json` (as built). The storyboard start and duration values are pre-build estimates and are excluded on purpose.

## Verdict: PASS. No blocking issues. 4 should-fix, 7 nice-to-have.

## 1. Format (ffprobe)

| Item | Expected | Actual | |
|---|---|---|---|
| Video | h264 1080×1920 | h264 1080×1920 | ok |
| fps | 30 | 30/1 | ok |
| Duration | 30–90 s, about equal to the as-built total of 77.61 s | 77.63 s | ok (storyboard `durationSeconds` 81.2 is a pre-build estimate and is excluded) |
| Audio | 1 stream | 1 × aac | ok |

## 2. Visual scan

Evidence: `sheet_01..07.png` (the full timeline at 2 fps), `frame_<scene>_<mid>.png` and `frame_<scene>_<t>_end.png` for all 15 scenes, `hook_0-3s_4fps.png`, `frame_hook_0.00.png`, plus the targeted strips and crops named below.

### Hook (0–3 s)
- **Frame 0 is fully composed** (`frame_hook_0.00.png`): checklist with 5 green ticks, the orange-outlined feedback card "Mẹ tôi tìm mãi không thấy nút Đặt hàng.", the "Sáng sau ngày phát hành · 8:15" pill, and hands on the keyboard. It is not black and does not fade in.
- **Hook moment:** the feedback card is legible at 0.0 s. The orange flash and push-in happen at about 0.5 s. It reads at phone size: about 50 px bold text on cream.
- **On-screen text** is up from frame 0.
- **First narration word:** "Xanh" at about 0.12 s (voice starts at 0.05 plus the word offset 0.07).

### Per scene

| Scene (as built) | Frames | Findings |
|---|---|---|
| hook 0–2.93 | frame_hook_0.00 / 1.47 / 2.73_end | Clean. The push-in crops the "Bảng việc" header at the left edge (chrome only, fine). |
| smoke 2.93–7.77 | frame_smoke_5.35, strip_hook-smoke_2.9-3.7_10fps | The ticks 0/5 → 5/5 match the narration. A double image of the keyboard hands and the phone lasts about 0.1 s at 3.1 s (negligible). The login screen holds for about 2.4 s, which is fine. |
| relief 7.77–12.9 | frame_relief_10.33 / 12.70_end | Typing "Ổn hết rồi chị ơi" and the incoming feedback card both work. 8:14 sits sensibly between 8:00 and 8:15. |
| feedback 12.9–18.09 | frame_feedback_15.50 | **Should-fix (typography):** the word-highlight spans leave visible gaps: "Đặt hàng **.** Bà", "cháo **.**"", and a double space in "muốn  tự". This looks like unfinished text in the most-read card of the video. |
| puzzle 18.09–24.26 | frame_puzzle_21.18, frame_puzzle_20.00_tap | Five "Máy thử" phones plus the customer slot "?" read well. The zoomed customer screenshot with "Nút Đặt hàng đâu?" is clear. At 20.0 s the tapping hand and sleeve hide the "Máy của khách" label and the "?" (nice-to-have). |
| insight 24.26–29.68 | frame_insight_26.97 | The bà nội flashback is warm and respectful: smiling, glasses, "Cháu ơi, cuối tuần về chơi nhé!". The bubble border clips the right edge of her phone (nice-to-have). The slider moves from Mặc định to 200%. |
| found 29.68–34.77 | frame_found_32.23 / 34.57_end | **The key fact reads correctly:** the screen stops at "Tổng tiền 50.000đ" and only a thin teal sliver of the button shows at the bottom edge. The label "Đặt hàng" is never visible. **Should-fix:** the callout "Nút ở dưới này" and its arrow sit at x≈870–1065, y≈1010–1400. That is exactly TikTok/Shorts' right-hand action rail (like/comment/share), so on a phone it will be covered. Move it to the left of the phone or above the sliver, inside x≤880. |
| why 34.77–40.94 | frame_why_37.86, strip_why-mai_40.6-41.4 | Five "Mặc định" labels next to the 200% phone is clear. The question text comes first and the answer labels after, as specified. The hand briefly covers the "Máy thử chữ to nhất" label (fine). |
| mai 40.94–44.57 | frame_mai_42.75 | The transition passes through the old feedback monitor for about 0.3 s (whip pan, acceptable). **Should-fix:** at 42.5–43 s the name pill "Chị Mai · trưởng nhóm kiểm thử" sits half-transparent under the new pill "Đừng đoán thay người dùng". Two stacked text pills, one ghosted, looks like a leftover. Either keep the name pill solid until the scene ends or fade it fully before the new pill comes in. Chị Mai's drawing is the weakest art in the video: an egg-shaped sweater, tube arms with no hands, and a body cut by the desk line (nice-to-have). |
| report 44.57–49.78 | frame_report_47.17 | The ticket title, the 3 steps, the photos, and "Gửi cho Anh Tú" are all legible. The ticket hugs the right edge of the monitor (fine). The new checklist row "Thử với chữ to nhất" appears in orange. |
| confirm 49.78–55.19 | frame_confirm_52.48, frame_confirm_53.40_button, crop_confirm_53.40_button-edges, strip_confirm_52.8-54.4_5fps, frame_confirm_54.99_end | **Should-fix (highest priority):** the fixed "Đặt hàng" button does not look like it sits neatly inside the screen. It is wider than the cart cards (about 270–805 px against the cards' 290–790), its outer teal ring runs into the phone bezel, it sits flush on the bottom edge of the screen, and both thumbs cover its ends. This is the shot meant to prove the fix, so it should look neat. Fix: constrain it to the card width, give it 24–32 px of margin from the bottom of the screen, clip any pulse ring to the screen, and lower or move the thumbs so they don't overlap it. Also, at 54.0–54.2 s "Đặt hàng thành công" crossfades over the cart text, so two text layers overlap for about 0.2 s (nice-to-have: cut instead, or fade the cart out first). The storyboard's "Đã thử lại: đạt" ticket change is replaced by the pill "Thử lại trên bản sửa: đạt", which is acceptable. |
| ba-noi 55.19–61.94 | frame_ba-noi_58.56 / 61.74_end, strip_banoi_56.6-58.2_5fps | Bà nội is warm and respectful (glasses, smiling, then laughing). The button is clearly visible on her phone and she taps it herself. Nice-to-have: (a) at about 57.2 s the "Đang gọi video…" screen crossfades over the video call, so "Bà nội" overlaps her face; (b) her tapping hand rises from the bottom like a separate mitten in front of the call buttons, and the call buttons vanish by 61.7 s; (c) "50.000đ" on her phone touches the edge of the phone. |
| payoff 61.94–67.75 | frame_payoff_64.84 | The notification is large and clear. Nice-to-have: the right thumb covers half of the heart. The call duration reads "00:09" in the call but "Đã gọi với Bà nội · 3 phút" on the lock screen. That is plausible, since the call continued after the tap, and fine. |
| takeaway 67.75–72.68 | frame_takeaway_70.22 | The "Phát hành" flag sits mid-track, and the user quote turns into a new checklist row, as specified. Legible, one idea. |
| question 72.68–77.61 | frame_question_75.15, frame_question_76.50, frame_question_77.41_end | The end card "Bạn nhờ ai? / Bình luận nhé!" with 5 family avatars is not cluttered. It sits over the keyboard and hands. That is acceptable, though the hands peeking out under the card look accidental (nice-to-have: drop the hands or the keyboard in this shot). The monitor clock reads 9:00 after the 20:05 payoff, which is harmless. |

### Cross-scene checks
- Vietnamese diacritics: correct everywhere I read. No placeholder or debug text, except the punctuation gaps in feedback.
- Clocks and labels form a consistent story: 8:00 → 8:14 → 8:15 → 8:20 (customer screenshot 8:12) → 8:30 → 8:35 → 8:40 → 8:50 → "Hai hôm sau" 10:00 → "Tối" 20:05. "5 máy thử", "200%" and "50.000đ" match the narration everywhere.
- Hands, devices and palette stay consistent across scenes. One hero per frame holds, with the takeaway's timeline plus checklist as the borderline case.
- Captions: always at y≈1535–1635. They never cover the key UI, but they sit at the top of the zone where TikTok draws its description text (see human review).

### Pacing
On the 2 fps sheets, no stretch longer than about 8 s goes without a visible change. The longest calm holds are payoff (about 5.8 s of slow push plus the heart) and feedback (about 5.2 s, held by word highlighting). freezedetect and blackdetect reported nothing.

## 3. Audio (checked)
- Integrated loudness -13.8 LUFS, LRA 2.5 LU, true peak -1.4 dBTP. No clipping.
- silencedetect (-40 dB, 1 s) found nothing, so there are no long silences. The bed is continuous.
- Tail: the last 0.4 s peaks at -37 dB (RMS -48.6 dB). Narration ends at 76.11 s, so nothing is cut off.
- Bed in the narration gaps is about -38 to -31 dB RMS, against about -17 dB RMS for the voice: roughly 15–20 dB under. It is licensed: `assets/LICENSES.md` row for `room-tone-pad--inhouse-20261120.wav` plus the audio-manifest entry.
- 52 SFX cues in 77 s, at volumes 0.12–0.35. The hook "ting" at 0.45 s lands on "rồi…" (0.52–0.86 s).

## Needs human review (not checked by QA)
- [ ] TTS pronunciation of all 15 lines, especially "Đặt hàng", "bát cháo", and Mai's quoted line spoken in the narrator's voice
- [ ] Hook "ting" at 0.45 s: does it mask "rồi…"?
- [ ] SFX density: 52 cues, many taps and ticks in puzzle, why and smoke. Does it feel busy against the voice?
- [ ] Bed level and the "lift at the payoff": does the payoff feel warm?
- [ ] Preview inside the actual TikTok/Shorts UI: right rail over the found callout, and the description overlay over the captions at y≈1540–1635
- [ ] Overall length (77.6 s) for a 15-year-old: does the 34–45 s middle (why → mai → report) hold attention?

## Fix list in priority order
1. **Should-fix, confirm 52.9–54.0 s:** constrain the "Đặt hàng" button to the card width with bottom margin, keep it off the bezel, and keep the thumbs off it.
2. **Should-fix, found 33.5–34.8 s:** move "Nút ở dưới này" and its arrow out of the right action rail (x>880).
3. **Should-fix, feedback 13–18 s:** remove the gaps before "." and the double space in the highlighted quote.
4. **Should-fix, mai 42.3–43.2 s:** stop the ghosted name pill from stacking under the "Đừng đoán thay người dùng" pill.
5. Nice-to-have: confirm crossfade at 54.0 s; ba-noi call crossfade at 57.2 s, grandma's tapping hand and the disappearing call buttons; payoff thumb over the heart; insight bubble clipping the phone; puzzle hand hiding "Máy của khách"; Chị Mai's body and hands; hands peeking under the end card.
