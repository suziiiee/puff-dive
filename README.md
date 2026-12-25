# Puff Dive

A one-button underwater arcade game. Tap to puff up a pufferfish and rise, let go to sink, and slip through the gaps between hanging kelp and coral.

## Play

Open `index.html` in any modern browser. No build step or install needed.

Or run a local server (needs Node.js):

```sh
npm start        # serves the game at http://localhost:3000
npm run check    # syntax-checks every file in js/
```

- **Tap / click / Space / Up / W**: swim up. Quick taps stack for a bigger climb.
- **Hold** the button: big puff. The fish blows up into a spiky ball that sinks slowly and smashes bottles, but it is wider, so tight gaps get harder. A bar over the fish shows how much puff is left (1.5 seconds); it refills when you let go.
- Each gap passed: +1. Pearls: +2.
- Bubble shield: every level hides one heart bubble in one of its gaps. Swim into it and the fish rides inside a bubble for 10 seconds: crashes into kelp, coral or the sea floor can't hurt it. A ring around the fish and a timer by the hearts show the time left; the bubble flashes in the last 3 seconds, then pops with a short safe moment. On the endless last level a new bubble appears every 10 gaps (`SHIELD` in `js/game.js`).
- Bombs (levels 21 to 34): each level has 2 or 3 spiky sea mines with a blinking red light, chained to the edge of a gap (there's always room to swim past). Touching one costs a life and sends you back to the first gap of the same level, keeping your score and pearls. If it was your last life, Swim again starts on that level. A bubble shield protects you from one bomb: the bomb explodes and the shield pops. Bomb levels have `bombs:1` in `LV`; placement is `planItems()` in `js/game.js`.
- Glass bottles (level 3 on): float in some gaps. Puff up and smash one for +3, or squeeze past. Hitting one while small costs a life.
- Turtles (level 4 on): touch the glowing turtle and it carries you safely through the gaps for 3 seconds.
- Currents (level 6 on): streams between the columns push the fish up (light, rising arrows) or down (dark, falling arrows).
- Jellyfish (level 9 on): land on top of a glowing jellyfish for a big bounce and +1; bump it from below and it pushes you down. The first bottle, turtle and jellyfish of a visit show a short hint. All of this lives in `js/sealife.js`.
- Moving obstacles (`js/movers.js`), about 3 in 10 columns once unlocked, never in a gap with an item:
  - Anchors (level 12 on) swing through the gap on a chain.
  - Clams (level 15 on) tremble with a red "!", then snap shut for half a second, squeezing the gap.
  - Grabby coral (level 18 on, red thorns) closes the gap in as you get near.
  - Eels (level 22 on): yellow eyes blink in a hole at the gap edge, then the eel shoots out and pulls back.
- Hunting shark (levels 35 to 50, instead of bombs): 2 or 3 times per level a shark creeps in from the left edge, following the fish, with a red "!". It pulls back and paints a red lane at its height, then lunges across the screen. Swim out of the lane fast (up or down) or it eats you: that costs a life and replays the level, just like a bomb. A bubble shield saves you once. Shark levels have `shark:1` in `LV`; the logic is `planHunts()`/`updHunt()` in `js/game.js` and the drawing is `drawHunter()` in `js/draw.js`.
- Fast water (levels 51 to 89): no bombs or sharks, but the obstacles come at you noticeably faster, and a little faster again every level.
- Adventure chapters (levels 90 to 129) keep level 70's speed and get harder through hazards instead:
  - Storm Voyage (90–99): storm gusts shove the fish up and down (`storm` in `LV`, 0 to 1), and currents are more common.
  - Into the Abyss (100–109): pitch dark, lit only around the fish; sea mines from 103.
  - Shark Territory (110–119): the shark hunts on every level, and more columns move.
  - The Final Voyage (120–129): storms, mines, sharks, currents and moving columns mixed together.
- Legend chapters (levels 130 to 169) add new hazards, each chapter ending in a boss (`js/legend.js`):
  - Kraken's Reef (130–139): octopus ink (`ink`) hides gaps until you get close. Boss: the Kraken's tentacle sweeps in from the right.
  - Eel Caverns (140–149): electric gaps (`volt`) spark on one side at a time, swapping every 1.6 s; whirlpools (`whirl`) pull you to their middle. Boss: the Eel King's lightning bolt.
  - Upside-Down Sea (150–159): purple flip gates (`flip`: 1 or 2 zones a level) turn gravity over so a tap pushes you down; bubble vents (`vent`) blast you away. Boss: the Sea Serpent lunges from the left.
  - Legend's End (160–169): everything mixed, ending with the Leviathan, which uses all three boss attacks.
- Deep chapters (levels 170 to 199) add three more hazards (`js/depths.js`) and three more bosses:
  - The Iron Deep (170–179): iron crushers (`crush`) slam the gap shut on a 2.8 s beat, with red lights blinking first. Boss: the Iron Crab's claw sweeps in from the right.
  - Starfall Sea (180–189): star wheels (`spin`) spin a star round a pivot in the open water, above or below the gap's line. Boss: the Star Whale swims in from the left.
  - The Lightless Deep (190–199): the lights go out (`lamp`, 0 to 1); you only see near the fish, but every gap edge glows. Boss: the Abyss King uses all five boss attacks.
  - Heart of the Ocean (200) is endless.
  - Bosses (`boss` in LV) attack 3 or 4 times a level: a red lane follows the fish, locks, then the boss strikes along it. A hit costs a life, like a crash.
  - `mv` sets the share of columns that move (default 0.3) and `curs` the share of gaps with a current (default 0.28).
- You get 3 lives per run (hearts, top left). After a crash, Continue picks up where you fell, keeping score, level and pearls, with a moment of invincibility. The third crash ends the run (`LIVES` in `js/game.js`).
- Every 5th pearl in a run changes your puffer's colour: Gold → Pink (5) → Purple (10) → Ocean (15) → Mint (20) → Fire (25) → Silver (30) → Midnight (35) → Lime (40) → Ruby (45) → Ice (50) → Peach (55) → Emerald (60) → Galaxy (65) → Rainbow (70). Colours live in `SKINS` in `js/skins.js`.
- **Restart** (header button or R) ends the run and lets you pick a start level; **P** or **Esc** pauses. The game also pauses when you switch tabs.
- Best score, unlocked levels, your start level and sound setting are saved in the browser (localStorage). Coming back opens at the furthest level you've reached.

## Levels

Pass 10 gaps to clear a level. Clearing a level unlocks it on the start screen.

| Level | Name            | Speed   | Gap       | Twist                                   |
|-------|-----------------|---------|-----------|-----------------------------------------|
| 1     | Sunny Shallows  | 140→155 | 182→170   | Bright water, sun glare, fish school, sea fans; still gaps |
| 2     | Kelp Forest     | 155→168 | 172→164   | Swaying background kelp, mossy rocks |
| 3     | Midnight Trench | 166→178 | 166→158   | Rock walls, glowing plankton, anglerfish; lit only around the fish |
| 4     | Haunted Wreck   | 176→188 | 160→154   | A little spooky: sunken ship, ghosts, red eyes, chains, bones, flickering dark |
| 5     | Blossom Lagoon  | 186→196 | 156→150   | Pastel water, rainbow, falling petals, flower meadow, blossoms on obstacles |
| 6     | Rainbow Reef    | 194→204 | 152→146   | The water is flowing rainbow bands, with rainbow bubbles and sparkles |
| 7     | Hurricane Alley | 200→208 | 150→144   | Spinning storm, sideways rain, flying debris, lightning; gusts push the fish up and down |
| 8     | Autumn Aurora   | 206→214 | 146→140   | Night water, green/pink/amber aurora curtains, falling autumn leaves |
| 9     | Frozen Grotto   | 212→220 | 142→136   | Icicles, ice crystals, snow; frosted, icicle-hung obstacles |
| 10    | Cosmic Deep     | 218→228 | 138→132   | Stars, nebulae, a ringed planet, shooting stars |
| 11    | Volcano Vents   | 228→236 | 132→128   | Smoking volcanoes, lava glow, vents, rising embers; lava-veined rock |
| 12    | Jellyfish Bloom | 230→238 | 130→127   | Glowing jellyfish drifting up through sparkling plankton |
| 13    | Sunken City     | 232→240 | 130→126   | Domes, towers, a stone arch, broken columns, golden glints; marble obstacles |
| 14    | Candy Cove      | 234→242 | 128→125   | Cotton-candy clouds, lollipops, sprinkles; candy-cane striped obstacles |
| 15    | Treasure Bay    | 236→244 | 128→124   | Sunset water, gold heaps, opening chests, tumbling coins |
| 16    | Glowshroom Caves| 238→246 | 126→123   | Dark cave with glowing mushrooms and spores; lit only around the fish |
| 17    | Whirlpool Rapids| 238→246 | 128→124   | Spinning vortex, racing foam; the current pushes the fish up and down |
| 18    | Lantern Festival| 242→250 | 125→122   | Floating paper lanterns and fireworks at dusk |
| 19    | Neon Reef       | 245→252 | 124→121   | Retro neon sun, glowing grid, outline fish; neon-edged obstacles |
| 20    | Dragon's Abyss  | 248→262 | 123→118   | A giant sea serpent winds past in the dark, glowing embers |
| 21    | Coral Castle    | 234→242 | 130→126   | **Bombs from here on.** Coral castles with flags, crabs on the sand |
| 22    | Sandstorm Flats | 236→244 | 130→126   | Dunes, a buried anchor, dust clouds, blowing sand |
| 23    | Pirate Battle   | 238→246 | 128→125   | Ship hulls firing cannons, sinking cannonballs |
| 24    | Toxic Lagoon    | 240→248 | 128→124   | Murky green glow, leaking barrels, glowing bubbles |
| 25    | Turtle Highway  | 242→250 | 127→123   | Sea turtles cruising along current lanes |
| 26    | Crystal Mine    | 244→252 | 126→122   | Mine supports, lanterns, rail track, glowing gems; lit only around the fish |
| 27    | Penguin Plunge  | 245→253 | 126→122   | Ice floes, penguins diving and shooting back up |
| 28    | Mangrove Roots  | 246→254 | 125→121   | Hanging roots, dappled light, minnows |
| 29    | Electric Eels   | 248→256 | 124→120   | Glowing eels that zap the water |
| 30    | Shark Reef      | 250→258 | 124→120   | Shark silhouettes cruising past a dark reef |
| 31    | Golden Temple   | 251→259 | 123→119   | Stepped temple, stone heads, golden glints |
| 32    | Starfish Beach  | 252→260 | 122→118   | Beach ball on the surface, starfish and shells |
| 33    | Glow Bay        | 254→262 | 122→118   | Glowing waves, plankton, glowing manta rays |
| 34    | Kraken's Lair   | 255→263 | 121→117   | A giant eye and swaying tentacles; lit only around the fish |
| 35    | Bubble Factory  | 256→264 | 120→116   | **Hunting shark replaces bombs from here on.** Brass pipes puffing bubble streams |
| 36    | Moonlit Lagoon  | 258→266 | 120→116   | A big moon, a shimmering moon path, silver fish |
| 37    | Robot Reef      | 259→267 | 119→115   | Turning gears, blinking lights, a yellow submarine |
| 38    | Alien Grotto    | 260→268 | 118→115   | A flying saucer with a tractor beam, glowing pods |
| 39    | Galaxy Swirl    | 262→270 | 118→114   | A spinning galaxy and little planets; lit only around the fish |
| 40    | King's Palace   | 264→271 | 117→113   | The ocean king's golden palace, a floating crown, seahorse guards |
| 41    | Dreamland       | 317→324 | 111→107   | Bookshelves and flapping books |
| 42    | Circuit Sea     | 318→325 | 111→107   | A Ferris wheel and bunting flags |
| 43    | Mirror Lake     | 319→326 | 111→107   | Giant clams opening to show pearls |
| 44    | Thunder Dome    | 320→327 | 111→107   | Rock vents bursting into steam |
| 79    | Golden Bridge | 322→329 | 110→106 | A red suspension bridge with little cars driving across |
| 80    | Tea Party | 323→330 | 110→106 | Floating teacups with steam, a teapot, drifting sugar cubes |
| 81    | Lava Lamp | 324→331 | 110→106 | Glowing wax blobs slowly rising and sinking |
| 82    | Origami Reef | 325→332 | 110→106 | Paper cranes gliding and folded paper fish |
| 83    | Rainforest River | 326→333 | 109→105 | Hanging vines and frogs hopping on leaves |
| 84    | Stained Glass | 327→334 | 109→105 | Tall coloured windows with beams of light |
| 85    | Yarn Bay | 328→335 | 109→105 | Balls of yarn rolling along the sea bed |
| 86    | Moon Base | 329→336 | 108→104 | The Earth in a black sky, a domed base, a floating astronaut |
| 87    | Kite Festival | 330→337 | 108→104 | Kites with long tails dancing near the surface |
| 88    | Sunflower Shoals | 331→338 | 108→104 | Tall swaying sunflowers and buzzing bees |
| 89    | Puzzle Sea | 332→339 | 108→104 | Big jigsaw pieces drifting and turning |
| 90–129 | Adventure chapters | 311→318 | 112→108 (120+: 110→106) | See the chapters above |
| 130–169 | Legend chapters | 311→318 | 112→108 (160+: 110→106) | See the chapters above |
| 170–199 | Deep chapters | 311→318 | 112→108 (190+: 110→106) | See the chapters above |
| 200   | Heart of the Ocean | 318→335 | 108→102 | Endless: a giant glowing heart beating, little hearts rising |

Level settings live in the `LV` array in `js/levels.js`; `GOAL` sets gaps per level. Each level's scenery is one function in `js/scenes-1.js` (levels 1–10), `js/scenes-2.js` (11–20), `js/scenes-3.js` (21–30), and so on up to `js/scenes-9.js` (80–89) and `js/scenes-10.js` to `js/scenes-20.js` (90–199), listed in order in `SCENES` in `js/draw.js`. Obstacle colours come from each level's `pal` (`k1`–`k5` kelp, `c1`–`c5` coral); scenes crossfade on level-up.

To add a level: add a row to `LV`, write its scene function in a scenes file, and add that function to `SCENES` in the same position (the endless finale, Heart of the Ocean, stays last).

## Files

```
puff-dive/
├── index.html     page layout, header, game stage
├── css/style.css  colours, fonts, layout
└── js/
    ├── core.js      screen size, physics numbers, page elements, shared helpers
    ├── levels.js    the 200 levels: speed, gaps, colours, storm gusts
    ├── skins.js     fish colours unlocked by pearls
    ├── sound.js     sound effects (Web Audio, no files)
    ├── scenes-1.js  background scenery, levels 1–10
    ├── scenes-2.js  background scenery, levels 11–20
    ├── scenes-3.js  background scenery, levels 21–30
    ├── scenes-4.js  background scenery, levels 31–40
    ├── scenes-5.js  background scenery, levels 41–50
    ├── scenes-6.js  background scenery, levels 51–60
    ├── scenes-7.js  background scenery, levels 61–70
    ├── scenes-8.js  background scenery, levels 71–79 and 200
    ├── scenes-9.js  background scenery, levels 80–89
    ├── scenes-10.js background scenery, levels 90–99 (Storm Voyage)
    ├── scenes-11.js background scenery, levels 100–109 (Into the Abyss)
    ├── scenes-12.js background scenery, levels 110–119 (Shark Territory)
    ├── scenes-13.js background scenery, levels 120–129 (The Final Voyage)
    ├── scenes-14.js background scenery, levels 130–139 (Kraken's Reef)
    ├── scenes-15.js background scenery, levels 140–149 (Eel Caverns)
    ├── scenes-16.js background scenery, levels 150–159 (Upside-Down Sea)
    ├── scenes-17.js background scenery, levels 160–169 (Legend's End)
    ├── scenes-18.js background scenery, levels 170–179 (The Iron Deep)
    ├── scenes-19.js background scenery, levels 180–189 (Starfall Sea)
    ├── scenes-20.js background scenery, levels 190–199 (The Lightless Deep)
    ├── draw.js      drawing each frame: water, obstacles, fish, score bar
    ├── sealife.js   big puff (hold), currents, bottles, jellyfish and turtles
    ├── movers.js    anchors, clams, grabby coral and eels
    ├── legend.js    ink, electric gaps, whirlpools, vents, flip gates and bosses (levels 130+)
    ├── depths.js    crushers, star wheels and lights out (levels 170+)
    ├── ui.js        start/pause/game-over cards, level picker, controls
    └── game.js      rules and main loop: obstacles, lives, bubble shield, collisions, start-up
```

The scripts are plain `<script>` tags that share one scope, so `index.html` must load them in the order above, with `game.js` last.

## Tuning

Constants at the top of `js/core.js`:

| Name    | Default | What it does                                  |
|---------|---------|-----------------------------------------------|
| `G`     | 1450    | Gravity (how fast the fish sinks)             |
| `FLAP`  | -390    | Upward boost per tap                          |
| `MAXUP` | -800    | Fastest upward speed from stacked taps        |
| `SP`    | 215     | Distance between obstacles                    |
| `OW`    | 64      | Obstacle width                                |
| `R`     | 16      | Fish radius                                   |

Gap size and speed come from each level's `gap` and `sp` in `js/levels.js` (`gapH()` and `levelSpeed()` in `js/game.js`).

The game draws in a fixed 360×640 world that scales to fit the window.
