#!/usr/bin/env bash
# Self-review artefacts for one render (render-qa.md §1–3):
#   tools/review.sh renders/<name>.mp4     (run from videos/it/tester-sau-ngay-phat-hanh)
# Writes ../../../content/it/tester-sau-ngay-phat-hanh/qa/<stem>/ : format.json, sheet_NN.png (2 fps),
# hook_0-3s_4fps.png, frame_0.0.png, scene-mid frames, loudness.txt, silences.txt, hints.txt
set -euo pipefail
MP4="$1"
STEM=$(basename "$MP4" .mp4)
OUT="../../../content/it/tester-sau-ngay-phat-hanh/qa/$STEM"
mkdir -p "$OUT"
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels:format=duration -of json "$MP4" > "$OUT/format.json"
ffmpeg -y -v error -i "$MP4" -vf "fps=2,scale=270:-1,tile=6x4" "$OUT/sheet_%02d.png"
ffmpeg -y -v error -t 3 -i "$MP4" -vf "fps=4,scale=270:-1,tile=6x2" -frames:v 1 "$OUT/hook_0-3s_4fps.png"
ffmpeg -y -v error -ss 0 -i "$MP4" -frames:v 1 "$OUT/frame_0.0.png"
node -e '
const sb=require("../../../content/it/tester-sau-ngay-phat-hanh/storyboard.json");
const html=require("fs").readFileSync("index.html","utf8");
const re=/data-composition-id="(\d\d-[^"]+)"[^>]*data-start="([\d.]+)" data-duration="([\d.]+)"/g; let m; const out=[];
while((m=re.exec(html))) out.push(`${m[1]} ${(+m[2] + +m[3]/2).toFixed(2)}`);
console.log(out.join("\n"));' > "$OUT/mids.txt"
while read -r id t; do ffmpeg -y -v error -ss "$t" -i "$MP4" -frames:v 1 -vf scale=540:-1 "$OUT/mid_${id}.png"; done < "$OUT/mids.txt"
ffmpeg -v info -i "$MP4" -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | tail -n 14 > "$OUT/loudness.txt"
ffmpeg -v info -i "$MP4" -af silencedetect=noise=-40dB:d=1 -f null - 2>&1 | grep silence_ > "$OUT/silences.txt" || true
ffmpeg -v info -i "$MP4" -vf "blackdetect=d=0.1,freezedetect=n=0.001:d=2" -an -f null - 2>&1 | grep -E "black_|freeze_" > "$OUT/hints.txt" || true
# momentary loudness per second (to compare voice vs SFX-only moments)
ffmpeg -v info -i "$MP4" -af ebur128=framelog=verbose -f null - 2>&1 | grep -E "^\[Parsed_ebur128.*t: *[0-9]+\.[0-9]" | awk '{for(i=1;i<=NF;i++){if($i=="t:")t=$(i+1); if($i=="M:")M=$(i+1)}; s=int(t*2)/2; if(!(s in seen)){seen[s]=1; printf "%.1f %s\n", s, M}}' > "$OUT/momentary.txt" || true
echo "$OUT"
