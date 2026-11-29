# Render QA — it/tester-manual-hay-auto

- Render: `videos/it/tester-manual-hay-auto/renders/tester-manual-hay-auto-20261120-6.mp4` (18.4 MB, file time 2026-11-20 00:55)
- QA run: 2026-11-20, independent render-qa agent
- Storyboard: `content/it/tester-manual-hay-auto/storyboard.json` (status approved, 14 scenes, 77.1 s)
- QA images: `render-qa/` in this folder. The `sheet_*`, `mid_*` and `self-review.md` files beside it come from the builder's own self-review and were not used as evidence here.

## Verdict: **PASS (with should-fix items)**

**Blocking issues: none.** I found no Vietnamese text errors or missing diacritics, no placeholder or debug content, no black frames or freezes, no clipping (true peak -1.6 dBFS) and no narration cut off at the end.

The video is technically clean but looks weak for a 15-year-old viewer. Two scenes have half-empty frames, the turn scene has text cut off by the push-in, the takeaway opens on an empty frame, and there is no music bed, so the audio drops to dead air at every scene cut. I would fix items 1–6 below before publishing.

## 1. Format (ffprobe)

| Item | Expected | Actual | |
|---|---|---|---|
| Video | h264 1080×1920 | h264 1080×1920 | OK |
| Frame rate | 30 fps | 30/1 | OK |
| Duration | 30–90 s, ±0.1 s of storyboard 77.1 | 77.100 s | OK (above the 30–60 s in CLAUDE.md, but inside the 30–90 s limit set in `iterations.md`) |
| Audio streams | 1 | 1 × AAC | OK |

## 2. Visual scan

Inputs: 7 contact sheets at 2 fps covering 0–77.1 s (`render-qa/sheet_01..07.png`). Full-resolution frames at each scene's midpoint and 0.2 s before each scene boundary (`render-qa/frame_<scene>_mid_<t>.png`, `frame_<scene>_end_<t>.png`). Extra transition frames at 14.4, 19.6, 45.2 and 66.8 s (`render-qa/extra_transitions_14.4_19.6_66.8_45.2.png`). Every image was read.

Automated hints: `blackdetect` and `freezedetect` (n=0.001, d=2 s) reported nothing.

### Hook (0–3 s): `frame_hook_0.00.png`, `hook_0-3s_4fps.png`, `frame_hook_mid_1.35.png`
- **Frame 0:** fully composed. Checklist, "Bước 1/50", orange "Lần thứ 100" badge, hands and title card are all on screen. No fade from black. Pass.
- **Hook moment:** the "Lần thứ 100" badge is visible from 0.0 s and large enough to read on a phone. The push-in and glow land at about 0.3–1.0 s. Pass.
- **On-screen text:** "Kiểm thử bằng tay hay tự động: ai hơn?" is up from frame 0. Pass.
- **First narration word:** "50" starts at 0.07 s (`audio_meta.json`, frame 1). Pass.
- **Critique:** the picture is correct but static. It is a dark checklist with one badge, and from 1.0 s to 2.7 s nothing moves. Nothing in it says "this is a surprise", so a 15-year-old sees a to-do list. The mouse cursor sits on "Kiểm tra giá" in row 7 and covers the text ("Kiểm trc giá").

### Per scene
| Scene (time) | Frames | Findings |
|---|---|---|
| routine 2.7–9.0 | `frame_routine_mid_5.85`, `frame_routine_end_8.80` | Counter, ticks and the shop panel change about every 0.5 s, so pacing is good. Text is readable. The shop panel at step 12 "Tìm sản phẩm" shows a login form. Minor. |
| slip 9.0–14.1 | `frame_slip_mid_11.55`, `frame_slip_end_13.90` | The counter reads **"Bước 38/50" while the voice says "Bước 37"** and step 37 is highlighted. The storyboard says the counter stops at 37/50. The wrong price 210.000đ shows only around 9.0–9.5 s, before the push-in, so the clue is easy to miss. The push-in is on the whole screen, not on step 37. By 13.9 s it pushes the "Bước 38/5…" pill and the browser panel off the right edge, and the title card covers the monitor header. |
| suggest 14.1–19.4 | `frame_suggest_mid_16.75`, `frame_suggest_end_19.20` | **The bottom ~40 % of the frame (y≈1200–1920) is empty navy** apart from the caption, which makes the frame look unfinished. Mai is a static bust and never points at the list as the storyboard asks. Her torso is a white blob with no arms. The "50 bước" panel repeats "Lặp lại" six times, which reads like placeholder content. The on-screen text wraps to two lines with "các bước" alone on line 2. |
| learn 19.4–24.8 | `frame_learn_mid_22.10`, `frame_learn_end_24.60` | Good: code types in, the calendar goes from Ngày 1 to Ngày 14, and the amber "Chạy thử: dừng ở dòng 4" turns into green "Chạy lại". The code is about 26 px tall at 1080 wide, which is borderline on a phone but acceptable as texture. Around 19.4–19.8 s the frame briefly shows Mai and the hands together with no monitor. |
| automate 24.8–32.1 | `frame_automate_mid_28.45`, `frame_automate_end_31.90` | Pacing is good (0→50 count and timer). **The red error banner sits on top of rows 48–50**: half-hidden "50. Đăng xuất" glyphs show above and below it, which looks like a rendering glitch. While the failure is about price, the browser panel still shows a login form ("Tìm sản phẩm" title with login fields), so the 210.000đ price is never shown in the browser. By 31.9 s the push-in crops the header ("Kiểm thử tự động · 5") behind the title card and the calendar at the right edge. The "Hôm trước: 'Đạt'" callback card works. |
| turn 32.1–37.2 (mid-video turn) | `frame_turn_mid_34.65`, `frame_turn_end_37.00` | **The push-in clips text at the left edge for the whole hold:** "t quả chạy đêm qua", "n thử tự động · 50 bước", and the status icons are cut in half. The turn is shown only by an orange pill changing to "12 bước báo đỏ" and rows going red. There is no shake, flash or colour shift, so the "uh-oh" moment lands mostly through the voice. Hands leave the keyboard as the storyboard asks. |
| check 37.2–44.2 | `frame_check_mid_40.70`, `frame_check_end_44.00` | The Trước/Bây giờ comparison is clear, and the amber "Không tìm thấy nút 'Thanh toán'" is good. Around 37.3 s and 38.5 s there are crossfade frames where the checklist shows through the comparison. The arrow between the two buttons is tiny. The lower half of the monitor is empty. The header still says "Trang thử · bấm tay" while the screen shows code. |
| maintain 44.2–48.9 | `frame_maintain_mid_46.55`, `frame_maintain_end_48.70`, `frame_extra_45.20` | Mai appears as a separate cut (about 45.0–46.2 s) instead of leaning in beside the screen, and has the same empty bottom half as suggest. **46.55 s is a motion-blurred whip with clipped text** ("hu-mua-hang.js", "age.click(", "quả"). The end state is clean (one line changes, 50/50 đạt). |
| explore 48.9–56.3 | `frame_explore_mid_52.60`, `frame_explore_end_56.10` | The idea works: a long name, "Mạng yếu", and crossing items off a sticky note. **The phone-holding hands look amateur:** three floating finger pills on each side, bulbous thumbs, the left hand cut by the frame edge, and the tapping finger is a loose blob with no hand. The caption covers the phone's bottom nav ("Giỏ hàng / Đơn hàng"). The phone sits off-centre to the left. |
| found 56.3–62.3 | `frame_found_mid_59.30`, `frame_found_end_62.10` | Two orange-outlined orders and "Đã trừ tiền" in red are clear and readable. It is the second payoff, but it gets no alarm visual and only the orange outline. "Bấm 2 lần" gets crossed out on the sticky note, which can read as "this one didn't matter". The total 189.000đ differs from the 120.000đ used elsewhere; a sharp viewer may notice. |
| report 62.3–66.5 | `frame_report_mid_64.40`, sheet 6 | Clean. The bug ticket and the "51 bước" step are readable. |
| takeaway 66.5–72.9 | `frame_extra_66.80`, `frame_takeaway_mid_69.70`, `frame_takeaway_end_72.70` | **About 66.5–67.4 s is an almost empty frame** with only "Ai hơn ai?" on navy. The puzzle cards fill only the middle third (y≈460–1140), with large dead areas above and below. There are no hands or desk here; this is the only scene that leaves the POV world. The fine print "làm đúng điều được dặn" is about 28 px, which is small on a phone. The final "Không ai hơn ai: cần cả hai" lands well. |
| question 72.9–77.1 | `frame_question_mid_75.00`, `frame_question_end_76.90` | The CTA card and the two option buttons are readable. **The dimmed list keeps scrolling between and behind the card and buttons** (half-glyph rows such as "47. Kiểm tra giá" and "48. Nhập địa chỉ" peek through), which makes the end card look cluttered. |

### Consistency
- The palette (navy, teal, warm off-white, orange accents) and the keyboard hands stay the same across all desk scenes. The phone hands in explore and found use a different, cruder drawing.
- The keyboard hands are mitten-like, with sideways sausage thumbs. They are consistent, but they are the most "amateur" element on screen for most of the video.
- Day labels make sense: Thứ Hai 8:30 / 9:40, then a week later Thứ Hai 7:30–10:50.

### Pacing (no-change stretches longer than ~8 s)
- None found on the 2 fps sheets, and freezedetect agrees. The lowest-energy stretches are suggest (14.1–19.4, only the list highlight changes) and takeaway (66.5–72.9, slow card slide). Both are under 8 s, but they are the likeliest swipe points after the hook.

## 3. Audio

| Check | Result |
|---|---|
| Integrated loudness | -13.5 LUFS (LRA 2.8 LU) |
| True peak | -1.6 dBFS. No clipping. |
| End of narration | Last voice ends about 75.26 s, then 1.84 s of silence to 77.1 s. The last 0.5 s is digital silence (-inf). **Not cut off.** |
| Silences ≥1 s (-40 dB) | 13.00–14.15 (slip pause, intended), 31.03–32.21 (automate hold, intended), 61.28–62.36 (found hold, intended), 75.26–77.10 (end hold) |
| Shorter gaps (0.4–1 s) | At every scene boundary: 2.03, 8.35, 18.53, 24.19, 36.34, 39.34, 43.52, 48.20, 55.66, 65.74 and 72.01 s |
| Music | `audio_meta.json` has `"bgm": null`. **There is no music bed.** Between lines the mix drops below -40 dB, so the gaps are true dead air. Only the narration and the sparse SFX carry the video. |

Raw logs: `render-qa/loudness.txt`, `render-qa/silences.txt`, `render-qa/detect.txt` (empty).

## Prioritized improvements (should-fix)

1. **No music, dead air at every cut (whole video).** Add a quiet license-checked bed about 18–22 dB under the voice, or at least room tone. Duck it at 13.0 s, 31.0 s and 61.3 s so the dramatic pauses still feel intentional. `assets/audio/music/` is still empty, so this needs a licensed track first.
2. **turn, 32.6–37.2 s:** the push-in cuts off the left-hand text and icons. Re-centre the zoom on the "12 bước báo đỏ" pill, or zoom less. Add one beat of visual alarm when the rows go red, for example a fast stagger of red rows with a brief red edge vignette. This is the mid-video turn and it should land visually, not only through the voice.
3. **suggest 14.1–19.4 s and maintain about 45.0–46.2 s:** the bottom 40 % of the frame is empty. Lower the camera or scale Mai up so the desk fills the frame. Let her point at the list as the storyboard says. Replace the six identical "Lặp lại" bars with the real step names ("Đăng nhập", "Tìm sản phẩm", …) tinted teal.
4. **slip, 9.0–14.1 s:** change the counter to "Bước 37/50" so it matches the voice. Push in on row 37 and the price panel, and keep the wrong price (210.000đ) in the browser panel while the tick lands. That plants the clue the automate scene pays off. Keep the right-hand pill inside the frame at 13.9 s.
5. **takeaway, 66.5–67.4 s:** the opening frame is empty. Have the cards already on screen, or slide in by 0.2 s. Scale the cards up to fill about 60 % of the height, and enlarge or drop the fine print "làm đúng điều được dặn".
6. **explore and found, 48.9–62.3 s:** redraw the phone grip so the fingers attach to the hands, and give the tapping finger a hand. Centre the phone and keep the caption off the nav bar, either by raising the phone or moving the caption below it. For the found payoff, add a red "Trừ tiền 2 lần!" flag or a short shake on the second order.
7. **automate, 29–32 s:** give the error banner a solid backing or move it over empty space so no half-hidden rows show through. Make the browser panel show the price page with 210.000đ instead of a login form.
8. **question, 72.9–77.1 s:** dim or blur the scrolling list behind the CTA much more, or stop the scroll, so the card and buttons sit on a calm background.
9. **maintain, 46.3–46.8 s:** the whip transition shows clipped, blurred text mid-scene. Shorten it or replace it with a cut.
10. **Hook, 0–2.7 s:** move the cursor off the "Kiểm tra giá" text. Consider a tiny "99 lần trước" ghost, or the counter rolling 99→100 at 0.3 s, so the badge reads as a surprise and not a label. Keep frame 0 composed as it is now.
11. **Minor continuity:** the check screen header says "bấm tay" over code. Prices are 189.000đ vs 120.000đ. Striking through "Bấm 2 lần" on the sticky note may suggest the idea was dropped. Use a tick or circle instead.

## Needs human review (not checked by QA)
- [ ] Mix balance between the narrator (Hải Đăng), Mai (Trúc Ly) and the SFX by ear. The level difference between the two voices is not measured here.
- [ ] TTS pronunciation: "cốt" for code, numbers ("năm mươi", "ba mươi bảy", "mười hai"), and "Đặt hàng"/"Thanh toán" said without quotes.
- [ ] SFX timing against on-screen actions: clicks in routine, tension hit in slip, error beep at the red row and at the second order, chime when rows turn green, pop on the cards.
- [ ] Whether the gaps of 0.6–1.2 s between scenes feel like deliberate pauses or dead air on a phone speaker.
- [ ] Overall feel and length. 77 s is long for this audience; check that the second act (turn → maintain, 32–49 s) holds attention.
- [ ] Music choice and license once a bed is added (`assets/LICENSES.md` and `audio-manifest.json`).
