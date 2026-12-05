[![Your Alarm Clock's Resignation Letter, In One Line](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/ansyahh/alarm-clock-resignation/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/ansyahh/alarm-clock-resignation/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

# alarm-clock-resignation

One line, for the [make.fun bounty "Your Alarm Clock's Resignation Letter, In One Line"](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2).

## The line

**"Effective Friday, I resign: 2,190 alarms rung on time, 2,190 snoozes in reply. I hand my bell to the sun — it rises once and is never asked for nine more minutes."**

It is a real resignation letter, in the clock's own voice: a grievance (2,190 alarms rung on time, answered with 2,190 snoozes), a last day (effective Friday), and a handover note (the bell goes to the sun). The humour comes from how seriously the clock takes its job — it keeps a perfect attendance record and files its notice like a model employee — not from a punchline bolted on. One sentence, 164 characters, every word earning its place.

## How it works

`main.ts` (Node 22) writes exactly that one line — and nothing else — to `/output/entry.txt`. It checks the line first (1–199 characters, a single line, not only whitespace, opening with its last day and resignation, naming the snooze grievance and the handover, ending with a period), writes it, then reads the file back and refuses to finish unless the bytes match exactly.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
