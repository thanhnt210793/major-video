#!/bin/bash
# Self-review artifacts for one render (render-qa.md §1–3):
#   bash tools/qa.sh <n>     (from the HyperFrames project root)
# -> ../../../content/it/tester-truoc-ngay-phat-hanh/qa/<render-stem>/
set -e
n=$1
stem=tester-truoc-ngay-phat-hanh-20261120-$n
mp4=renders/$stem.mp4
out=../../../content/it/tester-truoc-ngay-phat-hanh/qa/$stem
mkdir -p $out
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate:format=duration -of json "$mp4" >| $out/ffprobe.txt
rm -f $out/sheet_*.png
ffmpeg -v error -y -i "$mp4" -vf "fps=2,scale=270:-1,tile=6x4" "$out/sheet_%02d.png"
ffmpeg -v error -y -t 3 -i "$mp4" -vf "fps=4,scale=270:-1,tile=6x2" -frames:v 1 "$out/hook_0-3s_4fps.png"
ffmpeg -v error -y -ss 0 -i "$mp4" -frames:v 1 "$out/frame_0.0.png"
node -e '
const t=require("./tools/timing.json");
for (const s of t.scenes) console.log(s.id, (s.start+s.duration/2).toFixed(2), Math.max(0,(s.start+s.duration-0.2)).toFixed(2));
' | while read id mid end; do
  ffmpeg -v error -y -ss $mid -i "$mp4" -frames:v 1 -vf scale=540:-1 "$out/mid_${id}_${mid}.png"
done
ffmpeg -v info -i "$mp4" -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | tail -n 14 >| $out/loudness.txt
ffmpeg -v info -i "$mp4" -af silencedetect=noise=-40dB:d=1 -f null - 2>&1 | grep silence_ >| $out/silences.txt || true
ffmpeg -v info -i "$mp4" -vf "blackdetect=d=0.1,freezedetect=n=0.001:d=2" -an -f null - 2>&1 | grep -E "black_|freeze_" >| $out/blackfreeze.txt || true
# momentary loudness per 0.5 s (to see SFX-only stretches vs narration)
ffmpeg -v info -i "$mp4" -af "ebur128=metadata=1,ametadata=print:key=lavfi.r128.M:file=-" -f null - 2>/dev/null | awk '/pts_time/{split($0,a,"pts_time:");t=a[2]} /lavfi.r128.M/{split($0,b,"=");m=b[2]; k=int(t*2); if(!(k in mx)||m>mx[k])mx[k]=m} END{for(k=0;k in mx;k++) printf "%.1f %s\n", k/2, mx[k]}' >| $out/mloud.txt
cat $out/ffprobe.txt | tr -d '\n ' ; echo
grep -E "I:|LRA:|Peak:" $out/loudness.txt
echo "silences:"; cat $out/silences.txt
echo "black/freeze:"; cat $out/blackfreeze.txt
ls $out
