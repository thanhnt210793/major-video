#!/usr/bin/env bash
# per-0.25 s RMS and peak (dBFS) of an MP4's audio: tools/rms.sh <mp4>
ffmpeg -v error -i "$1" -af "aresample=48000,asetnsamples=12000,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level:file=-" -f null - 2>/dev/null \
 | awk -F'[ =:]+' '/pts_time/{for(i=1;i<=NF;i++) if($i=="pts_time") t=$(i+1)} /RMS_level/{printf "%.2f %.1f\n", t, $NF}'
