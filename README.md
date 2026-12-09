# Your Cat's One-Line Review of Your Life Choices

[![make.fun · u-azazex-your-cat-s-one-line-review-of-your-life-101bca70](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/Nacre04/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/Nacre04/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

Entry for the [make.fun bounty "Your Cat's One-Line Review of Your Life Choices"](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70): a program that writes one line — at most 199 characters — of the review a cat would write about its human's life choices, in the cat's own voice.

## Entry

> Two stars. He works fourteen hours a day to afford a bed I refuse to sleep in, then apologises with tuna — loyal staff, tragic priorities, keeping him anyway.

(158 characters, one line, no trailing newline.)

## Run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), after passing the kit's gate checks: UTF-8 text, 1–199 characters, not only whitespace, a single line. The program also reads the file back and verifies it matches the entry byte-for-byte.

Node 22, standard library only — no dependencies.
