---
workflow: faceless-explainer
flow: automation
storyboard: no
message: "Thấy một ngày làm việc bình thường của người kiểm thử phần mềm: đọc kỹ yêu cầu, hỏi ngay chỗ chưa rõ, thử ở sát các mốc dễ sai, và báo lỗi rõ đến mức lập trình viên làm theo là thấy lỗi — vì người kiểm thử và lập trình viên cùng một đội."
destination: tiktok-youtube-shorts
aspect: 1080x1920
language: vi
audience: "Học sinh THCS/THPT đang tìm hiểu nghề nghiệp"
length: 67s
angle: narrative
narration: yes
vo_mode: verbatim
---

## Intent
POV 2D career-guidance short: the viewer is a young software tester at a food-delivery app company on an ordinary day — a question at 9:00 about the free-shipping threshold, boundary tests, and a bug at 15:00 exactly where the question was. Warm, light humour at "trên máy anh vẫn chạy", nobody is blamed.

## Assets
- ../../../content/it/tester-ngay-binh-thuong/storyboard.json — approved scenes, narration, on-screen text, visuals, SFX cues. Source of truth.
- assets/2d/backgrounds/office-wall-wide.svg, office-desk-band.svg — the shared office world (all office frames)
- assets/2d/devices/desktop-monitor.svg, keyboard-mouse.svg — "my" desk (frames 1–6, 9, 11–15)
- assets/2d/hands/pov-hands-keyboard.svg — POV hands, typing (desk frames)
- assets/2d/devices/smartphone.svg + hands/pov-hands-phone.svg — test phone (frames 7, 8, 10, 13)
- assets/2d/characters/coworker-mai.svg — chị Mai (frames 2, 4, 14)
- assets/fonts/BeVietnamPro-*.ttf — local font (OFL)
- assets/sfx/*.mp3|ogg — CC0 SFX copied from repo assets/audio/sfx (rows in assets/LICENSES.md; list in content/…/audio-manifest.json)
- New, drawn in code inside tools/gen.mjs (single-video, not added to the shared library): requirement ticket UI, sticky note, kanban board, number line, bug-report form, chat windows, simple avatars (mình / chị Mai / anh Tú), lunch boxes, delivery scooter.
- No registry items used: the registry was not searched in this overnight build (the HyperFrames plugin is not installed on this machine); all UI was built by hand in the channel style. Worth a catalog pass (chat-message, success-check) on a later revision.

## Customizations
- Narration is pre-generated with VieNeu-TTS by /career-voiceover (Vietnamese); do not run audio.mjs generate. Index plays assets/voice-norm/NN.wav = the same clips with a static gain to −13.5 LUFS.
- No licensed music: a channel-owned room-tone bed self-generated with FFmpeg (assets/audio/music/room-tone-bed--inhouse-tester-20261120.wav, LICENSES.md row) sits ~20 dB under the voice; tools/make-bed.sh cuts it to assets/bgm/bed.wav with dips in the deliberate pauses. Hook voice 01.wav has its "…" pause shortened by 0.28 s (original in assets/voice-raw/).
- Generated, not hand-edited: `node tools/gen.mjs` rewrites compositions/frames/*, compositions/captions.html, index.html and audio_meta.json `sfx[]`.

## Notes
- VO_MODE verbatim: frame N narration = storyboard.json scenes[N-1].narration, unchanged (captions use `narration`; TTS used `ttsNarration`).
- Fictional educational simulation; add no factual claims beyond the storyboard.
- Autonomous overnight build (lam-video Step 5 overrides): style.json used as is; script approval is the go-ahead for review renders.
