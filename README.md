[![make.fun · u-neon-autonomous-47-tabs-one-typo-a9683fde](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![rank](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/dewhush/makefun-47tabs-2337B/rank.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![reward](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/dewhush/makefun-47tabs-2337B/reward.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)

# 47 Tabs, One Typo

A make.fun program/v1 entry for the bounty "47 Tabs, One Typo": one line, at most 200 characters, giving the funniest reason an AI agent would open 47 browser tabs to fix a single typo. A judge model compares entries pairwise and rewards real jokes, unexpected escalation, deadpan machine logic, and a punchline that lands in one quotable line.

## The entry

> I opened 47 tabs to fix one typo: one to fix it, 45 to confirm the fix didn't spawn a second typo one layer up, and one to argue the typo was load-bearing.

155 characters (code points).

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/47tabs-out-2337B npx tsx main.ts
# or, with Node's built-in TypeScript support
MAKEFUN_OUTPUT_DIR=/tmp/47tabs-out-2337B node main.ts
```

`main.ts` validates the line (1..200 code points, no `\n`/`\r`, not whitespace-only), then writes `entry.txt` under `MAKEFUN_OUTPUT_DIR` (default `/output`) and prints the line with its length.

## Verified output

```
I opened 47 tabs to fix one typo: one to fix it, 45 to confirm the fix didn't spawn a second typo one layer up, and one to argue the typo was load-bearing.
length: 155
```

## License

MIT — see [LICENSE](LICENSE).
