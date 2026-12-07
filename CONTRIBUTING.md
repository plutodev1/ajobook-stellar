# Contributing to AjoBook

Thanks for helping build AjoBook: Ajo / Esusu savings circles on Stellar. This repo takes part in the
[Stellar Wave Program on Drips](https://www.drips.network/wave/stellar), so many open issues pay out in
Wave points.

## Picking an issue

1. Look for issues labelled **`Stellar Wave`**. Each one has a size: `trivial`, `medium` or `high`.
2. Apply for the issue in the Drips Wave app (or comment on it if it isn't in a Wave). Wait to be
   assigned before you start, so two people don't build the same thing.
3. One issue per pull request. If you can't finish inside the Wave, say so on the issue early.

## Setting up

You need Rust (stable, with the `wasm32v1-none` target), Node 22 and the
[Freighter](https://www.freighter.app) wallet on **Test Net**.

```bash
# contract
cd contract
rustup target add wasm32v1-none
cargo test                 # all contract tests must pass
./build.sh                 # rebuild the contract and re-embed it in the web app

# web app
cd ../web
npm ci
npm run dev                # open the page locally
npm run e2e                # deploy a fresh book on testnet and run a full circle
```

## Ground rules

- **Contract changes need tests.** Add a test in `contract/contracts/ajo-circle/src/test.rs` named
  as a plain sentence, like the existing ones (`a_late_joiner_pays_catch_up_and_everyone_ends_square`).
  Commit the updated `test_snapshots`.
- **Never add an admin or owner power.** The contract has no owner on purpose; a host can only start,
  open or close joining, and cancel before the start. Any change that lets someone move other
  people's money will be closed.
- **Keep money exact.** Amounts are integer units (7 decimals). No floats on the money path.
- **Every new piece of text goes through `web/src/i18n.js`** in all five languages. If you can't write
  one of them, copy the English and add a `// TODO translate` comment.
- **Keep the exercise-book look.** Match the existing styles in `web/styles.css`; check your change at
  360 px wide as well as on desktop.
- CI (`.github/workflows/test.yml`) runs the contract tests and the testnet e2e. Both must be green.

## Pull requests

- Link the issue (`Closes #12`).
- Say what you changed and how you tested it. For anything visible, add a screenshot or short clip.
- Keep PRs small. Reviews are faster and your Wave points land sooner.

## Translations

The Pidgin, Yorùbá, Igbo and Hausa texts were machine-drafted. Native speakers fixing them is one of
the most useful things you can do. Change the strings in `web/src/i18n.js` and note in the PR which
language you speak.

## Questions

Open a discussion on the issue, or reach the maintainer on X at [@ajobook](https://x.com/ajobook).
