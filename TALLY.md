Open [Aggregate review](Review.html) to check files locally without installing software. Command-line instructions apply to the source project.

# Group feedback for the interactive journey

## Collecting a group tally

Use one shared tally for a group. Readers may explore the app without contributing. Only add a response when the reader chooses to contribute. Keep practice runs out of the tally. A facilitator working on paper can count each item in separate columns, adding one count per item for each contribution. Include a skip count whenever someone leaves an optional question unanswered.

**Use one shared browser profile for each independent batch.** Open the same app address in one tab on the same device and let readers take turns. Use **Start fresh** between readers. This resets the exercise and preserves the group tally. Separate profiles or addresses can produce separate totals. For a new independent group, use a different, unused browser profile.

**Exporting or reloading leaves the totals in local browser storage.** The active browser profile retains counts even while the group is below the export threshold. After checking the final export, remove the dedicated profile or its stored app data when the group no longer needs those local counts. Clearing site data can remove other local app settings too. Exported files remain wherever the facilitator saved them.

Keep **only the totals**. Never add names, emails, comments, dates, answer histories, journal entries or participant codes. The group code identifies a series of cumulative totals. It is shared by everyone in the group.

Aim for one final export per group with at least three contributions. If the same group needs an updated export, retain its original code and add new counts to that tally. Give a new group its own random code. **Aggregation and the minimum group size do not guarantee anonymity.** Avoid circulating successive versions because subtraction can reveal an individual contribution. Small counts or a shared device can also reveal answers. Keep detailed group exports within the review team.

## External group report format

Save one UTF-8 JSON object per group in a dedicated folder. The browser module supplies the structure and validation. A moderator with existing aggregate counts can generate a blank template using Node from the trial-explorer-v2 directory.

```sh
node --input-type=module -e '
import {randomBytes} from "node:crypto"
import {createTally} from "./src/impact/tally.mjs"
console.log(JSON.stringify(createTally(randomBytes(8).toString("hex")),null,2))
'
```

Copy the blank template to a JSON file and replace the zeros with the observed group counts. An empty template has no responses and cannot enter a review. Keep the same group code on all updates. Use exactly the property names and array order below.

| Field | Required content |
| --- | --- |
| `version` | Number 3 |
| `batch` | Random group code with 16 hexadecimal characters. Uppercase and lowercase codes are treated alike. |
| `n` | Total contributed responses, including responses that skip some items |
| `roles` | One count each for `patient`, `clinician`, `policymaker` |
| `devices` | One count each for `phone`, `tablet`, `computer`, `other` |
| `tasks` | Array of five objects. Each contains `alone`, `help`, `unable`, `skip`. |
| `answers` | Array of four objects. Each contains `a`, `b`, `c`, `skip` for the displayed options in order and skipped responses. |
| `ease` | Six numbers in order, the number skipped followed by the counts for ratings 1 through 5 |
| `obstacles` | One count each for `none`, `navigation`, `labels`, `charts`, `access`, `other`, `skip` |

Each set of counts must sum to `n` independently. This rule applies separately to every task and every question. All counts must be whole numbers between zero and `n`. The validator rejects extra or missing fields, inconsistent counts, strings in place of numbers and earlier formats.

| Position | Tasks | Questions | Expected option |
| --- | --- | --- | --- |
| First | Make a decision in a role | Access for Maya under the mixed proposal | B |
| Second | Find Maya under the mixed proposal | Interpretation of trial power | C |
| Third | Inspect the trial design | Distinction between the community and trial populations | A |
| Fourth | Explore continued use in Equity | Active reach at six months among all eligible residents | B |
| Fifth | Return to the film | — | — |

In the fictional **Unequal continuation** exercise, 6,177 of 10,000 eligible residents start the service (61.77%). Of the starters, 4,659 are still active at six months (75.42% continuation). The fourth question asks about the whole eligible community. Active reach is therefore 4,659 divided by 10,000, or **46.59%**.

## Review the collected totals

From the trial-explorer-v2 directory, substitute the folder holding only group exports.

```sh
node tools/reader-review.mjs /path/to/group-exports report.md
```

Omit `report.md` to print the review. Only regular JSON files directly inside the supplied directory are read. Links, subdirectories and other file types are ignored. Processing is offline. The Markdown report contains pooled counts without filenames or batch codes.

1. Invalid files, previous versions, individual records and groups below three responses are excluded. Only the numbers of rejected files appear.
2. For each remaining group code, the tool orders snapshots by total responses. Every category count must stay the same or increase. If totals match, every count must match. If any pair in sequence fails, the entire disputed group is excluded. Resolve it using the original aggregate source.
3. Only the largest compatible snapshot per group contributes. Counts are summed across groups, assuming separate groups. If a group is given two different codes, the tool cannot detect the overlap.
4. Independent task completion uses all attempted tasks as its denominator, including help and inability to finish. Comprehension uses all answered items. Skips are reported separately for each item. A dash means no responses were available for that denominator.

Counts describe contributions. They cannot establish how many distinct people responded or link any answer to a particular role or device. The suggested priorities guide another walkthrough. These results cannot establish whether assumptions about access, retention or costs match a real community.

## Developer check

`createTally(batch)` starts empty. `addResponse(tally, record)` reads a temporary selection, validates it and returns entirely new group totals. The caller should immediately discard the temporary selection and retain only the resulting tally. `validateTally(tally)` returns the input if valid and throws otherwise. Local tallies may be smaller than three while being collected. Export and aggregation use the minimum size of three.

Run `node --test tests/reader-review.mjs` for checks of schema enforcement, cumulative exports, conflicting groups, denominators and skipped responses. Test files are isolated in temporary folders and removed after each test.
