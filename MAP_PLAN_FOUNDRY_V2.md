# Map plan v2: Foundry Works (4 players, two floors)

Changes from v1, from the feedback: **fewer and bigger rooms**, **real stairs and first-floor rooms**, **sized for 4 players + zombies + props**, **wide connections only (no tunnels / narrow alleys)**, **windows, gates and barricades are the zombie entry points**, and **a planned (not random) world outside the fence**. Images: `plan_foundry_v2_ground.png`, `plan_foundry_v2_first.png`.

## 1. Measurement sheet (4 players)
| Thing | Size | Why |
|---|---|---|
| Player / zombie | 0.8 m wide, 1.8 m tall / 0.9 m wide | 4 players abreast = 3.2 m + spacing |
| Zone-to-zone links (gates) | **8 m wide** | 4 players + a stream of zombies |
| Room doors, windows | 4 m wide | one barricade, two zombies abreast |
| Corridors / catwalks | ≥ 5 m (main routes 8 m) | players must be able to pass each other |
| Stairs | **4 m wide, ≈ 8 m long** for a 3.6 m rise | slope ≈ 25° |
| Floor-to-floor | 3.6 m (ceiling 3.0 m) | headroom for 1.8 m player + weapons |
| Combat room area | ≥ 40 m² per player → **≥ 160 m² minimum** | all zones below are ≥ 720 m²; first-floor rooms ≥ 140 m² |
| Machine plaza (perk, upgrade, box, power) | 4 × 4 m clear, never at a dead end | 4 players can use it together |
| Wall-buy | 3 m clear in front, 5 m clear along the wall | same |
| Gap between cover pieces | ≥ 2 m (two zombies abreast); a few 1.2 m gaps on purpose as funnels | no jams |
| Cover share of floor | 15–25 % in combat rooms | |
| Max open sightline | 30 m in yards, 20 m inside | |
| Window | 4 m wide, 5 boards, **6 × 6 m clear inside**, **8 × 8 m spawn pocket outside** | zombies need space to arrive and queue |
| Loops | ≥ 6 m wide, ≥ 60 m long, every zone has ≥ 2 ways out | |

Wave scaling for 4 players (proposal): zombies per round ×1.0 / 1.5 / 1.9 / 2.2 for 1–4 players; max alive 24 / 32 / 40 / 48; more windows open at once in each zone.

## 2. Zones (6) and floors
| Zone | Ground floor | First floor |
|---|---|---|
| **Z0 Gate Yard** (start, open air) | 50 × 24 m yard (≈ 1200 m²) | – |
| **Z1 Furnace Yard** (hub, open air) | round yard r = 21 m (≈ 1350 m²) around the sealed core | – |
| **Z2 Boiler House** | generator hall, power switch (≈ 1500 m²) | **Control room** 26 × 14 m (**teleporter B**) + **pipe gallery** 36 × 8 m overlooking the hall; 2 stairs (S1, S2) |
| **Z3 Foundry Hall** (L-shaped) | casting floor + storage bays, **teleporter A** (≈ 1000 m²) | **3 offices** 13 × 10 m + gallery above the hall; 2 stairs (F1, F2) |
| **Z4 Loading Docks** (open air) | wedge-shaped yard with a 1.2 m raised dock (≈ 1100 m²) | – |
| **Z5 Pump Station** | pump hall (≈ 720 m²) | **Control deck** 40 × 10 m (**teleporter C**); stairs P1 |

Galleries have railings: you can shoot down into the hall, zombies can climb the stairs, and fights run across both levels.

## 3. Zombie entry points (windows, gates, barricades)
Same style as the classic spawn flow: zombies appear **outside**, walk to an entry, tear the barricade board by board, then come in. You repair boards for points.
| Type | Size | Barricade | Count (sketch) |
|---|---|---|---|
| **Window** | 4 m | 5 boards | 19 |
| **Door** (side/service) | 4 m | 6 planks | – |
| **Gate** (vehicle gate / big door) | 8 m | 8 heavy boards, slower to tear | 4 |
Per zone: Z0 3 (1 gate + 2 fence breaches), Z2 7, Z3 6, Z4 2 → **4** (add two barricaded dock doors in the build), Z5 5. About **25 entries** in total. Every entry has an outside **spawn pocket** (8 × 8 m, hidden from players by a fence/props) and an inside clear zone (6 × 6 m).

## 4. Gates (buyable) – 7 on the ground floor + 2 upstairs
| Gate | Where | Cost | Opens |
|---|---|---|---|
| G1 | Gate Yard → Furnace Yard | 500 | hub |
| G2 | Furnace Yard → Boiler House | 750 | Z2, **power** |
| U1 | Boiler House stairs → control room | 1000 | **teleporter B** |
| G3 | Furnace Yard → Loading Docks | 1000 | Z4 |
| G4 | Furnace Yard → Foundry | 1250 | Z3, **teleporter A** |
| U2 | Foundry stairs → offices | 1250 | offices + gallery |
| G5 | Loading Docks → Pump Station | 1250 | Z5, **teleporter C** |
| G6 | Gate Yard → Pump Station (service road) | 1500 | second way in |
| G7 | Gate Yard → Foundry (west road) | 1500 | second way in |
Free passage: Boiler House ⇄ Docks by the east loading road. Prices and "open by round" timing are estimates, to be play-tested.

## 5. Loops
- Ring round the core (≈ 90 m); north loop yard → boiler house → east road → docks → yard (≈ 170 m); south loop yard → docks → pump → service road → gate yard → west road → foundry → yard (≈ 270 m).
- Vertical loops: up one stair, along a gallery, down the other stair (boiler house, foundry).

## 6. The world outside the fence (planned, not scattered)
- A **ring road** 10 m outside the fence with kerbs and street lamps every ~20 m.
- **Blocks along the road**: a residential block (houses 10 × 8 m, all facing the road, 6 m gaps, small yards) in the north-west; low commercial buildings (2–4 floors) in the north-east; warehouses and containers in the south and east.
- **Nothing within 14 m of the fence**, no overlaps, buildings snapped to lots, consistent facing.
- A second road ~90 m out with **tall towers (28–44 m)** for depth, with more lit windows nearer the player.
- **Landmarks stay visible** above the skyline from the start yard: smokestack, crane, water tank, boiler stack, foundry chimney.
- Trees only on verges and at yard edges; fences and barriers where zombies queue.

## 7. Engine work needed (this is the big part)
1. Real **two-floor** support: floors with a level, ground-height lookup that depends on which floor you're on, ceilings/slabs that block bullets, nav as two layers joined by the stairs.
2. Zombies and players that change floors by the stairs only.
3. Angled and round walls (rotated colliders), polygon floors.
4. Entry types (window / door / gate) with different barricades and outside spawn pockets.
5. Then: grey-box build, measure against sections 1–5, art pass, learnability features (next-gate hint, zone colours, arrows).

## 8. To confirm
- "The qai alop like this": read as "no narrow alleys/tunnels like the casting alley and the tunnels in v1". If you meant something else, tell me.
- Do you want 4 stair pairs as drawn, or more upstairs rooms?
