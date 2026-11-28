---
name: hoan-thanh
description: Tidy up a finished Career POV video — keep the final render and everything needed to edit or rebuild the video later (script, sources, notes, logs, QA report, the narration takes actually used, the HyperFrames project and its tools), delete draft renders, snapshots, check artifacts, unused narration takes and draft QA pictures. Shows the list and asks before deleting anything. Use when the person says a video is finished ("video ổn rồi", "dọn dẹp", "hoàn thành", "/hoan-thanh <video>"), after /career-qa has passed on the final render.
argument-hint: <video: slug, name, videos/<slug>, content/<slug> or its kichban file>
---

# Hoàn thành — tidy a finished video

Video: $ARGUMENTS

The person is usually the non-technical reviewer from `/lam-video`. Talk to them as that skill says: plain Vietnamese, no paths or commands in chat, and end every message with **Việc của bạn:** ….

Deleting is not reversible, and renders and snapshots are git-ignored, so they are not in git either. Never delete anything the person has not seen in the list and agreed to.

## 1. Make the plan (deletes nothing)

```bash
node scripts/hoan-thanh.mjs "<video>" --plan <scratchpad>/hoan-thanh-plan.json
```

Add `--final <videos/<slug>/renders/<file>.mp4>` only if the person named the render to keep.

- **Exit 2 or `final: null`:** the newest render has no passing QA report. Don't pick an older render yourself, because that would delete the newer ones. Tell them in one line that the video isn't checked yet, and offer to run `/career-qa` on the newest render first.
- **`warnings` not empty:** say each one in plain words before asking anything:
  - The script is not approved.
  - The final render is not the newest one, so newer renders would be deleted.
  - The final render has no QA report.
- **If the video was never approved or QA'd,** suggest finishing `/lam-video` Step 7 first. Continue only if they insist.

## 2. Show the list and ask

In chat, give:
- **Bản giữ lại:** the final render's name, date and length (`ffprobe`), and that it passed the check.
- **Giữ lại để sau này sửa được:**
  - kịch bản, nguồn và ghi chú
  - lượt đọc đã dùng
  - dự án dựng (hình, giọng, nhạc, hiệu ứng, công cụ)
  - báo cáo kiểm tra
  - file kịch bản để duyệt
- **Sẽ xoá:** each group from the plan's `groups`, with count and size, and the total. Name the draft renders, e.g. "bản xem thử 1–7".

Then ask with AskUserQuestion:
- **"Xoá như trên"** (recommended)
- **"Giữ thêm một bản nháp"** — ask which one, then re-run step 1 after removing that render from the plan
- **"Chưa xoá"**

## 3. Apply

Only after they choose "Xoá như trên":

```bash
node scripts/hoan-thanh.mjs --apply <scratchpad>/hoan-thanh-plan.json
```

The script:
- refuses any path outside `videos/<slug>/` and `content/<slug>/`, and refuses the final render;
- removes the folders it emptied;
- adds a row to `content/<slug>/production-log.md`.

Then:
1. Show the final render in Explorer: `node scripts/kichban.mjs open --reveal <final>`.
2. Update the video's row in `kichban/KE-HOACH.md` and the occupation's `KE-HOACH.md`: "Đã có video".
3. Tell them how much space was freed.
4. Remind them that nothing is pushed until they say "push". Pushing is the channel owner's call.

## Never

- Delete anything outside the video's two folders: no `kichban/`, `assets/`, `scripts/`, and no other video.
- Delete `storyboard.json`, research, notes, logs, the QA report of the final render, the narration takes in `voice-build.json` or a `takes-log.json` `chosen`, or the HyperFrames project files (`index.html`, `compositions/`, `assets/`, `tools/`, `audio_meta.json`, `caption_groups.json`, `.hyperframes/caption-skin.html`).
- Run `git` commands that rewrite or discard history.
- Run `npx hyperframes publish`, `cloud`, `lambda` or `feedback`.
