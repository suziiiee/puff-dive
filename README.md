# Puff Dive

A one-button underwater arcade game. Tap to puff up a pufferfish and rise, let go to sink, and slip through the gaps between hanging kelp and coral.

## Play

Open `index.html` in any modern browser. No build step or install needed.

Or run a local server (needs Node.js):

```sh
npm start        # serves the game at http://localhost:3000
npm run check    # syntax-checks js/game.js
```

- **Tap / click / Space / Up / W**: puff up. Quick taps stack for a bigger climb.
- Each gap passed: +1. Pearls: +2.
- You get 2 lives per run (hearts, top left). After the first crash, Continue picks up where you fell, keeping score, level and pearls, with a moment of invincibility. The second crash ends the run (`LIVES` in `js/game.js`).
- Pearls change your puffer's colour for the rest of the run: more than 5 turns it pink, more than 10 turns it purple (`SKINS` in `js/game.js`).
- Best score, unlocked levels and sound setting are saved in the browser (localStorage).

## Levels

Pass 10 gaps to clear a level. Clearing a level unlocks it on the start screen.

| Level | Name            | Speed   | Gap       | Twist                                   |
|-------|-----------------|---------|-----------|-----------------------------------------|
| 1     | Sunny Shallows  | 150→178 | 170→152   | Bright water, sun glare, fish school, sea fans; still gaps |
| 2     | Kelp Forest     | 180→205 | 152→140   | Swaying background kelp, mossy rocks; ~45% of gaps bob |
| 3     | Midnight Trench | 200→222 | 144→136   | Rock walls, glowing plankton, anglerfish, dark rock floor, lit only around the fish; ~60% bob |
| 4     | Haunted Wreck   | 215→230 | 138→130   | A little spooky: sunken ship, ghosts, blinking red eyes, chains, bones, flickering dark; dead kelp and bone-white coral; ~70% bob |
| 5     | Blossom Lagoon  | 222→235 | 134→128   | Endless; happy pastel water, rainbow, falling petals, flower meadow, smiling fish, blossoms on every obstacle; ~60% bob |

Each level's scenery is drawn by `drawShallows`, `drawKelpForest`, `drawTrench`, `drawWreck` and `drawBlossom` (the `SCENES` list); obstacle colours come from each level's `pal` (`k1`–`k5` kelp, `c1`–`c5` coral); scenes crossfade on level-up. Level settings live in the `LV` array at the top of `js/game.js`; `GOAL` sets gaps per level.

## Files

```
puff-dive/
├── index.html     page layout, header, game stage
├── css/style.css  colours, fonts, layout
└── js/game.js     game loop, physics, drawing, input, sound
```

## Tuning

Constants at the top of `js/game.js`:

| Name    | Default | What it does                                  |
|---------|---------|-----------------------------------------------|
| `G`     | 1450    | Gravity (how fast the fish sinks)             |
| `FLAP`  | -390    | Upward boost per tap                          |
| `MAXUP` | -800    | Fastest upward speed from stacked taps        |
| `SP`    | 215     | Distance between obstacles                    |
| `OW`    | 64      | Obstacle width                                |
| `R`     | 16      | Fish radius                                   |

Gap size and speed scaling live in `gapH()` and the `speed=` line in `update()`.

The game draws in a fixed 360×640 world that scales to fit the window.
