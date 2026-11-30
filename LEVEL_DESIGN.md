# Dead Wave – level design notes (greybox first)

Build and test the **layout in plain grey shapes** before spending time on art. If the blockout isn't fun, no art pass will fix it.

## Tools (in `zombies.html`)
| Key | What it does |
|---|---|
| **G** | Grey-box view: plain shapes, 1 m grid, gameplay colours, even lighting, 1.8 m scale figures. Built from the *real collision boxes*, so what you see is what the game collides with. |
| **M** | Top-down map camera (the game keeps running; walk with WASD to test routes). |
| **N** | Nav overlay: off → blocked cells (red) → walking distance from you (green near, red far). |
| `?grey` | Add to the URL to start in grey-box view. |

## Metrics (all in metres – never eyeball sizes)
| Thing | Size |
|---|---|
| Player eye height | 1.66 |
| Zombie / player height | 1.8 |
| Wall height | 2.4 (kit wall = 2.4) |
| Wall thickness (collision) | 0.3 |
| Window / doorway opening | 4.0 wide |
| Zombie radius (nav) | 0.45 – keep gaps ≥ 1.5 so two don't jam |
| Walk / sprint speed | 4.2 / 6.4 m/s |
| Grid | 1 m cells, bold line every 5 m; build everything on a 2 m module so kit pieces tile |

## Blockout colours
Grey = wall · light grey = cover/props · orange = buyable door · red = zombie entry (window) and outside spawn disc · green = wall-buy gun · blue = perk · yellow = power · purple = upgrade · periwinkle = mystery box.

## Rules we design to
1. **Loops, not lines.** The player needs a circuit to kite around (≈ 30–40 m round trip) with at least two exits.
2. **Break long sightlines.** Keep open straight lines ≲ 15–20 m inside rooms so zombies appear close and fights stay tense.
3. **Cover density 20–30 %** of floor area; too little and it's an arena, too much and nothing flows.
4. **Chokepoints on purpose:** doors/windows are the choke, and each should have a way to retreat.
5. **Spawns from different directions;** no window spawns zombies right on top of the player's start.
6. **Progression gates** (doors, power, teleporter) should cost money *and* open a new fight space, not just more corridor.
7. Every gameplay object has its own colour in grey-box; art never changes gameplay shapes.

## Review of the current layout (measured with the tools above)
- Three rooms in a **strict line**: warehouse → courtyard → generator, one 4 m door between each. **No loop.**
- Longest open straight line: **33 m (x)** and **36 m (z)** – very long sightlines.
- Floor blocked by cover: **11 % / 16 % / 10 %** (warehouse / courtyard / generator) – low.
- 11 windows: warehouse 4, courtyard 4, generator 3. Two warehouse windows are only **8 m** (path) from the start – very early pressure.
- Walking distance from start: door 1 = 14 m, door 2 = 34 m, teleporter = 24 m, power switch = 50 m, far windows = 51–52 m.
- Rooms are plain 20 × 36 rectangles with no alcoves, no height.

### Suggested next blockout pass
1. Add a **second route** between courtyard and generator (side corridor) so there is a loop.
2. Add **partial walls / alcoves** to break the 33–36 m lines and reach 20–25 % cover.
3. Make the warehouse **safer at the start** (move or delay the two 8 m windows).
4. Add a **raised platform with stairs** (needs a height system in the game's movement and nav).
5. Re-measure with G / M / N after each change before touching art.
