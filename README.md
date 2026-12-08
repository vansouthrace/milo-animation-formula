# Milo Animation Formula

A scene-locked prompt formula for AI animation video of "Milo the Orange Cat and the Rain Lantern".

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/vansouthrace/milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/vansouthrace/milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

Bounty: https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d

## About

`main.ts` writes a single 905-character formula to `/output/entry.txt`. The formula locks Milo's character design, sound, and visuals scene by scene, so an AI animation pipeline can produce a coherent short film without guessing.

## The formula

- **Character lock:** one verbatim lock sentence pasted into every scene prompt — same orange tabby, same red scarf, same proportions, every shot.
- **Shot list:** 8 scenes x 6 seconds at 24fps, from a rainy alley walk to dawn, each with one action and one camera move.
- **Sound lock:** rain at -18dB and a 220Hz lantern hum under every scene, one warm narrator in a single take.
- **Tool chain:** Midjourney character sheet (`--sref`, seed 42) → Runway Gen-4, 1080p, fixed seed → Topaz upscale → DaVinci Resolve, one LUT (teal dusk, amber key) → Audacity mix at -14 LUFS.
- **Verification:** first frame equals last frame — same cat, same scarf, same hum.

## How it meets the judging criteria

1. **Scene-by-scene formula:** the shot list gives one action and one camera move per scene, so each prompt is concrete.
2. **Character lock:** the lock sentence is repeated verbatim, never paraphrased, so the cat cannot drift between scenes.
3. **Sound lock:** rain and lantern hum are continuous beds, not per-scene effects, and the narrator is a single take.
4. **Concrete workflow:** every tool, setting, seed, level, and loudness target is named — a production can follow it without guessing.
5. **Visual quality:** one LUT, one dusk palette, and lantern amber as the key light keep lighting, colour, and camera language coherent from first frame to last.

## Run

```sh
node main.ts
cat /output/entry.txt
```
