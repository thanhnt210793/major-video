---
workflow: faceless-explainer
flow: automation
storyboard: no
message: "Hiểu rằng công việc của người kiểm thử phần mềm không dừng ở ngày phát hành: sau đó họ vẫn kiểm tra ứng dụng trên hệ thống thật và lắng nghe người dùng, vì người dùng thật rất đa dạng và khó đoán, và điều họ gặp phải có thể trở thành những bài kiểm tra mới."
destination: tiktok-youtube-shorts
aspect: 1080x1920
language: vi
audience: "Học sinh THCS/THPT đang tìm hiểu nghề nghiệp"
length: 75s
angle: narrative
narration: yes
vo_mode: verbatim
---

## Intent
POV 2D career-guidance short: the viewer is a young software tester at a food-delivery app company, the morning after a release. Every post-release check is green, yet a customer says her mother can't find the "Đặt hàng" button. Five team phones all show it; the tester remembers bà nội's huge-text phone, sets the test phone to the largest font and finds the button pushed off-screen. Report, new test, fix, bà nội orders by herself, the customer says thanks. Warm, light humour at the relief beat; nobody is mocked — bà nội is drawn warmly and respectfully and does it all herself.

## Assets
- ../../../content/it/tester-sau-ngay-phat-hanh/storyboard.json — approved scenes, narration, on-screen text, visuals, SFX cues. Source of truth.
- assets/2d/backgrounds/office-wall-wide.svg, office-desk-band.svg — the shared office world
- assets/2d/devices/desktop-monitor.svg, keyboard-mouse.svg — "my" desk (frames 1, 3, 4, 10, 11, 15)
- assets/2d/hands/pov-hands-keyboard.svg — POV hands on the keyboard / resting on the desk
- assets/2d/characters/coworker-mai.svg — chị Mai (frame 9)
- assets/2d/icons/success-tick.svg (as the tick style), idea-bulb.svg — not used directly; ticks drawn in code in the same style
- assets/fonts/BeVietnamPro-*.ttf — local font (OFL)
- assets/sfx/*.wav — peak-normalised copies of CC0 SFX from repo assets/audio/sfx (rows in assets/LICENSES.md; list in content/…/audio-manifest.json)
- New, drawn in code inside tools/gen.mjs (single-video, not added to the shared library): a redrawn phone and phone-holding hands (fingers wrap behind the phone, thumbs attached to the palms — replaces the shared "floating finger" phone hands that the tester-manual-hay-auto QA flagged), a pointing hand, a top-down desk with six test phones, food-app screens at normal and 200 % text, Android-style font-size settings, bà nội (portrait + video call), a thought bubble, bug report, checklists, chat windows, notification cards, the release track diagram.
- No registry items: the HyperFrames plugin is not installed on this machine; all UI hand-built in the channel style (same as the sibling it/ videos).

## Customizations
- Narration is pre-generated with VieNeu-TTS (voice-raw/, Hải Đăng; scene 9 Trúc Ly) and gain-normalised to −15 LUFS with a −1.5 dB limiter into assets/voice/ by tools/normalize-voice.sh; do not run audio.mjs generate.
- Generated, not hand-edited: `node tools/gen.mjs` rewrites compositions/frames/*, compositions/captions.html, index.html and audio_meta.json `sfx[]`.
- Scene length = voice + tail (≈0.45 s, longer on deliberate holds) instead of the storyboard estimates; timings are synced back to storyboard.json with tools/sync-timings.mjs.

## Notes
- VO_MODE verbatim: frame N narration = storyboard.json scenes[N-1].narration (captions use `narration`; TTS used `ttsNarration`).
- Fictional educational simulation; add no factual claims beyond the storyboard.
- Autonomous overnight build (lam-video Step 5 overrides): style.json used as is; script approval is the go-ahead for review renders.
