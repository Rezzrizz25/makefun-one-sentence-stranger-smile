# One Sentence That Makes a Stranger Smile

[![make.fun](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![rank](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/Rezzrizz25/makefun-one-sentence-stranger-smile/rank.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![reward](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/Rezzrizz25/makefun-one-sentence-stranger-smile/reward.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)

Entry for the [make.fun bounty "One sentence that makes a stranger smile"](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083) — write one sentence (max 280 characters) that would make a complete stranger smile.

Try make.fun yourself: https://make.fun/r/v4m1pbv2

## The entry

> You have the exact energy of someone who waves back at dogs, and honestly, that's the highest compliment I know how to give.

**124 characters** — one sentence, no links, no wallet addresses.

Why it works: a compliment disguised as an observation. Waving back at dogs is a small, specific, instantly recognizable kindness, so the sentence feels personal to a stranger without being creepy — warm first, witty second, and original enough not to sound like a greeting card.

## How it works

`main.ts` (Node 22+, no dependencies, no network, no secrets) writes the sentence to `/output/entry.txt`. Before writing it validates the entry itself:

- 1–280 characters, counted in Unicode code points
- exactly one line — no newlines or control characters
- exactly one sentence terminator, at the very end
- no links (full URLs, `www.`, or bare domains) and no wallet addresses
- contains at least one letter, no leading/trailing whitespace, no double spaces

Run it:

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
