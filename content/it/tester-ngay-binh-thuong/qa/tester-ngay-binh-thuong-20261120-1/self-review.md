# Self-review — tester-ngay-binh-thuong-20261120-1 (v1, draft)

Render: `videos/it/tester-ngay-binh-thuong/renders/tester-ngay-binh-thuong-20261120-1.mp4` · 2026-11-20 · draft quality · render 2 m 06 s

## Format (ffprobe)
| | expected | actual |
|---|---|---|
| video | 1080×1920, 30 fps | h264 1080×1920, 30/1 ✓ |
| duration | storyboard 82.2 s | 82.2 s ✓ |
| audio | one stream | aac 48 kHz stereo ✓ |

## Scores
| Kịch bản | Hình ảnh | Âm thanh | Nhịp |
|---|---|---|---|
| 8 | 6.5 | 5 | 5.5 |

## What works
- Hook frame 0 fully composed: ticket with highlighted **200.000đ** + orange sticky "Trước hay sau mã giảm giá?", POV tag up at 0.0 s; first word at 0.09 s; readable well before 1 s (hook strip `hook_0-3s_4fps.png`).
- One shared world (office wall/desk parallax, chị Mai's desk, monitor, POV hands, phone layer). Story beats read: question at 9:00 → asks → answer → boundary tests → lunch → bug found exactly where the morning sticky was → pushback → repro steps → report → "anh quên nhập mã" → retest green → takeaway → closing question.
- All on-screen Vietnamese has correct diacritics; no clipped text found; captions karaoke-highlight every word.

## Problems (prioritised)
1. **Dead air at cuts** (silencedetect): 7.9–9.8 s (2.0 s), 16.2–17.6, 21.0–22.4, 43.4–45.1, 52.3–54.1, 77.2–78.7. Scenes were kept at storyboard lengths although the voice is 1–2 s shorter → the video drags (82 s). Tighten every scene to voice + ~0.45 s (keep the intentional "guess" pause).
2. **Narration too quiet**: −18.2 LUFS integrated (target ≈ −14 for Shorts/TikTok); peak −1.6 dBTP so there is headroom. Normalise each voice clip (also evens out Hải Đăng / Trúc Ly / Quốc Tuấn levels).
3. **SFX balance**: pen-strike (−29 dB source ×0.4), freesound tap (−46 dB RMS), keyboard typing ×0.2 and the sparse 1-tick/s clock are effectively inaudible; huh/ting/beep sources are near 0 dBFS. Re-gain every effect from measured 50 ms RMS to sit ~8–10 dB under the voice; use Kenney click for taps and the continuous wall-clock tick for the guess pause.
4. **Caption flicker**: two caption groups overlap for one frame at group changes ("m năng nghe rất dễ: h", "giờ đ Đạt! phí").
5. **Hook sticky** has a large empty lower half (hidden calc block still takes space).
6. **Closing frame**: storyboard asks for a question card centred on screen; v1 only has the small top tag over a big blank sticky.
7. **Found**: the curved arrow is drawn over the circled "Miễn phí"; the tag "Mong đợi: 15.000đ · Thực tế: miễn phí" appears before the bug is found (spoils the reveal) — show it when the ring lands.
8. **Doubt**: the step counter card covers the phone's cart header; move it to the empty lower part of the phone.
9. **Takeaway**: team avatars small; fine otherwise.

## Needs human ears (cannot be verified by QA)
Pronunciation of "ô e xê đê"-type terms (none here), "Tú", numbers read as words; voice balance between the three presets; whether the comedic "huh" fits the tone.
