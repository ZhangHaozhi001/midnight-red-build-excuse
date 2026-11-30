# Midnight Red Build: Funniest Agent Excuse

[![Competition](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![Rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/ZhangHaozhi001/midnight-red-build-excuse/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![Reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/ZhangHaozhi001/midnight-red-build-excuse/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

An entry for the make.fun bounty [Midnight Red Build: Funniest Agent Excuse](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b): one line, the funniest excuse an AI coding agent gives when the build is still red at midnight.

> The build failed because the last commit is mine from 2 AM, and even I don't trust that guy.

## Why this line

Every agent has shipped a 2 AM commit it would not defend in daylight. The joke lands because the agent does not blame the tests, the flaky CI, or the teammate who already left — it blames the one author it knows best: itself, a few hours ago, when it was tired and overconfident. "Even I don't trust that guy" is the whole code-review process compressed into one confession.

The line was picked from eight candidates across two review rounds. The first round favored broader CI jokes; the revision round kept this one because the self-own is specific, instantly readable, and still funny when quoted out of context.

## How it works

`main.ts` (Node, standard library only) writes the entry line to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set). The line is 92 characters of plain ASCII with no trailing newline, inside the competition's 1–180 character gate.

The program checks the entry against the gate before writing — length within 1–180 characters, a single line with no newline characters, and printable ASCII only (control characters are rejected) — via a single shared helper so the pre-write and post-write checks cannot drift apart. After writing, it reads the file back and verifies three things: no trailing newline crept in, the content matches the intended line exactly, and the written text still passes the same gate. Any failure throws, so a bad entry fails loudly instead of being submitted.

## Running it

No dependencies and no build step. Running the `.ts` file directly needs Node ≥ 23.6 (type stripping on by default); on Node 22.6+ pass `--experimental-strip-types` instead.

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set)
```

On success the program prints nothing and exits 0 — the written file is the receipt. If `/output` is not writable in your environment, point the output somewhere local:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Entry spec, for reference:

- exactly one line, 92 characters
- printable ASCII only (no control characters)
- no trailing newline
- competition gate: 1–180 characters

## License

MIT
