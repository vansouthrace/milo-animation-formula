import { mkdirSync, writeFileSync } from "node:fs";

const formula =
  'MILO FORMULA: LOCKS + SHOT LIST. CHARACTER LOCK, repeated verbatim every scene: "Milo, small orange tabby cat, cream belly and muzzle, big round green eyes, pink nose, red knitted scarf, short striped tail — same design, same proportions, every shot." SHOT LIST (8 x 6s, 24fps): 1. alley, Milo walks in rain (wide, slow push-in); 2. Milo finds brass lantern (close-up); 3. lantern ignites amber (close-up, glow bloom); 4. storm, rain sheets down (wide); 5. kitten appears, Milo shelters it (two-shot); 6. lantern glows gold (medium); 7. rain eases (wide); 8. dawn, lantern dims (wide, pull-back). SOUND LOCK: rain -18dB all scenes, lantern hum 220Hz drone, one warm narrator, same take. CHAIN: Midjourney sheet (--sref, seed 42) → Runway Gen-4, 1080p, fixed seed → Topaz upscale → DaVinci (one LUT: teal dusk, amber key) → Audacity (-14 LUFS). CHECK: frame 1 = frame last — same cat, same scarf, same hum.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`Wrote /output/entry.txt (${formula.length} characters)`);
