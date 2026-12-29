# Comparing service participation with the population lab

This check asks whether a service offering one package reached as many eligible adults as the fictional model suggests. It distinguishes starting from continued use. It cannot establish clinical benefit, validate the simulation or identify the effect of AI.

## Before opening a file

Use the [blank CSV](service-template.csv) for **one service, one intake and one policy**. An untouched file returns no service results. Select the policy before inspecting the differences. Use only aggregate counts cleared for disclosure. Do not enter names, locations, individual records, identification numbers, clinical measurements or free text. Keep the filled file and any visible report private. The analysis function runs locally without network requests or storage.

Define four disjoint catchments and two mutually exclusive household groups in advance. Use the fictional codes below and keep any correspondence with actual service areas outside the file. The constrained group represents adults in households with fewer resources. The simulation sets no income threshold. Define a consistent local classification independently of service use and fee receipt. Count adults, even when several live in one household.

| District code | `constrained` | `other` | Eligible in the population lab |
| --- | ---: | ---: | ---: |
| `harbour` | 500 | 2,000 | 2,500 |
| `central` | 875 | 1,625 | 2,500 |
| `hillside` | 1,250 | 1,250 | 2,500 |
| `riverside` | 1,625 | 875 | 2,500 |
| All | 4,250 | 5,750 | 10,000 |

**These counts describe the model.** Enter the original service totals. Do not rescale, redistribute or round them to obtain a match. Withhold any cell at risk of disclosure, including where other totals would reveal a small count by subtraction. Leave everything after its district and group blank, or omit the row. The software cannot determine whether a numerical value is safe to share.

## Choose the policy

| `policy` | Household fee per active month | Access rules |
| --- | --- | --- |
| `basic` | 3 CU | No additional help |
| `free` | Zero for everyone | No additional help |
| `waiver` | Zero in constrained households and 3 CU otherwise | No additional help |
| `loans` | 3 CU | Device and data loan by lottery |
| `workers` | 3 CU | Staff setup by lottery |
| `combined` | Same targeted waiver as above | Both supports by separate citywide lotteries |
| `priority` | Same targeted waiver as above | Both supports with constrained households first in each queue |

CU are fictional cost units without an exchange rate. Document any local equivalence outside the file, including the price period, monthly burden, exemptions and affordability rationale. A nominal fee of three in a local currency is insufficient to establish a match.

In the population lab, staff allocate up to 1,000 loans first and up to 1,600 setup sessions next. One session is offered to a connected person needing help, subject to capacity. Setup can fail. Each loan uses 15 minutes and each session 30 minutes, after 400 hours are reserved for trial work. Capacity varies across simulations. Consider whether the service uses comparable resources and queues when setting the access flag.

## Complete the rows

Keep the UTF-8 comma-separated header and field order. Each `district` and `group` combination can appear once. Rows can be in any order. Enter nonnegative integers of up to nine digits without separators. A zero records a measured zero. Leave withheld values blank according to the rules below. The report marks unavailable counts with a dash.

Record the selected `policy` code in every reported row. A conflicting code stops the check. A blank code prevents comparison for that cell. Set each flag to **1** only if you have evidence for comparability. Use **0** for a mismatch and leave it blank if uncertain.

| Flag | Evidence needed for 1 |
| --- | --- |
| `definitions_match` | Comparable population, district and household classifications, eligibility before digital screening, one intake, start definition and six-month activity definition. No late entry or return after stopping. |
| `price_match` | Comparable fee burden, timing and waiver eligibility, including confirmation of zero charges where applicable. |
| `access_rules_match` | Comparable eligibility and offer process, device access, staff setup, allocation order and capacity for the chosen package. |

Enter the following nested counts. Include everyone eligible, including those without a device, those who could not pay and those who declined. Do not substitute a count of app registrants for the eligible population.

| Count | Who is counted |
| --- | --- |
| `eligible` | All adults eligible at the initial intake |
| `invited` | Eligible adults offered the service, whether or not they could use it |
| `started` | Invited adults who began use in month one |
| `known_m6` | Starters whose continued use or discontinuation through month six is known, including confirmed early stops |
| `active_m6` | Starters known to have continued use through month six |

The check requires `eligible ≥ invited ≥ started ≥ known_m6 ≥ active_m6`. Report the first three counts together. The last two can both be blank if follow-up is unavailable. Unknown use is never coded as discontinuation. Enter two zeros when there were no starters and the counts are known.

## Optional baseline barriers

Assess all three conditions for every eligible adult in a reporting cell **before** support or exemptions. A device barrier means no suitable device or data access. A setup barrier means being unable to set up independently. A fee barrier means being unable to afford the standard monthly charge before any waiver. If any assessment is unavailable, omit the entire barrier section for that cell.

Enter one disjoint count for each of `none`, `device_only`, `setup_only`, `fee_only`, `device_setup_only`, `device_fee_only`, `setup_fee_only` and `device_setup_fee`. The eight counts must sum to `eligible`. Double and triple combinations count each adult once. Separate marginal survey percentages cannot identify these combinations.

The report counts each barrier wherever it occurs. For example, a person facing all three contributes to each barrier share but counts once in the total with at least two. The denominator is the sum eligible in reporting cells. The three individual shares can sum to more than 100%. the population lab records the first unresolved reason after support, so there is no direct comparison with these baseline combinations.

## Read the comparison

The check reports up to nine measures. The three overall comparisons are starts per eligible adult, month-six activity per eligible adult, and month-six activity per starter. The last measure requires at least one starter. Each district and each household group can contribute a separate month-six activity percentage of eligible adults. The reference exports have no joint district-by-household outcomes or group-specific starter counts. The check makes no estimates for those missing outcomes.

- Every contributing cell needs a positive denominator, a confirmed policy and three positive flags. All eligible adults must have been invited. Incomplete follow-up withholds month-six comparisons for affected totals, leaving the start comparison available if otherwise eligible.
- For `basic`, `free` and `waiver`, the eligible counts within a comparison must be exactly proportional to the reference counts in that margin. A district requires its two groups, a household group requires all four districts and an overall comparison requires all eight cells. A partial file can therefore support a complete district comparison.
- For `loans`, `workers`, `combined` and `priority`, allocation depends on the entire city's demand. Every comparison requires all eight original eligible counts, full invitation and all match flags across the service. This conservative requirement avoids comparing a differently sized queue with fixed stocks.
- Rates use sums of counts over the relevant cells. For each measure, the model rate is calculated within each of the 1,000 original reference runs, using seed 43821. The median and 2.5th and 97.5th percentiles use linear interpolation at zero-based position `999 × q`. The difference in percentage points is the service rate minus the model median, calculated before rounding.

The ranges show variation in the simulated service. They exclude sampling uncertainty and potential bias in local data. No significance test or pass threshold applies. Agreement can arise despite wrong assumptions. Differences can reflect definitions, coverage, selection or unmeasured conditions. Check these explanations before drawing conclusions. This exercise leaves the model and trial analysis unchanged.

## Technical check

Run `node --test tests/validation-service.mjs` from the explorer source directory. The module `src/validation/service.mjs` exports the blank `template` string and `analyseService(csvText, referenceBlocks, policyId)`. Pass the original `programmes.csv` decoded with `src/population/runs.mjs`. The function returns a headline, explanatory notes and tables of plain strings. Invalid records raise an error without reproducing the submitted values.

