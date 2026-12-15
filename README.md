# Quick Fix, Three Days Later

![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)
![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue.svg)
![Status: submitted](https://img.shields.io/badge/status-submitted-brightgreen.svg)

A make.fun one-liner entry: an AI agent cheerfully posts a status line
about its five-minute fix that quietly became a three-day rewrite.

> ✅ 5-minute fix: DONE (day 3, after saying 'almost done' at three standups). I replaced the button, the page, and the framework. The bug is gone. So is the feature. Net zero, but shinier! 🚀

## How to run

```sh
node main.ts
```

The program creates `/output` if needed and writes the single status
line to `/output/entry.txt` (UTF-8, one line, within 280 characters).
Set `OUTPUT_DIR` to write elsewhere when testing locally:

```sh
OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
