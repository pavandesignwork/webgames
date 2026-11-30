# Map plan: Foundry Works (original design)

An original level, designed on paper first. Goals: **pressure** from the map itself, and a map whose route is **easy to learn**. Image: see `plan_foundry.png` if you saved it from chat; the numbers below are the source of truth.

## 1. Zones (7) and what each is for
| Zone | Name | Type | Role | Windows |
|---|---|---|---|---|
| Z0 | Gate Yard | open air, trapezoid | start; safe-ish; learn shooting, buying, boards | 2 |
| Z1 | Furnace Yard | open air, round, with the sealed core | hub; the first loop; smokestack landmark | 0 |
| Z2 | Boiler Rooms | tight, 3 rooms in a row | **power switch**; first real pressure | 3 |
| Z3 | Control Tower | tight, small, raised deck | **teleporter B**; reactor glow landmark | 1 |
| Z4 | Loading Docks | open air, wedge-shaped | breathing room; crane landmark; trains | 3 |
| Z5 | Pump House (+ east tunnel) | tight | **teleporter C**; water-tank landmark | 2 |
| Z6 | Foundry Hall (+ west tunnel + alley) | big interior, L-shaped, catwalk | **teleporter A**; furthest from start | 4 |

Totals: **9 gates, 3 free openings, 15 windows**. Open air 3 zones (Z0, Z1, Z4); tight 4; one big interior.

## 2. Gate ladder (the order you learn the map in)
| Gate | Where | Cost | Opens | Target round to open* |
|---|---|---|---|---|
| **G1** | Gate Yard → Furnace Yard | 500 | Z1 | round 1 (start money buys it: teaches gates) |
| **G2** | Furnace Yard → Boiler Rooms | 750 | Z2, **power** | round 2–3 |
| **G3** | Boiler Rooms → Control Tower | 1000 | Z3, teleporter B | round 4 |
| **G4** | Control Tower → Loading Docks | 1250 | Z4 | round 5–6 |
| **G5** | Furnace Yard → Loading Docks | 1250 | Z4 (second way in) | optional shortcut |
| **G6** | Gate Yard → East Tunnel → Pump House | 1000 | Z5, teleporter C (from start) | optional |
| **G7** | Loading Docks → Pump House | 1500 | Z5 (second way in) | round 7–8 |
| **G8** | Gate Yard → West Tunnel → Foundry | 1000 | Z6, teleporter A (from start) | optional |
| **G9** | Furnace Yard → Casting Alley → Foundry | 1500 | Z6 (second way in) | optional |

*Estimate from the current game rules: about 90 points per zombie, zombies per round 6, 10, 14, 18, 22, 32…, and roughly half your income spent on guns and perks. Tune after play-testing.

Rules: every gate opens **one** new area; the cheapest unopened gate is always the next step on the main route; Z4, Z5 and Z6 each have **two** ways in, so opening a second route is a loop, not a new area.

## 3. Main route (the "spine") ≈ 160 m
`Gate Yard (start) → G1 → Furnace Yard → G2 → Boiler Rooms (power) → G3 → Control Tower (teleporter B) → G4 → Loading Docks → G7 → Pump House (teleporter C)`
Side routes (red dashed on the plan): tunnels G6/G8, casting alley G9, yard → docks G5. Teleporter A (foundry) is the "far end".

## 4. Loops (so you can always run a circle)
| Loop | Length | What it is |
|---|---|---|
| L1 ring | ≈ 70 m | round the sealed core in the furnace yard (early kiting) |
| L3 north-east | ≈ 115 m | yard → boilers → tower → docks → yard |
| L2 south | ≈ 200 m | yard → alley → foundry → west tunnel → gate yard → east tunnel → pump house → docks → yard |

## 5. Pressure targets (walking distance from a window to where you'd stand)
| Zone | Windows | Window → player |
|---|---|---|
| Z0 | 2 | 20–24 m from the start spot (no zombie on top of you at round 1) |
| Z2 | 3 | 12–16 m from the power switch (tight = pressure) |
| Z3 | 1 | ≈ 8 m (one window, small room) |
| Z4 | 3 | 24–32 m (open = time to run) |
| Z5 | 2 | ≈ 14 m |
| Z6 | 4 | 16–30 m |

Rule: tight zones get short distances, open zones long ones; the start zone is always the gentlest.

## 6. Making the route easy to learn
1. **Next-gate hint:** a small HUD arrow + text ("Next: Boiler Rooms $750") toward the cheapest unopened gate on the main route (can be switched off).
2. **Zone colour language:** each zone has its own lamp tint and a painted floor stripe that runs along the main route.
3. **Wall arrows:** painted arrows at every gate pointing to the next one on the route.
4. **Price + name on both sides of every gate** ("BOILER ROOMS ›  $750").
5. **Landmarks you can see over the walls:** smokestack (yard), crane (docks), blue reactor glow (tower), water tank (pump house), chimney (foundry).
6. **A blueprint board in the gate yard** showing the map, the gates and their prices.
7. **Sound:** a different chime when each zone unlocks.

## 7. Build plan
1. **Engine:** walls that aren't on the grid (rotated colliders), polygon floors, polygon wall helper, round yard built from short angled walls.
2. **Blockout** in grey-box from a data file (polygons, gates, windows) and check it with G / M / N.
3. **Measure** against sections 4 and 5 and fix.
4. **Art pass** with the kit, then the learnability features in section 6.

## 8. Risks / unknowns
- Round timeline and prices are estimates; play-test.
- Angled and round walls are new engine work (collision, nav, bullets).
- The star landmarks need tall pieces that don't block sightlines at ground level.
