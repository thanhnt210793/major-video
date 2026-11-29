# Render QA: tester-loi-he-thong-that-20261120-9

- Render: `videos/it/tester-loi-he-thong-that/renders/tester-loi-he-thong-that-20261120-9.mp4` (draft)
- QA run: 2026-11-20, independent render-qa agent
- Timings used: `videos/it/tester-loi-he-thong-that/tools/timing.json` (storyboard start/duration ignored, as instructed)
- Evidence: only the images in `render-qa/` (the other files in this folder belong to the builder and were not used)
- Known and accepted items, not re-reported: in-house room tone bed instead of licensed music, garbled same-bug `visual` text in the storyboard, length over 60 s, mitten-style hands, abstract net diagram, red edge flash on each failure, the "Thử 3/3 · lỗi" sticker.

**Verdict: PASS. No MATERIAL issues found.** Everything below is NITPICK.

## 1. Format (ffprobe)

| Item | Expected | Actual | Result |
|---|---|---|---|
| Video | h264 1080×1920 | h264 1080×1920 | OK |
| Frame rate | 30 fps | 30/1 | OK |
| Duration | timing.json total 72.2 s | 72.200 s | OK (over the 30–60 s convention, accepted) |
| Audio | 1 stream | 1 × aac | OK |

## 2. Visual scan

Coverage:
- Contact sheets `render-qa/sheet_01..06.png` cover 0–72 s at 2 fps.
- A 10 fps strip around every cut: `render-qa/cut_<t>s_10fps_from<t-0.6>.png` (14 cuts, ±0.6 s each).
- Full-resolution mid and end-of-scene frames: `render-qa/frame_<scene>_{mid,end}_<t>.png`, plus side-by-side copies in `render-qa/trio_A..E_*.png`.
- 10 fps detail strips on suspected transients: `render-qa/detail_*.png`.

Checked across the whole timeline:
- Vietnamese diacritics are correct in every caption, OS label, UI string and typed field ("ít cay nha", "Huỷ đơn", "Đặt món thất bại", "Rút kinh nghiệm", ...).
- No placeholder or debug content.
- Palette, phone, monitor and hands are consistent from scene to scene.
- Typed text, counters, toasts and tags match the narration at every step:
  - counter 12→25→38
  - "ghi chu 1" / "abc" both succeed
  - "Thử 1/3→2/3→3/3"
  - the report form fills step by step and its button changes to "Đã gửi"
  - toggle Bật→Tắt, then the "38 · không tăng nữa" counter and the "Cách tạm · chưa phải bản sửa" sticker
  - "12 Lê Lợi, cổng sau 🌶" fails with "Lỗi mới · chưa khách nào gặp"
  - spinner, then a success screen listing both fields
  - 0→8→15→22→24/24
  - "Ai sót?" struck out, then "Vì sao bài kiểm tra sót?" typed
  - new test data rows, then "Tự chạy mỗi lần cập nhật" with green ticks
- No caption is left over from the previous scene at any cut: every scene's caption clears before or at the cut.
- No black frames or frozen stretches. `blackdetect` and `freezedetect` reported nothing.

### Hook (0–3.2 s): `frame_0.0.png`, `hook_0-3s_4fps.png`, `cut_3.2s_*`
- **Frame 0:** fully composed, not a fade. It shows the checklist with "Ô ghi chú cho quán · mình · thứ Hai · Đạt" next to the red "Hệ thống thật · Đặt món thất bại" card, with the hands on the keyboard. Large and readable at phone size.
- **Hook moment:** the green tick and the red card are side by side from 0.0 s. The push-in and red flash happen around 0.5 s.
- **On-screen text:** "Hệ thống thật · 11:30 trưa" is up at frame 0. The caption appears by 0.25 s.
- **First narration word:** "Mình" at 0.06 s (`audio_meta.json` voices[0]).

### Per-scene findings (all NITPICK)

| Scene | Frames | Finding |
|---|---|---|
| alarm→mai (9.2 s) | `detail_mai_transition_9.2-9.7_10fps.png` | During the slide transition (about 9.3–9.4 s) the POV hands float without forearms, and the new caption "Không ai trách em đâu." sits over the outgoing monitor. This lasts 2–3 frames. |
| mai | `frame_mai_mid_11.40.png` | Mai is seated at her own desk and waves. She is not standing behind the chair pointing at the screen as the storyboard describes. It still reads fine. |
| cant-repro | `detail_cantrepro_toast_15.4-16.4_10fps.png`, `trio_A` | While "abc" is being typed, the success toast cross-fades over the order card for about 0.1–0.2 s each time. The ghosted "Cơm gà xôi mỡ" overlaps "Đặt món thành công". |
| repro | `detail_repro_toast_25.7-26.5_10fps.png` | Same cross-fade ghosting when the failure toast re-appears for try 3, around 26.2 s. One frame at 10 fps. |
| report | `trio_B` (30.15 s) | The cursor covers the "Đã gửi" label for about 0.3 s ("Đặ▸ửi"). |
| same-bug end (42.8–43.3 s) | `cut_43.4s_*` | The pushed-in phone is cropped at the top, so the OS label sits on the phone header. The caption "Chưa khách nào gặp cả." covers the bottom row of the emoji tray. Both stay readable. |
| confirm | `cut_43.4s_*`, `sheet_04` | The tag "Ô địa chỉ · chặn tạm" shows for about 2.5 s. The storyboard says "first second". No narration or earlier scene sets up the address field being blocked, so a viewer may not register it. |
| regression | `sheet_05`, `cut_54.1s_*` | Anh Quân's "Đã lên hệ thống thật · bỏ chặn tạm" is fully visible for only about 0.8–1.0 s before the cut, while the caption is also changing. A fast reader catches it. Holding it a little longer would help. |
| takeaway | `detail_takeaway_bugdrop_63.5-64.3_10fps.png` | The falling bugs pass behind the title card, so there is no text overlap. Fine. |
| question | `trio_E`, `frame_question_end_72.00.png` | The "?" badge overhangs the phone's right edge. This looks intended. The last frame is clean: no caption, cursor in the empty note field. |

### Pacing
There is no stretch longer than about 8 s without a visible change. The longest scenes are alarm and confirm at 6 s each, and both have counter, highlight, typing or push-in changes. The longest static holds are under 1.5 s: repro tail 26.4–27.6 s, and the end card after the narration ends at 70.86 s.

## 3. Audio
- Integrated loudness -15.0 LUFS, LRA 2.3 LU, true peak -1.4 dBFS. No clipping.
- `silencedetect` (-40 dB, 1 s) found no silences. The room tone bed keeps the level above the threshold, so this check cannot show gaps between lines.
- End: the last 0.3 s peaks at -42.6 dB and averages -54.1 dB. The last word ends at 70.86 s, leaving a 1.34 s tail, so nothing is cut off.

## Needs human review (not checked by QA)
- [ ] Mix balance of narration, room tone and SFX. The overall level is fine; the balance needs ears.
- [ ] VieNeu pronunciation, especially "Tú", "Quân", "biểu tượng cảm xúc" and the quoted lines in Mai's scene.
- [ ] Whether Mai's line should sound like a different speaker from the narrator.
- [ ] SFX timing by ear: error beeps on the three tries, notification pings at 12→25→38, heartbeat in the alarm scene, chair swivel at the cut to Mai.
- [ ] Overall feel and pace at 72 s on a phone.
