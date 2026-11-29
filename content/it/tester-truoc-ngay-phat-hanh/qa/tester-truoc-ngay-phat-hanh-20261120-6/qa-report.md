# Render QA: tester-truoc-ngay-phat-hanh-20261120-6

- Render: `videos/it/tester-truoc-ngay-phat-hanh/renders/tester-truoc-ngay-phat-hanh-20261120-6.mp4` (24.4 MB, file time 2026-11-20 01:41)
- Storyboard: `content/it/tester-truoc-ngay-phat-hanh/storyboard.json` (status approved, 15 scenes, 82.4 s)
- QA run: 2026-11-20, render-qa agent (ffprobe/ffmpeg 9.0.2)
- Frames are in `render-qa/`:
  - 7 contact sheets at 2 fps covering 0–82.4 s
  - the hook strip and frame 0
  - mid-scene and boundary−0.2 s frames for all 15 scenes
  - `extra_*.png` diagnostic frames
- Files outside `render-qa/` (sheet_*, mid_*, self-review.md, *.txt) come from an earlier run and were not used for this report.

## Format

| Item | Expected | Actual | Result |
|---|---|---|---|
| Video | 1080×1920 h264 | 1080×1920 h264 | OK |
| Frame rate | 30 fps | 30/1 | OK |
| Duration | 30–90 s (channel limit), ≈ 82.4 s | 82.400 s | OK |
| Audio | 1 stream | 1 × AAC 48 kHz stereo | OK |
| Black / freeze (auto hint) | none | blackdetect and freezedetect reported nothing | OK |

## Hook (0–3 s), checked

- **Frame 0** (`frame_hook_0.00.png`): fully composed. It shows the chat, Quân's message, "Ổn ạ" typed, the Gửi button, 16:30, the hands and the orange hook text box. Not black, no fade-in. OK.
- **Hook moment**: "Ổn ạ" ready to send plus "Nhưng mình vừa thấy một lỗi trừ tiền…" is visible from 0.0 s and readable at phone size. The push-in finishes by about 0.75 s (`hook_0-3s_4fps.png`). OK.
- **On-screen text**: up from 0.0 s. OK.
- **First narration word**: "Chỉ" at 0.13 s (audio_meta frame 1). OK.
- **Weak points** (should-fix, not blocking):
  - The "finger hovering over Enter" beat doesn't read. The orange Enter key is mostly hidden under the right hand, so the "about to send" tension doesn't show.
  - The hook box sits on the monitor's top bezel. After the push-in it covers the chat header ("Nhóm Phát hàn…" is clipped).
  - Nothing red or money-related is on screen until 12.7 s. The words say "lỗi trừ tiền", but the picture is a calm chat.

## Per-scene findings

| Scene | Time | Frames | Findings |
|---|---|---|---|
| hook | 0–3.2 | frame_hook_0.00, _0.90, _1.60, _3.00, hook strip | See above. The hands are the shared "mitten" hands, consistent with later scenes. |
| chieu-nay | 3.2–7.9 | frame_chieu-nay_5.55, _7.70, extra_4.00 | The "◀◀ 15:00" rewind chip covers the "Phần cũ · kiểm tra lại" title while it is up (about 3.6–4.8 s). The 118-cell grid fills and "118/118 đạt" matches the top box. The "Mới: Chia tiền nhóm" block and the milk-tea cup are OK. The top box overlaps the monitor bezel. |
| bug | 7.9–13.6 | frame_bug_10.75, _13.40 | 25.000đ on screen matches "25 nghìn". The red "Đã trừ 25.000đ" lands only at about 12.7 s. On the group screen Lan's row shows ~~25.000đ~~ struck through, which reads as "she was not charged" just before the wallet says she was. The phone-holding hands have detached finger "pills" floating beside the phone, which looks amateur. The lower half of Lan's phone is empty beige with the caption over it. |
| hesitate | 13.6–19.0 | frame_hesitate_16.30, _18.80 | The confetti messages and the type-then-delete of "Ổn ạ" are OK. Chị Mai's peek (about 16–17.5 s) looks like a clipping bug: she sits inside the monitor's right edge, cut by a vertical panel, and covers the Gửi button. "Nói… hay im?" is only up for about 17.6–19.0 s and covers the chat header text. |
| speak-up | 19.0–24.5 | extra_20.30, frame_speak-up_21.75, _24.30 | From 19.0 to 21.0 s the chat is still on screen, and a red "Khách thật · tiền thật" pill covers "Xanh hết rồi!". The note appears at about 21 s, 2 s into the scene. Its text is typeset, not handwritten, and the baselines don't sit on the tilted ruled lines. The storyboard's orange underline on "Mất tiền thật" is missing on the big note. No hands are shown, although the storyboard has hands pulling the note. The bottom 40 % is a dimmed empty keyboard. |
| send | 24.5–29.4 | frame_send_26.95, _29.20 | The bug card text matches the narration. The chips "Ít gặp · Khách sẽ mất tiền thật · Thử 5 lần, lỗi cả 5" are readable at full resolution (about 30 px). "Đã gửi… cả nhóm im bặt" only appears at about 27.3 s. |
| wait | 29.4–35.3 | frame_wait_32.35, _35.10 | The clock goes 16:32 → 16:34, matching "Một phút… hai phút". "Họp nhanh 5 phút nhé." lands at about 34.0 s with a push-in. During the push-in the header ("Nhóm Phá…"), "16:34", the "Anh Quân" label and the Gửi button are cut off at the frame edges, and the top box covers the header. The hands stay on the keyboard; the storyboard has them resting on the desk. |
| weigh | 35.3–41.7 | extra_35.60, frame_weigh_38.50, _41.50 | Opens on an empty beige board for about 1.3 s. The POV hands holding the small note cover its text ("Hay gặp không? Ít — nhưng 5/5 / … Mất tiền thật" is half hidden by fingers), which looks like an error. A grey bar sticks in from the right edge at y≈410–470. Chị Mai has no name label at the meeting. "Sửa: 2 ngày" matches "hai ngày". |
| tu | 41.7–47.1 | frame_tu_44.40, _46.90 | Anh Tú is only a floating head behind the laptop, with no shoulders or body. The admin panel "Máy anh Tú · Trang quản lý" and the third card read well. The top box covers the board title ("Bản phát hành · 9:00 sáng mai" peeks out under it). |
| decide | 47.1–52.3 | frame_decide_49.70, _52.10 | The switch flips to "Tắt" at about 50.0 s, in sync with the narration. The top box "Chốt: 9:00 lên đúng giờ · Chia tiền nhóm: Tắt" matches. Apart from the small "Anh Quân" tag, nothing marks who speaks the quoted line. |
| mai | 52.3–58.3 | frame_mai_55.30, _58.10 | Mai's design matches the meeting scene (hair, white top, teal collar). The bottom 35 % of the frame is empty navy. The thumbs-up hand floats, detached from any arm. Small shapes poke out under the desk edge (a white and a skin-tone semicircle). The storyboard's warm light spreading to the whole group, and Mai pointing at the composer, are not shown (she gives a thumbs-up instead). The bulb arrives at about 56 s. |
| next-day | 58.3–62.8 | frame_next-day_60.55, _62.60 | "9:00 · sáng hôm sau", the ticks and "Chia tiền nhóm · Sắp có" are OK. The milk-tea cup is semi-transparent over the right hand while it fades in. Static from about 59.6 s. |
| confirm | 62.8–70.4 | extra_65.40, frame_confirm_66.60, _70.20 | "Thử lại 1/5 → 5/5" and "Lan: không trừ tiền" match the top box. Lan already shows "0đ" before the retest is "run". After the switch to the admin panel (about 67 s), the bottom 42 % of the frame is empty for about 3.5 s. |
| takeaway | 70.4–77.2 | frame_takeaway_73.80, _77.00 | The three-step flow sits in the top 40 % and the rest is empty navy. The text is readable but small for the frame, and this is the least TikTok-like frame in the video. |
| question | 77.2–82.4 | frame_question_79.80, _82.20 | The "Ổn ạ / Khoan đã" card is clear. "Anh Quân · trưởng nhóm lập trình" peeks out half-hidden above the card. The whole frame is dimmed. "Bạn chọn nút nào? Bình luận nhé!" covers the composer. |

No missing diacritics, placeholder or debug text was found in any frame read.

## Pacing (2 fps sheets)

- **24.9–34.0 s (send → wait), should-fix.** About 9 s of near-identical chat frames. The only changes are the clock (16:32→16:34), the typing indicator and the hands dropping slightly, and they are barely visible at phone size. The silence is intentional, but with no music bed this is the strongest swipe-away point in the video.
- No other stretch longer than 8 s without change. There are static holds of 3–4 s at next-day (59.6–62.8), confirm (66.5–70.4) and takeaway (74.2–77.2).

## Audio, checked

- **Loudness**: integrated −14.1 LUFS, LRA 3.3 LU, true peak −1.6 dBFS. No clipping.
- **End**: narration ends at 79.9 s and the last 0.5 s is digital silence, so nothing is cut off. That leaves a 2.5 s silent tail (79.9–82.4 s).
- **No music** (`bgm: null` in audio_meta). Every scene cut has a gap below −35 dB:

| Gap (s) | Cut |
|---|---|
| 2.58–3.31 | hook → chieu-nay |
| 7.19–8.00 | chieu-nay → bug |
| 12.49–13.72 (1.2 s) | bug → hesitate |
| 18.32–19.11 | hesitate → speak-up |
| 23.64–24.61 | speak-up → send |
| 28.65–30.39 (≈1.7 s, one tick) | send → wait (the wait voice starts at 30.3 by design) |
| 34.46–35.30 | wait → weigh |
| 46.23–47.10 | tu → decide |
| 51.08–52.35 (1.27 s) | decide → mai |
| 57.15–58.35 (1.2 s) | mai → next-day |
| 61.72–62.89 (1.17 s) | next-day → confirm |
| 69.44–70.47 | confirm → takeaway |
| 75.99–77.26 (1.27 s) | takeaway → question |
| 79.90–82.40 (2.5 s) | end |

About 19.5 s in total (≈24 % of the runtime) is below −35 dB. Scene audio ends 0.7–1.3 s before almost every cut.

## Needs human review

- [ ] Voice mix: are the narrator, Quân, Tú and Mai voices distinct and balanced (VieNeu presets)?
- [ ] TTS pronunciation, especially "ổn ạ", "khoan đã", "bỏ kèo", "năm phút", "hai ngày"
- [ ] SFX timing and level:
  - heartbeat in the hook
  - ticks
  - error beep at about 11.8 s
  - Enter and whoosh
  - switch "tách"
  - comedic spring at 60.6 s
- [ ] Whether the dead air at cuts feels deliberate or empty (there is no music bed yet)
- [ ] TikTok/Shorts safe zone on a real phone: the top text boxes at y≈127–265 may sit under the app's top tabs
- [ ] Overall feel, and whether the humour lands ("bỏ kèo", the milk-tea cup)

## Verdict: PASS (no blocking issues), but not yet polished

**Blocking: none.** These all check out:
- format
- diacritics
- audio levels
- on-screen numbers against narration:
  - 25.000đ / 25 nghìn
  - 2 ngày / hai ngày
  - 5 phút / năm phút
  - 16:32→16:34 / một phút… hai phút
  - 118/118, 5/5 and 9:00

**Should-fix, by priority:**
1. **Dead air at every cut** (≈19.5 s below −35 dB). Tighten scene durations by 0.4–0.8 s, or add a music bed or room tone. Trim the end tail to ≤1 s.
2. **24.9–34.0 s static chat.** Add a slow push to the typing indicator, a pulse on "đang soạn tin…", a hand leaving the keyboard, or a cut-in of Quân's avatar.
3. **Weigh, tu and decide (35.3–52.3 s).**
   - The hands cover the note text.
   - The board opens empty.
   - Tú has no body.
   - Mai has no label.
4. **Empty lower thirds** at mai, at the end of confirm and at takeaway. Re-centre or scale up.
5. **Hesitate:** fix Mai's clipped peek inside the monitor edge.
6. **Top text boxes collide with chat and board headers** in hook, hesitate, wait, tu and question.
7. **Floating hands:** attach the finger pills on the phone-holding hands and Mai's thumbs-up hand.
8. **Bug scene:** remove the strikethrough on Lan's 25.000đ in the group list, or label it "đã rời", so the wallet charge clearly contradicts it.
9. **Hook:** make the Enter key and finger visible, or tint "lỗi trừ tiền" red.
