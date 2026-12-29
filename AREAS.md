Open [Aggregate review](Review.html) to check files locally without installing software. Command-line instructions apply to the source project.

# Checking aggregate community counts

The fictional community illustrates digital access in a hypothetical low- or middle-income setting. Its rates and costs have not been estimated for Nigeria, South Africa or any real locality. The checker compares existing area summaries with a fixed scenario. It never changes the model.

## Run locally

From the trial-explorer-v2 directory, first run the empty [template](area-template.csv). A message saying no aggregate evidence was supplied is the expected result.

```sh
node tools/check-areas.mjs docs/area-template.csv
node --test tests/check-areas.mjs
```

For a real check, keep a copy of the CSV outside the project, the public site and shared storage. Use only approved, disclosure-checked aggregate counts. Do not include individual rows, identifiers, free text, clinical readings, addresses or real place names. Leave an entire area blank if a combination of small counts could disclose information. The parser rejects extra fields and nonnumeric values. A format check cannot recognise a number used as an identifier.

```sh
node tools/check-areas.mjs /private/path/areas.csv /private/path/new-report.md
```

Replace both example paths. Omitting the second path prints the report in the terminal. Supplying a new Markdown filename creates a local report with owner-only permissions and refuses to overwrite existing files. Keep the report private because it includes counts. The tool makes no network requests and does not save a copy of the input.

## Decide whether the reference is comparable

Define the eligible population before screening for digital access. Use one time period and four disjoint areas. Assign the four fictional codes in advance, keeping any local crosswalk separately. Avoid matching areas to columns after seeing the estimates. Document how offers, starts and active use were measured, who was missing and why. The local evidence audit explains gaps in the project material.

The reference is the mixed plan. It uses a fee of **3 fictional cost units (CU) per month**, device and data loans for a modelled 20% of those who need them, successful setup for everyone connected who needs help and waivers for everyone reaching the fee step unable to pay. It assumes that everyone who starts continues for six months. All eligible residents have the opportunity to join. Initial traits are independent within each fictional district.

CU have no exchange rate. Establish a locally meaningful price using local service, device, data, staffing and household affordability evidence before comparing fee-specific access. Document the price, currency, year and rationale outside this file. Never equate the number 3 with a local price or convert it from a foreign currency. If prices, delivery rules, catchments or definitions cannot be aligned, use a zero match flag. The checker cannot verify that judgement. Service results are measures to check, so a difference in continued use does not itself make the plan incomparable.

## Fill the template

Preserve all headers and rows in their original order. The only text values are Harbour, Central, Hillside and Riverside. Each represents an area code. Each other populated cell accepts a whole number from 0 to 999,999,999 without separators. Use UTF-8 and commas. Leave every numeric cell blank for an unavailable area. For a supplied area fill every field through `three`. The final four service counts can be left blank together.

| Fields | Meaning |
| --- | --- |
| `reference_match` | Enter 1 only for a documented comparable reference offer, definitions and population. Enter 0 for a descriptive summary without contrasts. |
| `eligible` | Number in the defined population, including people lacking a device or skills. Must be positive. |
| `access_known`, `access_yes` | Eligible people with known access, then those with a compatible device, sufficient connectivity and suitable private access before support. |
| `skills_known`, `skills_yes` | Known setup skill, then able to complete setup unassisted before support. |
| `afford_known`, `afford_yes` | Known ability to pay the documented local monthly fee before support, then able to pay it. |
| `willing_known`, `willing_yes` | Known willingness to join if practical barriers were removed, then willing. Keep this distinct from starting the service. |
| `joint_known`, `two_plus`, `three` | All three initial device, skills and affordability answers known, then at least two barriers, then all three. The second count includes the third. Exclude willingness from these counts. |
| `invited`, `starters` | Eligible people invited, then those who started. Supply complete counts only. |
| `six_month_known`, `active` | Starters with known active-use status six months after starting, then active users among those known. Specify what counts as active service use before collection. A trial visit alone is insufficient. |

Use 0 known and 0 yes only when nobody has a known status for that item. Never substitute zeros for undisclosed counts. Where the number with all three recorded answers cannot be established, leave the area blank. Impossible margins, overlap counts, service flows and partially filled blocks are rejected.

## Read the report

- Each initial percentage divides positive responses by responses known. For the eligible population, the lower bound counts only confirmed positives and the upper bound also includes everyone unknown. Joint barrier bounds are conservative because some partial responses can constrain the possible overlap.
- Start rates are reported per invitation and per eligible person. Continued use is shown among starters with known status. Its bounds divide active users by **all starters**, then add unknown starter statuses to the numerator. The active reach bounds use those same numerators divided by **all eligible residents**. People who never started cannot be active.
- Differences are supplied percentages minus the reference, in percentage points. The four initial traits use fixed input percentages. Joint barriers and service reach use the simulated counts in each reference area. Service comparisons also require everyone eligible to have been invited. With incomplete invitations, the checker makes no assumptions about what others would have done.
- The four-area gap uses the highest minus the lowest percentage of all eligible residents. For active use, the lower bound is the larger of zero and the highest lower endpoint minus the lowest upper endpoint. The upper bound is the largest difference between an upper and a lower endpoint in distinct areas. These are conservative missingness bounds. They omit sampling uncertainty and selection bias.
- A discrepancy flags an assumption to investigate. Agreement cannot establish validity, clinical benefit or transferability. Check data definitions and local costs first. Compare revised assumptions with a separate population or time period before using them in a projection.
