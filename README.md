# makefun-black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/axitvideos/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/axitvideos/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealDive is a Black Friday / Cyber Monday deal finder with 35 real deals at 5 stores (Amazon, Walmart, Target, Best Buy, Ulta), across TVs, audio, phones, computers, gaming, smart home, wearables, kitchen, beauty, and toys & games. Every deal card shows the product, the store, a link to the product at that store, the sale price, the usual price, the discount (computed from the two prices), the saving, when the price was checked, and the deals page the price was read from. Each card also carries an honest verdict — New low, Strong price, or Routine sale — with one line of evidence, so a shopper can tell a true bargain from an ordinary sale.

All 35 prices were read on Nov 28, 2026 (05:40 CST) from four deals sources that list both the sale and usual price: The Shortcut's Black Friday hub, 9to5Mac / 9to5Toys, Mama Cheaps, and Anna Katherine Page. Store links go to the store's own search for the product. Prices move fast over the weekend; the store page has the final word.

Search by product, store, or category name. Filter by category, store, and minimum discount (25% / 40% / 50% off). Sort by biggest discount, biggest saving, lowest price, or highest price. Quick picks: new lows, deals under $50, deals under $100. A detail page for every deal (hash routes, e.g. `#/deal/airpods-pro-3-amazon`) with the full verdict and the same product at other stores when this finder lists it more than once. Works on desktop and on a phone; no network requests — the deals are data in `app/data.js` and everything the page loads is a file under `app/`.

## Run it

```sh
node serve.ts
# app/ is on http://localhost:8080
```

Or serve `app/` with any static server and open it in a browser. There is no build step. To hand the site in, `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `app/` and `screenshots/` into `out/` and writes `out/dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged from the kit).

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=57bn8c8j&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
