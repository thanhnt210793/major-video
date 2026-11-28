---
name: career-script
description: Start a new Career POV video — by default a "Một ngày làm <nghề>" video (a day at work, difficulties and advantages, career ladder with salary, what to study), or a one-situation POV video when asked — research and fact-check it, and write the Vietnamese script plus content/<slug>/storyboard.json for human approval. Use whenever the user wants a new video, career, topic or POV scenario, before any animation work. Ends at the approval gate.
argument-hint: <career or POV scenario>
---

# Career POV — research and script (pipeline steps 1–3)

This is the entry point for every new video in this repo. Do not start HyperFrames (`/hyperframes`, `/faceless-explainer`) for a new video until this skill's approval gate is passed.

Topic: $ARGUMENTS

## 0. Set up

- Pick the career group from `content/nhom-nganh.json`. A video spanning several groups goes in `tongquan`. If none fits, ask the user before adding a group there.
- Pick the series (CLAUDE.md "Video format"). The default since 2026-10-28 is **"Một ngày làm <nghề>"** (`"series": "mot-ngay"`). Make a one-situation POV video only when the user asks for one.
- Pick a short ASCII kebab-case name: `mot-ngay-<occupation>` for the series, e.g. `mot-ngay-lap-trinh-vien`; otherwise a name for the situation, e.g. `junior-dev-production-bug`.
- The slug is `<group>/<name>`, e.g. `it/mot-ngay-lap-trinh-vien`, and the video lives in `content/<slug>/`.
- If the group is marked `safetySensitive`, apply the safety rules in step 2 and in CLAUDE.md from the start.
- If `content/<slug>/storyboard.json` already exists, resume: read it and `content/<slug>/script.md`, and continue from the first unfinished step.
- Otherwise copy [storyboard.mot-ngay.template.json](storyboard.mot-ngay.template.json), or [storyboard.template.json](storyboard.template.json) for a one-situation video, to `content/<slug>/storyboard.json`.

## 1. Narrow the topic

- **"Một ngày làm <nghề>":** one occupation, as specific as the plan names it (e.g. "Lập trình viên phần mềm (web, mobile, back-end)", not "IT").
  - Start from the occupation's summary in `kichban/<group>/<n>-<occupation>/KE-HOACH.md` and the group's `kichban/<group>/top-5-nganh-hot.md`. They hold a first pass at the day, what to study, the realities and sources. Re-open every source; don't copy claims.
  - The occupation's situation idea in its KE-HOACH.md becomes the day's **highlight** scene (`diem-nhan`, 5–9 s). Keep its twist, cut it to one beat, and avoid repeating a situation an earlier video of the same occupation already told.
- **One-situation video:** one career and one concrete situation that can be shown in about 45 s. If the request is broad ("nghề lập trình viên"), propose 2–3 specific situations and let the user choose.

Fill `title`, `learningObjective` (one sentence), and `closingQuestion`.

## 2. Research (plan §5 step 2)

- Find authoritative sources: training institutions, professional associations, manufacturer or technical documentation, government or labour statistics, practitioner interviews. Prefer Vietnamese sources for claims about Vietnam.
- Every factual statement the video will make gets a `research[]` entry: `id` (`fact-001`…), `claim`, `sourceUrl`, `accessedAt` (YYYY-MM-DD), `status`, `confidence` (high/medium/low), `notes`.
- `status`: `verified` only if you opened the page this session and it supports the claim as worded; `simulation` for fictional story elements; `unverified` for anything else. Never invent or guess a URL.
- Safety-sensitive careers: no dangerous procedures, and nothing a viewer could read as full instructions.
- "Một ngày làm <nghề>" needs these, each with a source:
  - **Salary per rung:** from a named survey or report, or for public-sector jobs the legal pay scale (coefficient × base salary, with the decree). Record the unit (VND/month), gross or net, median or average, the sample and the data year. When sources disagree (e.g. a job board's entry pay vs a salary survey's), say so in the notes and pick the one the script can state honestly.
  - **The ladder:** the usual rungs and years. For private-sector jobs it is common practice that differs by company, so word it that way. For public-sector jobs, use the official grades (hạng chức danh) from the legal text.
  - **What to study:** the official major names from the Ministry's current lists. Never name or rank a specific school.
    - University: Thông tư 74/2026/TT-BGDĐT. It replaces 09/2022 for admissions from 01/01/2027 and uses six-digit codes.
    - College, trung cấp and trade routes, when relevant: Thông tư 77/2026/TT-BGDĐT, in force from 01/12/2026.
    - Show names on screen, not codes. The codes go in the research notes.
  - **The day and the difficulties/advantages:** a source for each general statement ("phần lớn thời gian…", "nhiều nơi tuyển…"). The day's events themselves are a fictional `simulation`.

## 3. Write the storyboard

**"Một ngày làm <nghề>"** (`series: "mot-ngay"`, 3–5 min: target 180–300 s, at most 330 s). Every scene has a `part`, in this order, and every part appears. The validator enforces this. Keep scenes 5–9 s, so a video has roughly 25–45 scenes. `it/mot-ngay-lap-trinh-vien` is the worked example.

| `part` | About | What it shows |
|---|---|---|
| `hook` | 3–4 s, then a 4–6 s map | Scene 1 is the hook: inside the day already, with a promise the video keeps. Scene 2 is the map: it carries the hook's question forward and names the four parts ("Một ngày · Khó khăn, thuận lợi · Lương từng bậc · Học gì"), so viewers know the pay and majors are coming. Say "khó khăn, thuận lợi", never "khó và dễ": "dễ" reads as "easy to get hired". |
| `mot-ngay` | 70–100 s | POV through the day, with an on-screen clock jumping between beats: start of day, the core work, working with others, the highlight, learning or tools, end of day and working hours. |
| `kho-khan-thuan-loi` | 40–55 s | Three or four difficulties, then three or four advantages, each sourced. Honest, not a sales pitch. |
| `thang-tien-luong` | 45–70 s | One ladder; each rung carries its pay and one line on what the work becomes. Then the directions after the senior rungs (expert or manager), then the caveat scene: pay varies by company, city and skill. Source and year on screen. |
| `nganh-hoc` | 40–55 s | Official major names, other routes (college, short courses plus projects), and the skills employers ask for (languages, teamwork, real projects, internships), all sourced. |
| `cau-hoi` | 5 s | Invites a comment, e.g. which occupation's day to show next. |

- **Signposts:** long videos need them.
  - The map scene (scene 2) names the four parts with the same words used everywhere after. It answers the hook's question forward ("Còn lại làm gì?…") instead of announcing an agenda.
  - The four names then shrink to a corner strip that stays on screen, with the current part lit.
  - At each part change, the strip lights the next name with a ~1.5 s overlay on a moving frame, and the narration starts under it. Never use a silent full-frame title card: it is an exit point.
  - End each part on the next question as an open loop, e.g. a typing bubble from the character asking about pay.
  - Inside a part, number the items with their total ("Khó khăn 2/3") and let the counter do the counting rather than saying "thứ hai".
  - Pair items where the story allows, e.g. a difficulty that is also an advantage.
- **The POV world:** the info parts stay in it. The ladder, pay and majors appear on the character's phone, laptop or a whiteboard, not as a slideshow. Change the setting at least once per part, so a long video doesn't sit in one frame for a minute.
- **Pay:** never the hero of the hook as a promise of riches, and never animated with overshoot. The caveat scene is not optional.
- **Timing:** timings may shift, and scenes may be split or merged within a part, but scenes must stay contiguous.

**One-situation video:** fill the seven template scenes (0–4 hook, 4–11 POV action starts, 11–19 observe the problem, 19–28 analyze/fix, 28–37 result/check, 37–42 takeaway, 42–45 question). Timings may shift, but scenes must stay contiguous and total 30–70 s.

Write scenes 2..N first, then scene 1 last with the `career-hook` skill (load it with the Skill tool). The hook is drawn from the story's strongest moment. In draft mode the skill applies its top candidate, adds the `hook` object to the storyboard, and writes the runner-ups to `content/<slug>/hook-options.md`.

Per scene:
- `part` ("Một ngày làm <nghề>" only): the part from the table above.
- `narration`: one idea, natural spoken Vietnamese with correct diacritics. This text is also the caption text.
- `ttsNarration` (optional): the same words spelled for VieNeu-TTS — numbers as words ("hai mươi tư phần trăm"), acronyms the Vietnamese way ("ô e xê đê" for OECD). The voice must sound fully Vietnamese, so use `<en>…</en>` only for an English word Vietnamese speakers really say in English, and prefer a Vietnamese word. It must not change the meaning.
- `onScreenText`: short and readable on a phone. It complements the narration rather than repeating it.
- `visual`: what the viewer sees from the first-person view (hands, device, UI state, motion).
- `assets`: SVG names, reusing files from `assets/2d/` where possible.
- `sfx`: short cue names (`keyboard-typing`, `notification`…).
- `sound` (optional): the scene's sound design in plain Vietnamese for the reviewer: effects, mood, and when they hit ("tiếng tin nhắn dồn dập", "tiếng tim đập to dần"). The kichban file shows it as **Âm thanh**, and the reviewer can edit it; keep `sfx` in step with it.
- `factIds`: links to `research[]`.

The PostToolUse hook validates `storyboard.json` on every edit. You can also run `node scripts/validate-storyboard.mjs content/<slug>/storyboard.json` yourself. Fix all errors.

## 4. Write `content/<slug>/script.md` for the reviewer

This is the human-readable review copy, generated from `storyboard.json` (the JSON stays the source of truth) with `node scripts/script-md.mjs content/<slug>/storyboard.json`. That script writes items 1–4 below. Items 5–6, "Open issues" and the approval line go in `content/<slug>/script-notes.md`, which it appends. Re-run it after every storyboard change. Write it — and the storyboard's `visual`, `format` and research `claim`/`notes` text — in Vietnamese. It contains:
1. Audience and learning objective.
2. Claims table: id, claim, source, status.
3. Scene table: time, narration, on-screen text, visual, assets, SFX, animation notes.
4. Hook: the chosen pattern, frame 0, the promise and its payoff scene, plus the two runner-ups from `hook-options.md`.
5. TTS pronunciation notes.
6. Uncertain claims to verify or remove.

## 5. Independent review

Launch the `fact-checker` and `vi-script-reviewer` agents in parallel on `content/<slug>/storyboard.json`. Apply every must-fix item. If wording changes affect a claim, re-run `fact-checker` on that claim. Copy any unresolved items into `script.md` under "Open issues".

## 6. Approval gate — stop here

Present the following:
- the path to `script.md`
- the scene table
- the hook and its two runner-ups, so the user can swap before approving
- the claims and their statuses
- the open issues

Ask the user to approve or request changes. Only after an explicit approval:
1. Set `"status": "approved"` in `storyboard.json`.
2. Add `Approved by <name> on <date>` to `script.md`.
3. Log the research and script time with `/career-log <slug>`.

Then suggest `/career-build <slug>`. Never set `approved` on your own judgment.
