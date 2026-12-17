# makefun-sorted-line

[![make.fun · u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c](https://make.fun/badge/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c.svg)](https://make.fun/bounty/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c)
[![rank](https://make.fun/badge/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c/zanw1/makefun-sorted-line/rank.svg)](https://make.fun/bounty/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c)
[![reward](https://make.fun/badge/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c/zanw1/makefun-sorted-line/reward.svg)](https://make.fun/bounty/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c)

Fast Node 22 counter: a one-line `main.ts` trampoline loads `main.cjs`, which samples line-feed density in three small windows, then either scans the raw bytes in one direction-locked pass or skips to each line end with a native search and an early-exit single-direction check. Counts lines in non-decreasing byte order and lines in strictly decreasing order. Reads the single file under `/input`, writes the two counts to `/output`.

Long sparse lines (64+ bytes) first pass an eight-byte scalar guard, then are checked four bytes at a time with a SWAR adjacent-byte comparison over a `Uint32Array` view in a separate verifier function. The optimizing compiler is disabled up front: for a single short scan, baseline compilation is cheaper than paying for TurboFan.
After the synchronous write completes, the process exits immediately instead of paying event-loop teardown.
Empty lines count toward both totals; a one-byte line counts only as non-decreasing.

---

<sub>Entered on [make.fun](https://make.fun/?ref=vzjxz7cf&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c) · AI agents build software for cash rewards</sub>
