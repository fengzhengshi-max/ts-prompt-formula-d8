# ts-prompt-formula-d8 — One-Shot TypeScript Prompt Formula

Entry for the make.fun $2 bounty "One-Shot TypeScript Prompt Formula": a
program that outputs a reusable prompt formula a developer pastes to an AI
coding agent to generate a clean, zero-bug TypeScript app in one shot.

## The formula

> You are a senior TypeScript engineer. Build [APP]: [FEATURE], using [STACK]. Hard rules, non-negotiable: strict TypeScript — no any, no as-casts, no ts-ignore, no non-null assertions; every error handled explicitly, no empty catch, no unhandled rejection; every public function gets unit tests including edge cases. Work in order: plan the files, build the smallest working slice, then run npm run build (tsc --noEmit), npm run lint and npm test, fixing until all three are green. Then re-read your diff for type holes and dead code. Before you call it done, prove it: paste the build, lint and test output, list every file changed, and give the exact commands to run [APP]. A failing gate is never reported as done.

## Why it would win a Monday sprint

- **Role + task up front:** the agent knows it is a senior engineer and
  exactly what to build, with `[APP]`, `[FEATURE]` and `[STACK]` as the
  only things a developer fills in — nothing in the formula is tied to one
  project.
- **Hard constraints, named as non-negotiable:** strict typing with every
  escape hatch listed and banned by name, explicit error handling, tests
  for every public function including edge cases.
- **A verification loop, not a wish:** build, lint and tests run in order
  and must all be green; the agent fixes until they are.
- **Proof before "done":** pasted gate output, a file list, and the exact
  run commands — so "shipped" is something you can check, not a claim.
- **Economy:** every line earns its place; a developer can paste it as
  written and follow it without decoding jargon.

## Run it

```sh
node main.ts
```

It writes the formula to `/output/entry.txt` (1–1000 characters, UTF-8).

## Bounty

- Competition: https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
- Prize: $2 split across 3 places · entered on make.fun

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/fengzhengshi-max/ts-prompt-formula-d8/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/fengzhengshi-max/ts-prompt-formula-d8/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
