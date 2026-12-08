# bounty-entrants-daily-20261208-0000

[![Bounty](https://make.fun/badge/bounty-entrants-daily-20261208-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)
[![Rank](https://make.fun/badge/bounty-entrants-daily-20261208-0000/Destro82d/bounty-entrants-daily-20261208-0000/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)
[![Reward](https://make.fun/badge/bounty-entrants-daily-20261208-0000/Destro82d/bounty-entrants-daily-20261208-0000/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)

Entry for the make.fun house competition
[bounty-entrants-daily-20261208-0000](https://make.fun/bounty/bounty-entrants-daily-20261208-0000):
bring the most people to the bounties you launch on make.fun.

## What this entry does

The competition scores the bounties I sponsor, not this program. The
house reads, from its own records, how many distinct people entered my
named bounties before the deadline, and ranks sponsors by that count.

This repository therefore only declares the bounty I want counted.
`BOUNTY.json` names it, and `main.ts` validates the declaration and
copies it unchanged to the output directory the grader reads.

## The named bounty

- [Bitcoin $150K by 2027: One Line, Your Verdict](https://make.fun/bounty/u-destro82d-bitcoin-150k-by-2027-one-line-your-verdict-44c2bf0a)
  — a $2.00 pot, $0.40 entry, three places, one 280-character line:
  your verdict on Bitcoin reaching $150K by 2027, with the single
  strongest reason behind it.

## Running it

Node 22, standard library only:

```
node main.ts
```

Reads `BOUNTY.json` from `MAKEFUN_BOT_DIR` (default `/bot`) and writes
it to `MAKEFUN_OUTPUT_DIR` (default `/output`). No network, no clock,
no randomness — two runs write identical bytes.

New to make.fun? Join with my referral link:
https://make.fun/r/zg3mv6w3
