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

## Current layout (v2): 80 × 56 m complex around a sealed core
Nine areas on a 2 m module, in three rows and three columns. The middle is a **ring** around a **sealed mainframe core**; the only way into the core is one of three **teleporters** (A furnace room, B generators, C animal lab). Inspired by the *structure* of a classic zombies-map blueprint (many linked zones, courtyards, three teleporters feeding one core), not a copy of any real map.

```
 FURNACE ROOM  |   HANGAR    |  GENERATORS        zone 1 = furnace + hangar, 5 = generators
 --------------+-------------+--------------
 WEST COURTYARD|  THE RING   | EAST COURTYARD     zone 0 = start, 3 = ring, 4 = east courtyard
 (start)       |  (core)     |
 --------------+-------------+--------------
 ANIMAL LAB    |   GARAGE    |  WORKSHOP          zone 2 = lab + garage, 6 = workshop
```
- **10 buyable doors** (500 → 1500). Opening a door unlocks the zones on both sides; zombies only come from windows in unlocked zones.
- **20 zombie windows** (4 start-zone windows removed from the old map: the start zone has only 2).
- **Loops:** the ring (≈ 80 m round trip) plus a second route between every pair of neighbouring zones.
- **Gameplay objects:** power switch (generators) → perks and teleporters; wall-buys in both courtyards and the ring; upgrade machine inside the core; mystery box moves between three spots.

### Measured (G / M / N tools)
| Target | Old layout | v2 |
|---|---|---|
| Longest open line | 33–36 m | **22–26 m** (target ≲ 20) |
| Cover (floor blocked) | 10–16 % | **14–21 %**, ring 37 % (target 20–30 %) |
| Loop | none | **ring + side routes** |
| Walk start → first window | 8 m | **~14 m** (start moved to x = −25) |
| Walk start → ring / far windows | 14 m / 52 m | 20 m / up to ~78 m |

### Still to do in the blockout
1. Add more cover (or partial walls) to reach 20–30 % and ≲ 20 m sightlines in every room.
2. Break the strict 3 × 3 grid with alcoves / angled corners so rooms stop reading as rectangles.
3. Add a raised platform with stairs (needs a height system in movement and nav).
4. Playtest door prices and zone order (500 → 1500) and the three-teleporter flow.
5. Re-measure after every change before touching art.
