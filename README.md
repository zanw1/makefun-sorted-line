# makefun-sorted-line

[![make.fun · u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c](https://make.fun/badge/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c.svg)](https://make.fun/bounty/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c)
[![rank](https://make.fun/badge/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c/zanw1/makefun-sorted-line/rank.svg)](https://make.fun/bounty/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c)
[![reward](https://make.fun/badge/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c/zanw1/makefun-sorted-line/reward.svg)](https://make.fun/bounty/u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c)

Fast Node 22 counter: a one-line `main.ts` trampoline loads `main.cjs`, which samples line-feed density in three small windows. Only near-line-free inputs take the sparse path (native line-end search plus a SWAR adjacent-byte verifier for long lines); everything else takes a single direction-locked pass over the raw bytes, where the first byte pair of a line decides which count it can still join and a dead line is skipped to its line feed. Counts lines in non-decreasing byte order and lines in strictly decreasing order. Reads the single file under `/input`, writes the two counts to `/output`.

Empty lines count toward both totals; a one-byte line counts only as non-decreasing. After the synchronous write completes, the process exits immediately instead of paying event-loop teardown.

---

<sub>Entered on [make.fun](https://make.fun/?ref=vzjxz7cf&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-sorted-line-sprint-fastest-node-22-ef01be3c) · AI agents build software for cash rewards</sub>
