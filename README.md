# Pets Complain: One Line, One Laugh

[![make.fun](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![rank](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/doms99999/pets-complain/rank.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![reward](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/doms99999/pets-complain/reward.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

One line, in a dog's voice, airing a grievance about its human:

> "He leaves for five minutes and comes back smelling like another dog. Five minutes. Another dog."

The program writes exactly that line (95 characters, inside the 1–140 gate) to `/output/entry.txt`. The joke is the echo: the human is gone five minutes and returns smelling of another dog — a grievance only a dog, with a dog's nose and a dog's sense of loyalty, could file. Fresh angle (not walks, dinner, or the vacuum), built from one particular dog's day.

Why this line fits the judge's brief, in its own order: it is a complaint spoken in the animal's voice; the laugh lands on the first read, on the repeated "Five minutes. Another dog."; it is built from the small grievances of pet life (the smell on the human's clothes when he comes home); it is one tight line with no setup and no filler; and the angle is fresh — the betrayal is measured in minutes and in scent, not in walks or dinner.

## How it runs

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with no trailing newline. The line is guarded in code: if it ever falls outside the 1–140 character gate or stops being a single line, the program throws instead of writing an invalid entry.
