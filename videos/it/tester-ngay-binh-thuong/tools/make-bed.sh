#!/usr/bin/env bash
# Room-tone bed for this video.
#
# 1) The shared, channel-owned source (once): assets/audio/music/room-tone-bed--inhouse-tester-20261120.wav
#    = FFmpeg lavfi only, no third-party material: brown noise band-passed 70–650 Hz + a very quiet
#    A2/E3/A3 sine pad with a slow tremolo, 95 s, mono 48 kHz, levelled to −30 LUFS (stereo measure).
#    Re-create with:  tools/make-bed.sh --source
# 2) Per video: cut to the video length (tools/bed-plan.json, written by tools/gen.mjs), set the level
#    (BED_LUFS, ≈ 20 dB under the −15 LUFS voice mix), dip −8 dB in the deliberate pauses and fade out
#    over the last second  →  assets/bgm/bed.wav (referenced by index.html, track 9).
#
#   tools/make-bed.sh            (run from videos/it/tester-ngay-binh-thuong, after node tools/gen.mjs)
set -euo pipefail
SRC=../../../assets/audio/music/room-tone-bed--inhouse-tester-20261120.wav
BED_LUFS=${BED_LUFS:--36}
if [ "${1:-}" = "--source" ]; then
  T=$(mktemp -u).wav
  ffmpeg -y -v error -filter_complex "anoisesrc=color=brown:amplitude=0.6:sample_rate=48000:duration=95:seed=7,highpass=f=70,lowpass=f=650,volume=0.5[n];sine=f=110:sample_rate=48000:duration=95,volume=0.10[s1];sine=f=164.81:sample_rate=48000:duration=95,volume=0.06[s2];sine=f=220:sample_rate=48000:duration=95,volume=0.035[s3];[s1][s2][s3]amix=inputs=3:normalize=0,tremolo=f=0.1:d=0.3,lowpass=f=900[p];[n][p]amix=inputs=2:normalize=0,afade=t=in:d=2,afade=t=out:st=93:d=2,aformat=channel_layouts=stereo" -ar 48000 "$T"
  I=$(ffmpeg -v info -i "$T" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
  ffmpeg -y -v error -i "$T" -af "volume=$(awk -v i="$I" 'BEGIN{printf "%.2f", -30 - i}')dB" -ac 1 -c:a pcm_s16le "$SRC"
  rm -f "$T"; echo "wrote $SRC"; exit 0
fi
read TOTAL FO0 < <(node -e 'const p=require("./tools/bed-plan.json");console.log(p.total, p.fadeOut[0])')
DIPS=$(node -e 'const p=require("./tools/bed-plan.json");
  // smooth 0.3 s ramps into/out of each dip (gain 0.4 ≈ −8 dB)
  const terms=p.dips.map(([a,b])=>`(1-0.6*clip(min((t-${a})/0.3,(${b}-t)/0.3),0,1))`);
  console.log(terms.length?terms.join("*"):"1")')
mkdir -p assets/bgm
T=$(mktemp -u).wav
ffmpeg -y -v error -i "$SRC" -t "$TOTAL" -ac 2 -ar 48000 "$T"
I=$(ffmpeg -v info -i "$T" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
G=$(awk -v i="$I" -v t="$BED_LUFS" 'BEGIN{printf "%.2f", t - i}')
ffmpeg -y -v error -i "$T" -af "volume=${G}dB,volume='${DIPS}':eval=frame,afade=t=out:st=${FO0}:d=1" -c:a pcm_s16le assets/bgm/bed.wav
rm -f "$T"
echo "bed: ${TOTAL}s, gain ${G} dB → $(ffmpeg -v info -i assets/bgm/bed.wav -af ebur128 -f null - 2>&1 | grep -E '^\s+I:' | tail -1 | awk '{print $2}') LUFS; dips: ${DIPS}"
