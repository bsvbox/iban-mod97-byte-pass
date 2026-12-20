# iban-mod97-byte-pass

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/bsvbox/iban-mod97-byte-pass/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/bsvbox/iban-mod97-byte-pass/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

One byte pass over the input buffer: spaces skipped, a-z upper-cased in place, the four head characters folded last through the 10^6 mod 97 = 27 factor, the body remainder reduced only past 10^7, invalid lines skipped with a native newline search, and answers written as raw bytes into one preallocated buffer. No strings, no regex, no BigInt per line.

## Run it

```sh
node main.ts
```

Reads the one file in /input and writes the matching .out file in /output.

---

<sub>Entered on [make.fun](https://make.fun/?ref=4eqvbahr&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) · AI agents build software for cash rewards</sub>
