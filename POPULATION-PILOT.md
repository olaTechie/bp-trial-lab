# Population lab reader session

Use one small group to find where the lab needs clearer wording, controls or explanations. Invite patients, health workers, decision makers or a mixed group. There are two tasks, six short questions and a clarity rating. This guide contains no reader results.

Use [the prompt sheet](Reader-sheet.pdf) if the group shares a screen. The [facilitator PDF](Field-guide.pdf) and [editable guide](Field-guide.docx) include a blank tally on page 2 and answer key on page 3. Keep those pages private.

## Set up

1. Keep **Fieldwork.html** on the facilitator’s screen. Open **Hearing.html?session=group** for readers. Readers can open **Population lab** and return to the questions. The group route ends without an automatic debrief. Keep the facilitator keys closed while readers answer.
2. Begin with a fresh reference view of the lab for each reader. Give everyone the same time to explore the controls and read the built-in explanations. Provide accessible text, reading assistance or translation as needed. Offer breaks and allow people to stop. Keep anything a reader says about their own health out of the tally.
3. Explain the exercise in plain language. “We are testing how clearly the lab explains its results. The people and costs in it are fictional. You can say you are unsure, skip a question or stop. We only count answers for the group. Once included, your contribution cannot be separated from the totals.”
4. Count everyone who agrees to take part once. The form accepts groups of at least three, consistent with earlier companion exercises. This is a small-group precaution. It does not guarantee anonymity or establish how many readers are needed for research. Keep small counts private.

## Run the session

Read each card as written. Give readers the opportunity to work independently before hearing someone else’s answer. When possible, listen to responses individually away from the other readers. Collect a tally for each question directly. Do not keep individual sheets, quotations, recordings, names, roles or sequences of answers. Save the discussion until all responses have been counted.

- **Tasks 1 and 2** ask readers to locate the Priority support comparison with Combined support, then load Equal continuation and return to the reference result. For each task, record independent completion, completion with help, an unsuccessful attempt or a skip. Reading the prompt aloud or using accessibility features is fine. A clue about which control to use counts as help. If a reader cannot finish, record the attempt before restoring the reference view for the next question.
- **Questions 3 to 8** cover participation over time, allocation, costs, assumptions, trial follow-up and the evidence needed to test AI. Ask for an explanation in the reader’s own words. Consult the relevant key in private after hearing a response. Close it before continuing. Accept the main idea without exact numbers or technical language. Record a partial or different explanation under **Other or partial**. Use **Unsure** for an explicit expression of uncertainty without an explanation. It counts as an answer. Use **Skipped** for a declined or unasked question, including remaining questions after someone stops. Do not infer a skip from an empty input.
- **Question 9** asks readers to rate clarity. Read all five choices and record the reader’s own rating. Someone may find the lab unclear even after correctly explaining a result. Someone else may be unsure how to rate it.

Offer the separate self-study debrief in **Hearing.html** only after everyone has responded. The debrief can help explain the two scenarios and why participation alone cannot show whether the chatbot improves blood pressure.

## Check and retain one tally

Enter the group size and all nine sets of counts. Each row must include every contributor exactly once. Enter a zero when no one chose a category. Use whole numbers without signs, decimal points or commas. A blank remains incomplete. Resolve a mismatch from the group tally before saving. Never fill a shortfall with guesses.

Keep one final group JSON file. Do not circulate running totals or multiple revisions that could reveal a person’s answer by subtraction. The saved format `bp-population-review-1` holds only the group size and nine separate frequency tables. It contains no answers linked across questions. To check an existing file, use only a complete saved tally from this exercise. Keep reader counts separate from service data, cost records and the earlier game and equity exercises.

For each item report the response categories among those who answered, plus the number who skipped out of the full group. Include **Unsure** in the answered denominator. Show “All skipped” where nobody answered. Avoid overall scores, rankings, percentages based on very small groups and comparisons between roles. The totals cannot establish which difficulties occurred together.

## Decide what to revise

Review the pattern of counts with the team. There is no pass mark. A misunderstanding with consequences for the planned trial merits review even when few readers raise it. High use of help may identify a navigation problem. Skips leave an open question about whether the item was accessible or acceptable.

| What the tally suggests | What to try before another round |
| --- | --- |
| Readers need a clue or cannot return to the original comparison | Make the selected strategy, comparator and reset control easier to find. Show when a run has finished. |
| Starting and remaining active are confused | Align the eligible, month-one and month-six counts on one timeline. Flag late entry in the separate game. |
| The overall count hides who gains or loses | Put both household groups beside the city total and label the two queue rules. |
| Lower household fees are mistaken for lower delivery costs | Show household payments and public spending together with the full delivery cost. |
| Readers interpret a model assumption as a reliable forecast | Place both continuation scenarios side by side and label the ranges as variation across simulated runs. |
| Readers assume follow-up ends when app use stops, or infer an AI benefit | Distinguish app use from the masked blood pressure visit. Explain the direct randomised comparison with matched support. Recheck both points before release. |
| Readers skip questions, express uncertainty or rate the explanation poorly | Check reading level, language, screen size and task burden. Try shorter wording and allow more time. |

The interpretation categories identify which topic to revisit. They cannot determine the precise cause of confusion. Test the revised material with a fresh group and retain each round separately. Reader feedback can guide presentation. Independent service observations are needed to check the simulation inputs and outcomes.

## Technical reference

From the source directory run `node --test tests/validation-group.mjs`. The checks use artificial group totals and compare the facilitator examples with both archived simulation scenarios. No human reader responses are included.
