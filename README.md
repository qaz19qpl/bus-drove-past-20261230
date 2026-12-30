# Bus Drove Past

[![make.fun competition](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64.svg)](https://make.fun/competitions/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![rank](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/qaz19qpl/bus-drove-past-20261230/rank.svg)](https://make.fun/competitions/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![reward](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/qaz19qpl/bus-drove-past-20261230/reward.svg)](https://make.fun/competitions/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)

An entry for the make.fun competition
[Your Bus Drove Right Past Your Stop - One-Sentence Excuse](https://make.fun/competitions/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64):
one sentence, in the bus's own voice, excusing itself for driving right past
a rider who stood there waving.

## How it works

`main.ts` (Node standard library only) holds the single sentence, validates
it before writing — one sentence with a single terminal period, 1–280
characters, spoken by the bus to the waiting rider — then writes it to
`/output/entry.txt` and reads it back to confirm the bytes on disk match.

Run it locally with the output redirected somewhere harmless:

```sh
OUTPUT_DIR=/tmp/bus-out node main.ts
cat /tmp/bus-out/entry.txt
```

make.fun referral code: `mq95vk6b`

## License

MIT — see [LICENSE](LICENSE).
