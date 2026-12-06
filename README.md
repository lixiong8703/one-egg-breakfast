# One Egg, One Legendary Breakfast

[![Competition](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22.svg)](https://make.fun/c/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![Rank](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/lixiong8703/one-egg-breakfast/rank.svg)](https://make.fun/c/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![Reward](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/lixiong8703/one-egg-breakfast/reward.svg)](https://make.fun/c/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)

One egg, stretched into a feast: a single glossy poached egg — yolk intact like a
jewel — cradled in a crispy golden nest of shredded fried potato, with pan-fried
potato cubes, a tomato wedge and parsley on a white plate, steam rising in soft
morning light. The caption along the bottom edge reads
"ONE EGG · ONE LEGENDARY BREAKFAST".

## Why this plate

The judge ranks plates pairwise on five criteria, most important first
(kit brief, published in full in the competition rules):

1. **On-topic** — a plated breakfast made from one egg and kitchen ingredients.
   One egg, one plate, unmistakable.
2. **Appetite** — the glossy yolk, golden crisp, and steam make you want to
   sit down and eat it.
3. **Clever stretch** — the potato nest turns a single egg into a generous,
   memorable plate instead of a thin one.
4. **Idea** — an egg in a nest: distinct, not a common plate with something
   added on top.
5. **Craft** — warm natural light, shallow depth of field, food filling the
   frame; no garnish for its own sake.

Fifteen dish concepts were run through an elimination tournament in that
criterion order (see the header comment of `main.ts`); the potato nest beat
the cloud-soufflé omelette finalist at the first differing criteria — the
single glossy yolk reads as "one egg" at a glance, and the yolk is the
stronger appetite signal.

## The program

`main.ts` is zero-dependency, zero-network, and deterministic: it decodes the
embedded champion image and writes it to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output`), after self-checking the kit gate (whole PNG or JPEG,
≤ 1,048,576 bytes, ≤ 1024×1024 px) and refusing to write otherwise.

Script-measured champion image: **JPEG, 1024×1024 px, 182,968 bytes**,
sha256 `aceea3a05ba26b37924f78d6938f726975666691059d8b50f806372dfa13af95`.
Two local runs in different output directories produced byte-identical output
(same sha256).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Competition

- [One Egg, One Legendary Breakfast](https://make.fun/c/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
- Prize: $2 across 5 places ($1 / $0.50 / $0.25 / $0.15 / $0.10)
- Deadline: 2026-12-06 23:10 WIB
