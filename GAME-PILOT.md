# Harbour City group review

Use **Game-review.html** in the integrated offline folder. The facilitator collects group counts for the six-month game. The separate film and equity pilot has a different form and a different file format.

## Before the session

- Invite readers with a range of patient, clinical and public health perspectives. Offer assistance or read prompts aloud. Participation is voluntary. People can stop or skip questions.
- Explain that the exercise tests whether the simulation is clear. Do not collect names, contact details, health information, individual answer sheets or play histories. Once a count is added to a group, its contributor cannot be identified and removed separately from the total.
- Use one shared tally with separate columns for each response. Keep only the final counts for one group. Enter them at the end. The form requires at least three contributors, consistent with the earlier pilot. This is a precaution for small groups, not a guarantee of anonymity or a sample size recommendation.
- Keep the facilitator page separate from the player’s screen. Both game links open in new tabs. Leave the answer guides closed until readers have responded.

## Worked task

Open **Guided campaign**. Use **Play tour** or advance a month at a time. Kofi’s worked example follows C, C, C, A, C, B. Selecting an alternative takes over the game. Use **Restore first run** to return to the original meeting. At the meeting, hear the patient’s account and compare the original plan with **Protect the support desk** in month four, keeping the other five choices fixed. For readers starting at **Worked meeting**, count the first navigation task as skipped unless they already attempted it. If the facilitator opens the meeting after an unsuccessful attempt, record that attempt as unfinished.

For both navigation tasks, ask whether the reader completed the task independently, needed help, could not finish or skipped it. The built-in guide is available to everyone. An extra hint from the facilitator counts as assistance. For the four interpretation items ask for an explanation first. Use the scoring guides below the prompts. An explicit “unsure” counts as a response. A skip counts separately. Ask about clarity last and use the reader’s own rating.

The original plan meets all five goals while leaving Maya without suitable device or data access. Current activity includes late starters. The change in staffing reaches Maya and raises month-six activity from 5,708 to 5,795. The district gap narrows from 21.40 to 19.28 percentage points. Expected trial follow-up falls from 87% to 81%. Power concerns an assumed 2 mmHg advantage of AI over scripted coaching. The simulation cannot establish that an effect exists.

## Checking and saving

1. Enter the total number who opted in. Each question must include everyone once. Enter an explicit zero where no one selected a category. A blank means the tally remains incomplete.
2. **Check counts** moves to the first problem. Once each row reconciles, the summary shows the first category over the number who answered and gives skips separately. A row with no answers is labelled “All skipped”. No score is calculated across questions.
3. **Download group totals** saves one JSON file containing the format, group size and seven independent tables of counts. Retain one final file per group. Avoid sharing multiple running totals because differences could reveal an individual’s answers. Keep small groups private.
4. **Clear form** asks for confirmation before removing entered counts. **Reopen saved totals** validates a single saved group on a blank form. The page rejects other schemas, unexpected fields, incomplete tables, invalid counts and totals that do not match. It never combines groups or deduces who answered which questions together.

The form uses the current tab only. No data are sent to a server or placed in browser storage by the form. Closing or refreshing the page can discard unsaved entries. A saved download remains on the device.

Use the counts to identify navigation problems, requests for assistance and misunderstandings before revising the game. Keep each round separate. Reader feedback alone cannot establish service access rates, estimate programme costs or demonstrate a clinical effect.

## Technical checks

`node tools/game-pilot.mjs` builds the standalone page in `dist/integrated`. An optional path selects another destination. The page requires JavaScript for checking and exporting the group counts. It expects `index.html` beside it with the guided and meeting routes enabled. Run `node --test tests/game-pilot.mjs` from the source root. The checks use synthetic counts and the existing game engine. They provide no human reader results.

AI assisted with development and technical checks.
