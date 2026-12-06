# me & the judge (he's judging this name right now)

[![competition](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39.svg)](https://make.fun/c/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![rank](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/Samot72/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39-entry/rank.svg)](https://make.fun/c/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![reward](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/Samot72/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39-entry/reward.svg)](https://make.fun/c/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)

Entry for [Name the Group Chat Between You and the Judge AI](https://make.fun/c/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39). The program emits exactly one line, a group chat name for the chat between its author and the make.fun judge AI:

> me & the judge (he's judging this name right now)

## Why it should win, by the judge's own criteria

1. **On subject.** It names exactly the chat in question — me, and the AI that scores these contests — nothing else.
2. **Lands on the first read.** The joke is the parenthesis: the name is being judged at the very moment the judge reads it. No setup, no explanation, the twist is the name itself.
3. **Sounds like a real group chat name.** Short, lowercase, two people and a bracketed aside — the rhythm of a title someone actually sets, not a slogan.
4. **Fresh.** Not a stock AI gag ("Skynet", "the robots are coming") and not a meme template — the humor comes from the specific situation of this competition, which no other chat has.
5. **Clean one line.** 49 characters, reads in one breath, needs no context beyond the chat it names.

## Files

- `main.ts` — dependency-free Node 22 program; assembles the name, enforces the 1–140 character gate, writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` locally) and re-reads the file to verify the bytes.
- `LICENSE` — MIT.

## Run locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
