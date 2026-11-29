#!/bin/bash
# voice-raw/NN.wav (VieNeu output) -> assets/voice/NN.wav: gain to -15 LUFS, then a -1.5 dB peak limiter
# (single loud plosives would otherwise block a linear loudnorm). Same rate and length.
# usage: bash tools/normalize-voice.sh [NN ...]   (from the HyperFrames project root)
set -e
files=("$@"); [ ${#files[@]} -eq 0 ] && files=($(cd voice-raw && ls *.wav | sed 's/.wav//'))
for n in "${files[@]}"; do
  in=voice-raw/$n.wav; out=assets/voice/$n.wav
  rate=$(ffprobe -v error -select_streams a:0 -show_entries stream=sample_rate -of csv=p=0 "$in")
  I=$(ffmpeg -v info -i "$in" -af ebur128 -f null - 2>&1 | grep -E '^\s+I:' | tail -1 | awk '{print $2}')
  gain=$(awk "BEGIN{print -15 - ($I)}")
  ffmpeg -v error -y -i "$in" -af "volume=${gain}dB,alimiter=limit=0.84:attack=2:release=40:level=disabled" -ar $rate -c:a pcm_s16le "$out"
  echo "$n: in $I gain $gain -> $(ffmpeg -v info -i "$out" -af ebur128=peak=true -f null - 2>&1 | grep -E '^\s+(I:|Peak:)' | tr -s ' ' | tr '\n' ' ')"
done
