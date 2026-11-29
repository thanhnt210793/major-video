# Render QA — tester-loi-he-thong-that-20261120-7

- Render: `videos/it/tester-loi-he-thong-that/renders/tester-loi-he-thong-that-20261120-7.mp4` (draft)
- QA run: 2026-11-20, independent `render-qa` pass
- Scene timings used: `videos/it/tester-loi-he-thong-that/tools/timing.json`. The storyboard start, duration and `durationSeconds` values (84.6 s) are stale pre-build estimates, so they were not used.
- Evidence: all images are in `render-qa/`. The builder's other files in this folder were not used.
- Known and accepted, so not re-reported: no licensed music (in-house room-tone bed), garbled `visual` text for same-bug, runtime over the 30–60 s convention, mitten-style shared hands, abstract net diagram in the takeaway.

## Verdict: **PASS** (no blocking issues). There are 4 MATERIAL should-fix items, listed at the end.

## 1. Format (ffprobe)

| Item | Expected | Actual | OK |
|---|---|---|---|
| Video | h264 1080×1920 | h264 1080×1920 | yes |
| Frame rate | 30 fps | 30/1 | yes |
| Duration | 30–90 s, matching the real timeline | 72.200 s, matching timing.json `total` 72.2 | yes |
| Audio | 1 stream | 1 aac stream | yes |

## 2. Visual scan

Coverage: contact sheets at 2 fps for 0–72 s (`sheet_01..06.png`, 6 sheets). Full-resolution frames at each scene's midpoint and 0.2 s before each scene ends (`frame_<id>_mid_*.png`, `frame_<id>_end_*.png`, with side-by-side copies in `pair_<id>.png`). Extra probes: `frame_probe_*.png`, `strip_*.png`.

Automated hints: blackdetect and freezedetect reported nothing.

Pacing: no stretch longer than 8 s goes without a visible change. The longest still stretch is the designed hold in alarm at about 6.5–9.2 s, and a slow push-in runs through it.

### Hook (0–3.2 s): checked, passes
Files: `frame_00.00.png`, `hook_0-3s_4fps.png`, `pair_hook.png`
- Frame 0 is fully composed. It has the monitor, the green-ticked checklist, the red card "Đặt món thất bại", the "Hệ thống thật · 11:30 trưa" pill and the hands. There is no fade.
- The hook moment (a green tick next to the red card) is on screen at 0.0 s. It is the highest-contrast element and readable at phone size. A red pulse and a push-in follow at about 0.5 s, and the orange outline on the "Ô ghi chú cho quán" row appears at about 0.75 s.
- On-screen text is visible from 0.0 s. The first narration word ("Mình") starts at 0.06 s.
- NITPICK: "mình · thứ Hai" (about 22 px) is the line that ties the tick to "you". It is small on a phone, but the narration says it in scene 2.

### alarm (3.2–9.2 s)
Files: `pair_alarm.png`, sheet_01
- The counter goes 12 → 25 → 38 and matches the label "38 đơn thất bại". The cursor moves to the ticked row, which gets an orange outline, and the push-in holds on "Mình đã sót chỗ nào?". Nothing wrong.

### mai (9.2–13.6 s)
Files: `pair_mai.png`, `strip_9.4-12.2_68.6.png`
- NITPICK: Mai's line ("Không ai trách em đâu.") starts at 9.32 s. Its caption shows over the outgoing alarm monitor until about 9.9 s, so she speaks before she appears.
- NITPICK: at the end of the scene (13.4 s), Mai's arm reaches toward the mug on her desk while the phone glows bottom-left. It reads as reaching for her coffee, not as pointing at the test phone.

### cant-repro (13.6–18.6 s)
Files: `pair_cant-repro.png`
- The inputs "ghi chu 1" and "abc" both succeed, and they match the later "Dữ liệu thử của mình" box.
- NITPICK: the previous "Đặt món thành công" card is still showing while the second note ("a…") is typed (16.1 s). The UI state lags the action.

### clue (18.6–22.8 s)
Files: `pair_clue.png`
- "Đơn lỗi (38)" matches the earlier counter. The emoji icons are highlighted, and the test-data box "ghi chu 1 · abc · test" contrasts with them clearly. Nothing wrong.

### repro (22.8–27.6 s)
Files: `pair_repro.png`
- "Thử 1/3 → 2/3 → 3/3 · lỗi" is in sync with the taps and the red cards.
- NITPICK: the red "Thử n/3 · lỗi" tag covers the phone's signal icon and sticks out past the phone edge. From about 26.5 s it duplicates the label "Thử 3 lần · lỗi cả 3", so two badges say the same thing.
- NITPICK: the red screen-edge vignette fires twice here, after already firing in the hook. It fires again at 41 s and 65 s, so the effect loses force.

### report (27.6–32.7 s)
Files: `pair_report.png`
- The form fields match the storyboard: steps, expected, actual, environment and screenshot. "Gửi anh Tú" changes to "Đã gửi", and Tú's reply appears on "Anh làm theo". Nothing wrong. The small header text ("Phiếu báo lỗi #214") is legible but small.

### stopgap (32.7–37.5 s)
Files: `pair_stopgap.png`, `frame_probe_33.7.png`
- **MATERIAL:** from about 33.3 to 34.5 s, the push-in crops text at the left edge of the frame: "ng theo dõi · Hệ thống thật", "Đơn thất bại" with its first letter cut, and "Cho gõ biểu tượng" touching the edge.
- The switch flips to "Tắt" as "tạm chặn" is spoken. 38 shows "không tăng nữa", and new orders get green ticks. The yellow "Cách tạm · chưa phải bản sửa" sticker is intended.
- NITPICK: Quân's message wraps so that "nhé." sits alone on the second line.

### same-bug (37.5–43.4 s): the mid-video turn
Files: `pair_same-bug.png`, `frame_probe_40.0.png`, `frame_probe_41.6.png`
- The turn lands. "Khoan đã…" comes at 37.56 s. The address field "12 Lê Lợi, cổng sau" gets focus and the chili is added at about 40 s. "Đặt món" is tapped, a short spinner runs, and the red "Đặt món thất bại" card appears at about 41.0 s with a red outline on the address field and the vignette. The label "Thử chỗ tương tự → tìm thêm một lỗi" follows at about 41.5 s.
- NITPICK: the failure looks the same as the earlier ones. Only the red outline on the address field and the narration tell the viewer this is a new bug.
- NITPICK: nothing on screen backs up "Chưa khách nào gặp cả". A quick callback to the clue list (which shows only note-field rows) would make it visible.
- NITPICK: after the push-in, the label pill covers the phone's status bar.

### confirm (43.4–49.4 s)
Files: `frame_probe_43.6.png`, `frame_probe_45.4.png`, `pair_confirm.png`
- **MATERIAL:** from 43.4 to about 44.9 s, Quân's two-line message ("Ô địa chỉ cũng đã chặn tạm. Bản sửa cho cả hai ô đã lên bản thử.") covers the top of the phone. That hides the "Bản sửa" badge, the one cue that this is the fixed build. The message also adds information the narration doesn't say, and it competes with the caption "Bản sửa tới." for the viewer's attention.
- After that, the "Bản sửa" badge shows, both fields are re-entered with the chili, and the spinner suspense holds until the cut, as designed.
- NITPICK: under the spinner overlay, the faded field text runs into the spinner label: "ít cay Đang đặt món…".

### regression (49.4–54.1 s)
Files: `strip_49.6-52.4.png`, `frame_probe_51.2.png`, `pair_regression.png`
- **MATERIAL:** the payoff of the 6 s suspense ("Đặt món thành công") stays on screen for only about 1 s (49.4–50.3 s). It sits at normal phone scale with no push-in, and the proof that both fields passed is tiny text ("Ghi chú + ớt · địa chỉ + ớt", about 16 px). The release moment is easy to miss.
- NITPICK: while the counter runs, it lags the ticked boxes by 1–2. At 6/24, 8 boxes are ticked. At 9/24 (51.75 s), 10 are ticked. Later states (12/24, 18/24, 24/24) match.
- 24/24 and the label "Lỗi quả ớt: đã sửa · phần cũ 24/24 đạt" match. Quân's "Đã lên hệ thống thật · bỏ chặn tạm" appears only after 24/24, as the storyboard specifies.

### retro (54.1–57.9 s)
Files: `pair_retro.png`
- "Ai sót?" is struck through and replaced by "Vì sao bài kiểm tra sót?", matching the storyboard. The answer is held back for the next scene.
- NITPICK: a lone "Vì" is visible for about 1.5 s before "Ai sót?" gets its strike-through.

### new-tests (57.9–63.2 s)
Files: `pair_new-tests.png`
- The callback row from frame 1, then the cause, then 5 new data rows (note and address), then green ticks with "Tự chạy mỗi lần cập nhật". All of it matches the narration. Nothing wrong.

### takeaway (63.2–68.4 s)
Files: `pair_takeaway.png`, `strip_63.1-63.5_30fps.png`, `frame_probe_63.3.png`
- The chili slips through the gap, a "khách thật" card turns into a red X, and the net is patched with "+ dữ liệu có biểu tượng" until all cards are green. It reads clearly. No numbers appear.
- NITPICK: for 2 frames at the 63.2 s cut, the previous caption "mỗi lần cập nhật." floats over the customer cards.
- NITPICK: the title uses straight quotes ("đạt") while other UI text uses curly quotes.

### question (68.4–72.2 s)
Files: `pair_question.png`, `strip_question_69.0-71.4_4fps.png`
- **MATERIAL (low):** while the narrator asks "bạn sẽ gõ gì để thử ô ghi chú này?", the phone types the known answer, "ít cay nha" plus the chili, by itself (69.0–70.3 s) and then clears the field. This hands viewers the answer they were just shown, so comments are more likely to repeat it than suggest new test inputs. Better: show only the empty field with a blinking cursor, as in the storyboard.
- The question card is large and readable from 68.4 s. Narration ends at 70.86 s, followed by a 1.3 s hold.
- NITPICK: the "?" badge overlaps the right end of the field.

### Across all scenes
- Vietnamese diacritics: correct in every frame read. No placeholder or debug text was found.
- Hands, devices and palette are consistent. Each frame has one hero.
- Captions never cover a key UI element in the frames sampled. On phone scenes the caption sits at about y 1465–1555 (`frame_probe_40.0.png`), close to TikTok's bottom description overlay; a human should check this in the app (see below).

## 3. Audio (measured)

| Check | Result |
|---|---|
| Integrated loudness | -15.1 LUFS (LRA 2.3 LU) |
| True peak | -1.7 dBFS. No clipping. |
| Silences (-40 dB, 1 s or longer) | None. The room-tone bed is continuous. |
| End of file | Max level in the last 0.2 s is -43.6 dB. Narration ends at 70.86 s, so nothing is cut off. |
| Voice vs scene bounds | Every scene's `voiceEnd` falls before its scene ends (timing.json). No narration crosses a cut. |
| First word | 0.06 s |

## Needs human review (not checked by QA)
- [ ] Narration and bed balance. Whether the bed audibly drops at "còn ô địa chỉ thì sao?" (37.5–43.4 s), as the storyboard asks.
- [ ] TTS pronunciation, especially Mai's quoted line spoken in the narrator voice, the "Đặt món" and "biểu tượng" lines, and number reading.
- [ ] SFX timing against on-screen actions: error beep at 0.45 s, notifications at 3.2–4.5 s, heartbeat, chair swivel, taps.
- [ ] Caption position against the TikTok/Shorts bottom overlay on a real phone, for the phone-scene captions at about y 1500.
- [ ] Overall feel of the 72 s runtime for a 15-year-old viewer.

## Prioritized fix list
1. **MATERIAL**, confirm, 43.4–44.9 s: shorten Quân's message or move it below the phone so it doesn't hide the "Bản sửa" badge. Better still, drop the second clause and let the badge carry the cue.
2. **MATERIAL**, regression, 49.4–50.3 s: hold the "Đặt món thành công" payoff for about 1.5–2 s with a small push-in, so the release lands.
3. **MATERIAL**, stopgap, 33.3–34.5 s: re-frame the push-in so no text is cut at the left edge.
4. **MATERIAL (low)**, question, 69.0–70.3 s: remove the auto-typed "ít cay nha" plus chili and keep the field empty with a blinking cursor.
5. NITPICK: regression counter lags the ticked boxes by 1–2 while counting.
6. NITPICK: the previous caption flashes over the takeaway cards for 2 frames at 63.2 s.
7. NITPICK: Mai's line starts before she is on screen (9.3–9.9 s). Her end gesture reads as reaching for the mug.
8. NITPICK: the same-bug failure looks the same as the earlier ones, and nothing on screen shows "chưa khách nào gặp".
9. NITPICK: smaller items: duplicate "Thử 3/3" badges, red vignette used four times, the lone "Vì" in retro, the stale success card in cant-repro, overlap in the spinner label, straight quotes in the takeaway title, the "?" badge overlapping the field, and the label pill covering the phone status bar.
