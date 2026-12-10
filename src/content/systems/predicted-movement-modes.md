---
title: Predicted movement modes
summary: Custom movement modes on a custom Character Movement Component, predicted on the client and confirmed by the server.
tags: [cmc, networking]
video:
  youtubeId: ''        # paste the YouTube video ID here
preview: ''            # optional: /media/systems/predicted-movement.mp4 (short muted loop)
clips:
  - { youtubeId: '', caption: '[Clip caption: mode in action]' }
  - { youtubeId: '', caption: '[Clip caption: high ping, no correction]' }
  - { youtubeId: '', caption: '[Clip caption: designer setup in editor]' }
source: public
# repo: https://github.com/AhmadKarim/...
glance:
  - { label: Engine, value: '[UE VERSION]' }
  - { label: Language, value: C++ }
  - { label: Networking, value: Client-predicted }
  - { label: Works with, value: 'GAS, Lyra' }
related: [cmc-movement-prediction]
featured: true
order: 2
draft: true
---

## What it does

[Short description of the modes shown in the video and what a designer can tune: speeds, timings, transitions, which abilities can trigger them.]

## How it's built

1. Each mode lives in its own physics function on the custom CMC, so adding one never touches the others.
2. Mode requests travel inside the saved move, never as a separate RPC, so the server replays exactly what the client did.
3. GAS abilities request modes through one interface, so designers trigger movement from abilities without code.
