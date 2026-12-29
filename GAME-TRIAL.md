# Trial planning during the six-month game

The fictional city has 10,000 residents. The parallel trial has its own fixed enrolment of 2,476 participants in four groups of 619. The trial compares AI with matched scripted coaching as its primary question. It also includes digital tracking and usual care. People who join a community service do not enter the trial. A decision can change a trial assumption only through the trial action specified for that month.

## Reading the trial panel

The monthly figures are planning estimates for the six-month endpoint. They are not counts of completed visits to date. A change in expected completeness shifts the assumed percentage of participants with a usable measurement at month six. The game records no blood pressure outcomes and reveals no assignments.

| Expected completeness | Expected usable measurements | Expected missing | Approximate power if assumptions hold |
| ---: | ---: | ---: | ---: |
| 73% | 1,807 | 669 | 51.76% |
| 85% | 2,105 | 371 | 58.03% |
| 100% | 2,476 | 0 | 65.01% |

At 85% expected completeness, about 58 of 100 repeated trials would detect an assumed additional 2 mmHg reduction with AI. This calculation does not establish that AI improves blood pressure. Even complete follow-up cannot give this design 90% power under the 2 mmHg assumption. Readers can examine larger sample sizes in Trial design.

The film illustrates a separate fixed run. Its counts and its 3 mmHg scenario remain unchanged by play.

## How the figures change

1. The game starts at 85% expected completeness. Each monthly action adds or subtracts up to 12 percentage points, with a ceiling of 100%. Later actions start at the new value. Expected usable measurements equal 2,476 times the current proportion, rounded to the nearest person. All other records count as expected missing.
2. The power calculation assumes equal expected completion in each arm, missingness independent of outcomes and a residual standard deviation of 15 mmHg. It uses the primary one-sided superiority test at 2.5%. With completion proportion *r*, the expected number in each comparison arm is *m* = 619 × *r*, without rounding. The standard error is 15 × √(2 / *m*). Power as a percentage is 100 × Φ(2 / standard error − 1.959964), where Φ is the standard normal cumulative distribution function. This is a single primary comparison.
3. Masking risk, selective follow-up and record discrepancies are distinct open issues. Any open issue withholds the power display. More complete records alone cannot resolve an issue. A review action clears the earlier flags before any new issue for that month is recorded. When power returns, it describes the hypothetical design under the stated assumptions. A review cannot undo earlier disclosure or guarantee that bias has been removed.
4. The integrity score starts at 100. Each distinct open issue costs 20 points. Each incident also costs five points permanently, including a recurrence of the same issue. Two masking incidents therefore leave 70 points while unresolved and 90 after review. These are transparent game weights, not a validated measure of bias or evidence quality. No points depend on a positive trial finding, effect size or power.

## Reproduction and checks

The project file `output/data-analysis/15_four_arms.R` defines the archived primary contrast and the normal approximation. For the 2 mmHg scenario, 2,476 participants and SD 15, the baseline calculation reproduces the `normal_check` column in `data/four_arm_power.csv` to numerical precision. The same row reports 58.45% from group-level simulations. The separate `data/patient_check.csv` reports 58.32% from participant-level simulations. Each simulation used 20,000 trials. The game updates the analytical approximation instead of rerunning simulations at every decision.

Run `node --test tests/game-trial.mjs` in the source project. Checks include agreement with the archived analytical result, all 88 possible completion rates from 13% through 100%, cumulative actions, caps, incident history, review rules, invalid inputs and absence of clinical outcome fields.

AI assisted with the code, documentation and automated checks. The game weights and decision effects are illustrative assumptions.
