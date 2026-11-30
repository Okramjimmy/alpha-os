#!/usr/bin/env bash
# Usage: reels/add_voice.sh reel.mp4 my_voice.(m4a|wav|mp3) final.mp4
# Muxes your recording onto the silent reel. Video is stretched/padded only if your VO is longer than the reel.
set -euo pipefail
v="$1"; a="$2"; o="$3"
vd=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$v")
ad=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$a")
echo "video ${vd}s  voice ${ad}s"
# loudness-normalise voice, pad with silence / trim to video length
ffmpeg -y -loglevel error -i "$v" -i "$a" -filter_complex \
  "[1:a]loudnorm=I=-16:TP=-1.5,apad[a]" -map 0:v -map "[a]" -t "$vd" \
  -c:v copy -c:a aac -b:a 192k -movflags +faststart "$o"
echo "wrote $o"
