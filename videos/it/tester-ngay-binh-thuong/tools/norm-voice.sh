#!/usr/bin/env bash
# Static-gain each VieNeu clip to -13.5 LUFS (limiter at -1.5 dBTP) so all narrators sit at one level.
#   tools/norm-voice.sh        (run from videos/it/tester-ngay-binh-thuong) → assets/voice-norm/NN.wav
set -euo pipefail
mkdir -p assets/voice-norm
for f in assets/voice/*.wav; do
  I=$(ffmpeg -v info -i "$f" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
  G=$(awk -v i="$I" 'BEGIN{printf "%.2f", -13.5 - i}')
  ffmpeg -y -v error -i "$f" -af "volume=${G}dB,alimiter=limit=0.84:attack=2:release=40:level=disabled" -ar 48000 "assets/voice-norm/$(basename "$f")"
  echo "$(basename "$f") I=$I gain=${G}dB"
done
