# Render QA: it/tester-sau-ngay-phat-hanh

- Render: `videos/it/tester-sau-ngay-phat-hanh/renders/tester-sau-ngay-phat-hanh-20261120-3.mp4` (draft)
- QA run: 2026-11-20, independent `render-qa`
- Evidence: all files in this folder (`render-qa/`) were extracted by this QA run. The builder's `sheet_*`, `mid_*` and `self-review.md` in the parent folder were **not** used.
- Scene timings: `videos/it/tester-sau-ngay-phat-hanh/tools/timing.json` (as built). The storyboard `start`/`duration` values are stale (see Format).

## Verdict: **FAIL**

### Blocking (fix before publish)
1. **29.7–35.0 s `found`: the "hidden" button is clearly visible.** The narration says *"nút Đặt hàng bị đẩy khỏi màn hình, vuốt mãi cũng không tới"* and the pill says *"Lỗi: chữ to nhất làm khuất nút Đặt hàng"*. On screen, though, a teal button strip and a large, fully readable orange "Đặt hàng" label sit **inside** the phone body, between the thumbs and above the bottom bezel (`frame_found_mid_32.33.png`, `frame_found_end_34.77.png`). A 15-year-old will see that the button is right there, so the scene contradicts the lesson the hook promised. Fix: clip the button with the screen edge so that only a 4–8 px teal sliver shows, then put the orange dashed marker *below/outside* the screen with an arrow, or drop the label text.
2. **53.6–55.4 s `confirm`: the "fixed" layout looks broken.** In the "after the fix" shot, the "Đặt hàng" button sits over the bottom half of "50.000đ", and the scrolled "Nhà riêng" row runs under the "10:00" status bar (`frame_extra_53.90.png`, also `frame_confirm_mid_52.68.png` for the status-bar overlap). In a video about a tester catching layout bugs, the fix screen shows a new layout bug. Fix: lay out the fixed cart so that Tổng tiền and the button stack with a gap, and clip scroll content below the status bar.

### Should-fix (prioritised, with timestamps)
3. **~46.9–47.7 s `report` → checklist crossfade.** For about half a second the bug ticket and the checklist dissolve over each other, giving unreadable double text ("Đăng nhập" over "Cỡ chữ to nhất…", `frame_report_mid_47.38.png`). Use a slide or hard cut, or fade one fully out before the other comes in.
4. **55.4–62.1 s `ba-noi`: Bà nội art and staging.**
   - Her own phone overlaps the right side of her face at the payoff moment ("cười tít mắt"), so her happiest moment is half-covered (`frame_ba-noi_end_61.94.png`). Move the phone to the side so her whole face shows.
   - The hand at the bottom centre of the call is a fingerless beige stump (`frame_extra_60.40.png`, `frame_ba-noi_end_61.94.png`). On an elderly character this can read as clumsy or odd. Draw a proper hand holding the phone, or remove it.
   - The "image" glyph (mountain-in-frame) behind the "Bản sửa đã phát hành" pill looks like a broken-image placeholder, and the pill sits on top of it inside the call UI. Replace it with a real wall-picture drawing, or remove it, and move the pill outside the phone.
   - On her phone, "Đặt hàng" wraps onto two lines and touches the button's left edge (the "Đ" almost clips). Centre it with padding.
   - The call timer is stuck at 00:09 from 58.8 to 62 s.
   - Portrayal itself: warm and respectful. She smiles and laughs, wears glasses, and nothing mocks her (the same is true of the 24–27 s flashback, `frame_insight_mid_26.97.png`). No comic reading found.
5. **12.9–18.1 s `feedback`: probable swipe point.** For about 5 s the same sentence appears in large text on the card while the caption repeats it word by word underneath. The only changes are the highlight and the push-in. The attachment is labelled `anh-chup.png`: an ASCII filename with no diacritics that reads as placeholder or debug text. Fix: rename it to "Ảnh chụp màn hình", or drop the label. Also add one beat of change around 15.5 s, e.g. the attachment thumbnail pulses or tilts toward the camera to set up the 23 s zoom.
6. **Clock contradictions** (small but sloppy):
   - The relief scene's pill says **8:14**, but the monitor bar in the same frame says **8:15** (`frame_relief_end_12.70.png`).
   - The monitor bar is stuck at "8:15" in `report` (pill 8:50), in `confirm` ("Hai hôm sau") and in the end card (`frame_question_end_77.61.png`).
   - The grandmother's flashback phone shows the *current* time, 8:30.

   Fix: drive the monitor clock from the scene, or hide it.
7. **8.0–12.9 s `relief`: push-in crops the monitor.** The "B" of "Bảng việc" is cut at the left edge, "8:15" at the right, and the coffee mug at the right (`frame_relief_end_12.70.png`). The "Góp ý mới" toast also cuts across Chị Mai's chat bubble mid-line ("Sáng nay thử nhanh…"), which looks cluttered. Reduce the push-in scale or keep a safe margin, and place the toast so it doesn't slice a text line.
8. **41.1–44.8 s `mai`: Chị Mai looks unfinished, and the scene is static for about 3.5 s.**
   - Her body is a white blob with no arms or hands, and the teal headphones round her neck read like a neck pillow (`frame_mai_mid_42.95.png`).
   - No nod is visible.
   - Two stacked pills ("Đừng đoán thay người dùng" and "Chị Mai · trưởng nhóm kiểm thử") compete for the hero.

   Add arms resting on the desk and a visible nod or head tilt on "nhé em", and merge the name tag into one small label.
9. **POV keyboard hands** (hook, relief, feedback, report, question) are mitten-like paddles with thumbs folded inward (`frame_hook_0.00.png`). They also take up the bottom ~40 % of every desk scene with nothing happening there. The phone-holding hands are much better. Consider shared-art cleanup, or a tighter camera on desk scenes that gives the monitor more height.
10. **Empty bottom third:**
    - `puzzle` (`frame_puzzle_end_24.06.png`: y 1500–1920 is empty) and `why` (`frame_why_mid_38.05.png`).
    - `takeaway` (`frame_takeaway_end_72.68.png`: y 1460–1920 is empty).
    - `ba-noi` (y 1650–1920).

    Scale the content up or move it down. In `puzzle`, a lone finger drifts in from the bottom-right corner, with no hand or arm, into the empty area (`frame_puzzle_mid_21.18.png`).
11. **Triple-repeated text in `payoff` (62–68 s).** "Mẹ tôi tự đặt được cháo rồi." appears at once in the top pill, the notification and the caption (`frame_payoff_mid_65.05.png`). Drop the pill (the notification is the hero). The heart also covers the closing quote mark.
12. **Takeaway checklist inconsistency (68–72.9 s).** It lists 4 rows (no "Thông báo") before adding "Thử với chữ to nhất". Every other checklist in the video has 5. The timeline label "Viết" is vague; "Viết code" or "Lập trình" is clearer. The avatar row and the "Sau phát hành: người dùng thật" label are small for a phone.
13. **`why` (35–41 s).** The "Mặc định" chips are drawn on top of the slider knobs, so they hide the very evidence (the slider sitting in the middle) that the narration points to (`frame_extra_41.00.png`). Put the chip under the slider.
14. **`insight` (24.3–29.7 s).** The thought-bubble tail circles collide with the "Máy thử 4" label and the caption box's left edge. The top ~280 px of the flashback bubble is empty dark space.
15. **Small text** (non-essential, but illegible on a phone):
    - the monitor title bar ("Bảng việc · Nhóm Kiểm thử", ~22 px)
    - the report ticket's "ảnh khách + máy thử" and "lập trình viên"
    - the faint "Cuộc gọi với Bà nội đã kết thúc · 3 phút" on the lock screen
    - the end card's "bà / ông / mẹ / bố / em" labels are fine; the takeaway avatar row is small.
16. **Length.** At 77.8 s, the video is above the channel's 30–60 s guideline in CLAUDE.md, though inside the 30–90 s QA window. Two places to tighten: the middle stretch 41–50 s (Mai + bug ticket), and the 1.0–1.25 s pauses at 34.1–35.1 s and 66.9–68.1 s, where nothing moves.
17. **Storyboard timing is stale** (bookkeeping, not visible to viewers). `durationSeconds` is 81.2 but the render is 77.83 s (Δ 3.37 s), and the scene starts differ. Sync `storyboard.json` with `tools/timing.json`.

## 1. Format (ffprobe)

| Item | Expected | Actual | Result |
|---|---|---|---|
| Video | 1080×1920 | h264 1080×1920 | pass |
| Frame rate | 30 fps | 30/1 | pass |
| Duration | 30–90 s and ±0.1 s of storyboard 81.2 s | 77.833 s (timing.json total 77.81) | **mismatch with storyboard** (Δ 3.37 s); within 30–90 s; over the 60 s channel guideline |
| Audio | one stream | 1 × AAC 48 kHz stereo | pass |

## 2. Visual scan

Contact sheets (2 fps, whole video): `sheet_01.png` … `sheet_07.png` (0–78 s; all read).
Full-resolution frames at each scene's midpoint and 0.2 s before each boundary: `frame_<scene>_mid_<t>.png`, `frame_<scene>_end_<t>.png` (30 files; times in `times.txt`).
Extra detail frames: `frame_extra_7.80.png`, `frame_extra_41.00.png`, `frame_extra_46.90.png`, `frame_extra_53.90.png`, `frame_extra_60.40.png`.

### Hook (0–3 s): `hook_0-3s_4fps.png`, `frame_hook_0.00.png`
- **Frame 0 is fully composed.** It shows the monitor with 5 green ticks, the orange-bordered customer card *"Mẹ tôi tìm mãi không thấy nút Đặt hàng."*, the hands on the keyboard and the pill "Sáng sau ngày phát hành · 8:15". There is no black frame and no fade-in.
- **The hook moment (the feedback card next to the all-green list) is up and readable at 0.0 s.** The card text is about 60 px tall at full resolution, so it is readable at phone size. Its orange-border flash and the push-in run over 0.25–0.75 s, with the "ting" at 0.45 s.
- **On-screen text is up from frame 0.**
- **The first narration word ("Xanh") starts at about 0.12 s** (voice start 0.05 s plus word start 0.07 s, from `audio_meta.json` frame 1).
- The checklist rows are blank skeleton bars (intended by the storyboard). Acceptable, though they lean placeholder-looking.
- Hook verdict: meets "The first second on screen". No finding.

### Per scene

| # | Scene (built start) | Frames | Findings |
|---|---|---|---|
| 1 | hook 0.00 | `frame_hook_0.00.png`, `frame_hook_mid_1.47.png`, `frame_hook_end_2.73.png` | OK (see Hook). The caption sits over the keyboard hands; the hands look like mittens (#9). |
| 2 | smoke 2.93 | `frame_smoke_mid_5.35.png`, `frame_smoke_end_7.57.png` | Clear, one hero, and the counter advances 0/5 → 5/5. Prices are consistent everywhere (35.000 + 15.000 = 50.000đ). The "Hệ thống thật · tài khoản thử" chip is small but legible. OK. |
| 3 | relief 7.77 | `frame_relief_mid_10.33.png`, `frame_relief_end_12.70.png` | Push-in crops the edges; the toast cuts through the chat bubble; the clock reads 8:14 vs 8:15 (#6, #7). The storyboard's lean-back and coffee beat isn't visible (minor). |
| 4 | feedback 12.90 | `frame_feedback_mid_15.50.png`, `frame_feedback_end_17.89.png` | Placeholder-looking `anh-chup.png`; card and caption repeat each other for about 5 s (#5). |
| 5 | puzzle 18.09 | `frame_puzzle_mid_21.18.png`, `frame_puzzle_end_24.06.png` | Strong. The 5 ticks plus "Máy của khách ?" grid, and the zoomed screenshot ending at Tổng tiền with "Nút Đặt hàng đâu?", match the narration. Empty bottom; floating finger (#10). |
| 6 | insight 24.26 | `frame_insight_mid_26.97.png`, `frame_insight_end_29.48.png` | Warm grandmother flashback. The 200 % slider matches "to nhất". Bubble-tail collision and empty top band (#14); the flashback clock reads 8:30 (#6). |
| 7 | found 29.68 | `frame_found_mid_32.33.png`, `frame_found_end_34.77.png` | **Blocking #1**: the button is visible and readable. At the end the push-in tucks the phone top under the pill. |
| 8 | why 34.97 | `frame_why_mid_38.05.png`, `frame_why_end_40.94.png`, `frame_extra_41.00.png` | The question-then-answer beat works. A sixth phone, "Máy thử chữ to nhất", sits next to the "5 máy thử", which is fine. The chips hide the sliders (#13). |
| 9 | mai 41.14 | `frame_mai_mid_42.95.png`, `frame_mai_end_44.57.png` | Character looks unfinished; static; two pills (#8). The quote matches the narration. |
| 10 | report 44.77 | `frame_extra_46.90.png`, `frame_report_mid_47.38.png`, `frame_report_end_49.78.png` | Ticket content is accurate (steps, photos, Anh Tú). Crossfade mush (#3); stale 8:15 clock (#6). |
| 11 | confirm 49.98 | `frame_confirm_mid_52.68.png`, `frame_extra_53.90.png`, `frame_confirm_end_55.19.png` | **Blocking #2**: the button overlaps the total and content runs under the status bar. The "Cỡ chữ 200%" chip is a good touch. |
| 12 | ba-noi 55.39 | `frame_ba-noi_mid_58.77.png`, `frame_extra_60.40.png`, `frame_ba-noi_end_61.94.png` | Respectful and warm, but her face is occluded, the hand is a stump, and the background glyph reads as a placeholder (#4). |
| 13 | payoff 62.14 | `frame_payoff_mid_65.05.png`, `frame_payoff_end_67.75.png` | Clear emotional beat. The same text appears three times; the heart covers the quote mark (#11). |
| 14 | takeaway 67.95 | `frame_takeaway_mid_70.42.png`, `frame_takeaway_end_72.68.png` | The "Phát hành" flag in the middle of the track reads well. 4-row checklist, vague "Viết", empty bottom third (#10, #12). |
| 15 | question 72.88 | `frame_question_mid_75.34.png`, `frame_question_end_77.61.png` | The end card is not cluttered: one question, one CTA, five family avatars. It covers the hands, which peek out underneath as blobs. Stale 8:15 clock. Static hold 76.3–77.8 s (fine). |

Diacritics: no missing or incorrect Vietnamese diacritics found in any frame read. The only non-Vietnamese-looking string is `anh-chup.png` (#5).

### Pacing (2 fps sheets)
No stretch longer than about 8 s without visible change. The longest near-static stretches are 13.3–18.1 s (feedback, about 4.8 s, highlight and push-in only), 64.0–67.9 s (payoff, about 4 s), 41.3–44.7 s (mai, about 3.4 s) and 74.5–77.8 s (end card). None breaks the 5–8 s rule. The feedback stretch is still the most likely swipe point (#5).

### Automated hints
`blackdetect` (d ≥ 0.1 s) and `freezedetect` (n = 0.001, d ≥ 2 s) reported nothing (`hints.txt` is empty).

## 3. Audio

Files: `loudness.txt`, `momentary.txt` (100 ms momentary loudness), `silences.txt`, `silences_0.3s.txt`, `silences_-55dB.txt`.
- **Loudness:** integrated −13.9 LUFS, LRA 2.6 LU, true peak −1.3 dBFS. No clipping.
- **Silences:** none at −40 dB for ≥ 1 s, and none even at −55 dB for ≥ 0.3 s. The floor between lines stays around −29 to −36 LUFS momentary (SFX tails or room tone), so there is no dead air at cuts. The longest inter-line pauses are about 0.95 s (17.3→18.2), about 1.05 s (34.1→35.1) and about 1.25 s (66.9→68.1; the storyboard intends a held beat here).
- **End:** voice ends at 76.31 s. The last 0.2 s peaks at −39.9 dBFS (mean −54 dB), so the narration is not cut off.
- **No music bed:** `audio_meta.json` has `bgm: null`, so the storyboard cues about music ("nhạc nền lắng xuống" in `why`, "sáng lên" in `payoff`) aren't realised. That is acceptable, but flagged for the human reviewer.
- **SFX levels:** 52 cues. All but one overlap narration, so this QA run cannot separate their level from the voice. The one cue in a gap, the chair swivel at 41.14 s (volume 0.30), reaches about −14.8 LUFS momentary, roughly voice level, which is loud for a background swivel. Please check it by ear.

## Needs human review
- [ ] VieNeu pronunciation (Hải Đăng and Trúc Ly), especially "Đặt hàng", "kiểm thử", "hai trăm phần trăm" (if spoken) and the quoted customer lines
- [ ] Whether Trúc Ly (Chị Mai, 41.3–44.2 s) reads as calm and warm and distinct from the narrator
- [ ] SFX loudness relative to the voice: hook "ting" at 0.45 s (vol 0.34, the loudest cue), relief sigh at 8.07 s (vol 0.35; does a male sigh fit?), the five taps 18.9–20.6 s, chair swivel at 41.14 s
- [ ] SFX sync with on-screen actions (taps vs finger contact in `puzzle`, `why` and `ba-noi`; the "póc" pops for the "Mặc định" chips at 37.6–38.5 s)
- [ ] Whether the lack of a music bed feels too bare across 78 s
- [ ] Overall feel and length for a 15-year-old: the 41–50 s middle stretch in particular
- [ ] Final judgement on whether Bà nội reads as warm and dignified after fix #4

## Re-check after fixes
Re-render, then re-run this QA, focusing on 29.7–35 s, 46.5–48 s, 53.5–55.4 s and 55.4–62.1 s.
