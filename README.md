# LANTERNVALE — relight the valley, one delivery at a time. 6 districts, 18 landmarks, 36 lanterns, 48 deliveries, 24 villagers, 60 post stamps

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/iqbalrebel27/open-world-lanternvale-1224/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/iqbalrebel27/open-world-lanternvale-1224/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

An original open-world courier game — an entry for make.fun's "Make the
best open world game" bounty (best-open-world-game-20261224-0000).

You are **Pell**, a red-scarfed fox courier in one big bright valley
(3600×2400) split into **6 named districts** — Pinewhisper, Dawnmeadow,
Rosecliff, Bellwater, Marigold Market and Emberfield — joined by dirt
roads, a curving river and three bridges. The valley's **36 road
lanterns** have gone dark: walk or ride past one to relight it and push
the dawn meter up. Meanwhile the post must move: **48 deliveries**
(12 senders × 4 parcel kinds — Letter, Parcel, Cake Box, Seed Sack)
chain from villager to villager among **24 named villagers**, past
**18 landmarks** (Clock Tower, Floating Market, Balloon Dock, Grand
Bazaar Dome…), earning coins and **60 collectible post stamps**
(1 per delivery + 1 per 3 lanterns relit). Cross the valley on foot or
on the lantern scooter, follow the red dashed route in the world and on
the minimap, and open the full labelled map any time. Progress saves in
your browser.

Every count in the title is the length of a real array in
`game/index.html` (`DISTRICTS`, `LANDMARKS`, `LANTERNS`, `DELIVERIES`,
`VILLAGERS`, `STAMPS`) — nothing is decorative text.

## Play

```sh
node serve.ts   # then open http://localhost:8080/
```

Keyboard + mouse, desktop browser, fully offline (no network requests —
one static file, everything drawn in code).

- `WASD` / arrows — walk · `Shift` — run
- `E` — ride / park the lantern scooter, interact
- `M` — full valley map · `H` — help · `N` — mute · `R` — reset progress
- Mouse click — plant a route flag (clicking the minimap works too)
- Walk or ride past a dark lantern to relight it

## Screenshots

Staged deterministically with `?shot=cover|market|ride|map&seed=1`
(see `shots.json`); all four are real renders of the game's own code —
dawn on the great bridge with a cake bound for the Clock Tower, a
hand-over at the Floating Market, a scooter run through Pinewhisper,
and the full labelled valley map.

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
