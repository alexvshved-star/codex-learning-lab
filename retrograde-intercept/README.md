# Retrograde Intercept

A single-file browser toy: a space-control radar meme that plays out a cut-away
running-gag (Mercury retrograde "detected" as a target), then unlocks a small
wave-shooter. Trilingual (RU / UK / EN), vanilla HTML/CSS/JS, no dependencies.

## Flow
1. Intro comms type themselves → **Start intercept** unlocks.
2. The running-gag plays to the end (it can't be skipped — **DESTROY** stays locked).
3. At the finale, **DESTROY** unlocks and launches the game:
   ship at the bottom, descending `☿` targets, waves, 3 lives.

## Controls
- Desktop: ← → to move, SPACE to fire.
- Mobile: on-screen ◀ / FIRE / ▶.

## Language
RU / UK / EN switch in the header (resets to the intro in that language).

Single file — `index.html`. All text and graphics are original.

## Visuals
Glowing vector radar (phosphor sweep, bearing ring, star parallax), glass scope
with scanlines and vignette, animated equalizer, ship with engine plume and
shield, plasma shots, explosions with sparks/shockwaves, screen shake, wave
banners and a staged GAME OVER. Gameplay runs on a fixed 60 Hz step so it feels
the same on 60 Hz and 120 Hz screens. Effects are lighter under
`prefers-reduced-motion`.

### Real-time 3D
On devices with WebGL2 the scene is rendered in 3D with Three.js (r160, loaded
from jsDelivr): a modelled fighter and ☿ objects with PBR materials, a sun
light with soft shadows, an environment map, a procedural nebula, depth-layered
stars and a cratered Mercury. Post-processing adds bloom, ACES tone mapping,
chromatic aberration, vignette and light grain. Explosions use fire, smoke,
sparks, rock debris and shock rings. Quality steps down automatically if the
frame rate drops. The radar HUD, texts and rules are unchanged, and the game
falls back to the 2D renderer if WebGL2 or the module is unavailable.
