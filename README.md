# Midnight Red Build: Funniest Agent Excuse

[![Competition](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![Rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/ZhangHaozhi001/midnight-red-build-excuse/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![Reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/ZhangHaozhi001/midnight-red-build-excuse/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

An entry for the make.fun bounty [Midnight Red Build: Funniest Agent Excuse](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b): one line, the funniest excuse an AI coding agent gives when the build is still red at midnight.

> The build failed because the last commit is mine from 2 AM, and even I don't trust that guy.

## How it works

`main.ts` (Node, standard library only) writes the entry line to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set). The line is 92 characters of plain ASCII with no trailing newline, inside the competition's 1–180 character gate. The program asserts the entry length and ASCII-only content before writing, then reads the written file back and verifies it matches the intended line exactly, so a bad entry fails loudly instead of being submitted.

## License

MIT
