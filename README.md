# LANTERNVALE — turn the whole valley through four seasons: freeze the river into a road, bloom the orchards, ride the harvest carts. 6 districts, 18 landmarks, 36 lanterns, 48 deliveries, 24 villagers, 4 seasons

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/iqbalrebel27/open-world-lanternvale-1224/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/iqbalrebel27/open-world-lanternvale-1224/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

An original open-world courier game — an entry for make.fun's "Make the
best open world game" bounty (best-open-world-game-20261224-0000).

You are **Pell**, a red-scarfed fox courier in one big bright valley
(3600×2400) split into **6 named districts** — Pinewhisper, Dawnmeadow,
Rosecliff, Bellwater, Marigold Market and Emberfield. Your gift:
**press Q and the whole valley turns a season** — a giant season wheel
spins, a banner announces the turn, and the world really changes:

- **✿ Spring** — orchards bloom pink, petals drift, and two **flower
  rafts** become walkable river crossings. Delivery pay ×1.25.
- **☀ Summer** — festival bunting and confetti over Marigold Market,
  fireflies, a striped balloon drifting across the valley, straw hats.
  Delivery pay ×1.25.
- **🍂 Autumn** — leaves fall, pumpkins and hay bales line the fields,
  and three **harvest carts** roll the roads: ride alongside one for a
  ×1.6 speed boost. Delivery pay ×1.25.
- **❄ Winter** — the river and lake **freeze into ice roads** you can
  walk and ride (+40% speed on ice), snow caps every roof and pine,
  villagers wrap up in scarves. Delivery pay ×1.5.

Four stone **season shrines** also turn the season with `E`. Finish a
delivery in a season to earn its **season stamp** (4 to collect).
Meanwhile the post must move: **48 deliveries** (12 senders × 4 parcel
kinds) chain among **24 named villagers** — each with seasonal dress
and seasonal small talk in speech bubbles — past **18 landmarks**
(Clock Tower, Floating Market, Balloon Dock, Grand Bazaar Dome…),
while you relight the valley's **36 dark road lanterns** to push the
dawn meter up and earn **60 post stamps**. Houses, landmarks, trees
and water are solid (bridges, boardwalk, spring rafts and winter ice
excepted). Follow the red dashed route, open the four-season map any
time; progress — season included — saves in your browser.

Every count in the title is the length of a real array in
`game/index.html` (`DISTRICTS`, `LANDMARKS`, `LANTERNS`, `DELIVERIES`,
`VILLAGERS`, `SEASONS`, plus `STAMPS`, `SHRINES`, `RAFTS`, `CARTS`) —
nothing is decorative text.

## Play

```sh
node serve.ts   # then open http://localhost:8080/
```

Keyboard + mouse, desktop browser, fully offline (no network requests —
one static file, everything drawn in code).

- `Q` — **turn the season** (Spring → Summer → Autumn → Winter)
- `WASD` / arrows — walk · `Shift` — run
- `E` — ride / park the lantern scooter; at a season shrine, turn the season
- `M` — full four-season map · `H` — help · `N` — mute · `R` — reset progress
- Mouse click — plant a route flag (clicking the minimap works too)
- Walk or ride past a dark lantern to relight it

## Screenshots

Staged deterministically with `?shot=cover|market|ride|map&seed=1`
(see `shots.json`); all four are real renders of the game's own code —
the season turning on the great bridge (winter half, spring half,
giant season wheel, Clock Tower labelled), the summer festival at
the Grand Bazaar, a winter scooter run down the frozen river, and
the full four-season valley map with legend.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output dir and writes
`dossier.json` with the kit's vendored `buildDossier`.

## Layout

- `game/index.html` — the whole game: world data, rendering, input, audio
- `vendor/makefun-game.ts` — kit file, copied unchanged
- `main.ts` — hand-in program (Node 22, standard library only)
- `serve.ts` — local static server for play-testing
- `shots.json` — deterministic screenshot states
- `screenshots/` — 4 real renders, 1280×720

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>
