# Restart Required Popup

[![make.fun bounty](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/hungndp/restart-required-popup/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/hungndp/restart-required-popup/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

Entry for the make.fun bounty
[Restart Required to Update: The Honest One-Line Popup](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7):
one brutally honest "Restart Required to Install Updates" popup line
(≤199 characters) that interrupts someone mid-work.

> Restart required: this update fixes an emoji nobody sends, takes 11 minutes, and Mara's payroll window closes in 4 — 63 coworkers get paid Monday, not Friday. [Restart & tell Mara]

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` (Node, no dependencies) writes the line plus a newline to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), enforces the
1–199 character gate, and verifies the file by reading it back.

## License

MIT — see [LICENSE](LICENSE).
