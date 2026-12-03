# Bitcoin Prediction Price Tomorrow

[![Competition](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![Rank](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/albertbuilds123-hub/makefun-btc-prediction/rank.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![Reward](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/albertbuilds123-hub/makefun-btc-prediction/reward.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)

An entry for the [Bitcoin Prediction Price Tomorrow](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 1 paid place.

`main.ts` (Node 22, standard library only) writes one short forecast to
`/output/entry.txt`: a definite call for the Dec 6 close, in 224
characters:

> Bitcoin closes at $100,000 on Dec 6. Spot ETF inflows are steady and sellers are exhausting near recent highs, so the year-end tape favours one more push to six figures; if it rejects, the same bids put a floor near $92,000.

One number, two concrete drivers, and the risk handled honestly instead
of hidden. Before writing, the program checks the text against the gate
(UTF-8 text, 1 to 280 characters, not only whitespace, and it names a
dollar price).

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
