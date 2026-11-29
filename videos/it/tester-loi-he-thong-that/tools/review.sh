#!/bin/bash
# Self-review pack for one render: ffprobe, 2 fps contact sheets, hook strip + frame 0,
# scene-mid frames, loudness, silences, black/freeze hints.
# usage: bash tools/review.sh <n>     (from videos/it/tester-loi-he-thong-that)
set -e
n=$1; name=tester-loi-he-thong-that-20261120-$n
mp4=renders/$name.mp4
out=../../../content/it/tester-loi-he-thong-that/qa/$name
mkdir -p "$out"
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate:format=duration -of json "$mp4" > "$out/ffprobe.txt"
ffmpeg -v error -y -i "$mp4" -vf "fps=2,scale=270:-1,tile=6x4" "$out/sheet_%02d.png"
ffmpeg -v error -y -t 3 -i "$mp4" -vf "fps=4,scale=270:-1,tile=6x2" -frames:v 1 "$out/hook_0-3s_4fps.png"
ffmpeg -v error -y -ss 0 -i "$mp4" -frames:v 1 "$out/frame_0.0.png"
node -e '
const T=require("./tools/timing.json");
for (const s of T.scenes) console.log(s.id+" "+(s.start+s.duration/2).toFixed(2));
' | while read id t; do ffmpeg -v error -y -ss $t -i "$mp4" -frames:v 1 -vf scale=540:-1 "$out/mid_${id}_$t.png"; done
ffmpeg -v info -i "$mp4" -af ebur128=peak=true -f null - 2>&1 | grep -A16 "Summary" > "$out/loudness.txt" || true
ffmpeg -v info -i "$mp4" -af silencedetect=n=-40dB:d=0.4 -f null - 2>&1 | grep -E "silence_(start|end)" > "$out/silences.txt" || true
ffmpeg -v info -i "$mp4" -vf "blackdetect=d=0.1,freezedetect=n=0.001:d=2" -an -f null - 2>&1 | grep -E "black_|freeze_" > "$out/detect.txt" || true
cat "$out/ffprobe.txt" | tr -d '\n ' ; echo
cat "$out/loudness.txt" | grep -E "I:|LRA:|Peak:"
echo "silences:"; cat "$out/silences.txt" | sed 's/.*silence_/  /'
echo "detect:"; cat "$out/detect.txt"
ls "$out"
