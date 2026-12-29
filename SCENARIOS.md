# Who can use a hypertension chatbot for six months?

This exercise represents 10,000 fictional adults with hypertension in primary care in a hypothetical low- or middle-income country. Nigeria and South Africa informed the questions about access. Neither country supplies the four district profiles. No result below is a measured rate or a forecast for either country. This exercise explores inequalities in access and sustained use. It does not estimate health gains.

## Three questions for a service planner

**Is the programme reaching enough people?** The original scenario gives 6,177 starters. If only three in four assisted setups succeed, 5,849 start. A 6,000-person goal is sensitive to the assumption that a single session resolves every skills barrier.

**Whose experience disappears from the average?** With 80% assumed continuation among starters, reduced by 20 percentage points in Riverside, 4,659 people remain active. This is 75.42% of starters and 46.59% of all eligible residents. In Harbour, 1,601 of 2,500 residents remain active (64.04%). In Riverside, 664 of 2,500 do (26.56%). The difference is 37.48 percentage points.

**Can a gap narrow while access gets worse?** In the limited connectivity scenario, 3,426 people start and the district gap is 23.40 points. The original scenario gives 6,177 starters and a gap of 36.92 points. Read the gap together with the number reached and the rate in the least served district. A smaller gap alone does not establish better access.

## Scenario results

All rows compare the same support offer with no extra support at the same monthly fee. The optional [CSV](Simulated-scenarios.csv) contains the city total and four district rows for each policy in each scenario. Avoid adding city and district rows together.

| Assumptions | Starters with support | Active without support | Active with support | Extra active | Active gap, points | Public CU | Household CU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Original | 6,177 | 3,225 | 6,177 | 2,952 | 36.92 | 186,903 | 75,006 |
| Setup succeeds 75% of the time | 5,849 | 3,225 | 5,849 | 2,624 | 39.88 | 178,461 | 71,640 |
| Unequal continuation | 6,177 | 2,502 | 4,659 | 2,157 | 37.48 | 168,354 | 66,231 |
| Overlapping barriers | 6,177 | 5,040 | 6,177 | 1,137 | 36.92 | 161,581 | 90,720 |
| Combined pressures | 5,950 | 3,198 | 4,501 | 1,303 | 38.36 | 150,597 | 72,306 |
| Limited connectivity | 3,426 | 1,417 | 3,426 | 2,009 | 23.40 | 151,487 | 42,696 |

The simulations use fixed draws with seed 43821. Each district contains 2,500 residents. These six scenarios vary assumptions deliberately. They are neither uncertainty intervals nor weighted estimates of what is likely to occur.

## Evidence check

- In the [Ekiti State study](https://wajmed.com/index.php/wajmed/article/view/369), adults with hypertension were recruited at two Nigerian tertiary hospitals. [Table 2](https://api-uilspace.unilorin.edu.ng/server/api/core/bitstreams/f8daed44-9bb9-49b8-acf4-28206cbd5c11/content#page=3) reports 208 smartphone owners and 90 people with an internet subscription at all times among 427 respondents. The two totals alone allow anywhere from 0 to 90 with both. For a service requiring both, the maximum would be 21.1% in that sample. Access through Wi-Fi, borrowing or support may change that definition. The city's average assumed 73.5% suitable device and data access cannot be transferred to that sample. Stated willingness to pay for general mobile health services cannot establish uptake of a particular chatbot at a specific price.
- [Statistics South Africa, General Household Survey 2025, Table 14.3](https://www.statssa.gov.za/publications/P0318/P03182025.pdf#page=64) gives mobile internet access for 78.9% of households nationwide, 76.4% in rural areas and 82.1% in urban areas, with metro areas reported separately. The denominator is households. The survey does not establish private, reliable use by an individual with hypertension.
- In the [World Bank Global Findex 2025 report, chapter 1.1](https://openknowledge.worldbank.org/bitstreams/9288bdc5-7a9b-42de-a47c-3746fd68f22a/download), 77% of adults without a phone in sub-Saharan Africa cited purchase cost as a barrier, and 31% used somebody else's phone. These percentages apply to people without their own phone. Device affordability, access to a shared phone and ability to afford a monthly service fee require separate questions.

These contextual checks draw on aggregate observations outside the intervention review. They do not change its search, included trials, effect estimates or certainty judgements. None of the three sources was used to fit a model input.

## What the exercise assumes

At baseline the four chances for suitable device and data, independent setup, affordability at CU 3, and willingness if able are as follows.

| Area | Access | Skills | Affordability | Willingness |
| --- | ---: | ---: | ---: | ---: |
| Harbour | 94% | 92% | 88% | 85% |
| Central | 82% | 80% | 72% | 80% |
| Hillside | 66% | 68% | 55% | 76% |
| Riverside | 52% | 57% | 40% | 72% |

- The reference offer gives loans with data to a modelled 20% of those lacking a suitable device and data. It offers setup and waivers at 100% coverage among those who reach each step and need help. Affordability varies linearly from universal access at zero fee through the district percentage at CU 3 to zero at CU 12. The fee control stops at CU 6. Uptake is independent within each district. Waivers are perfectly targeted. The alternative has no support.
- The original model assumes independent barriers within each district, successful setup and six months of use for everyone who starts. The overlap test aligns the ranks of skill and affordability with device access within each district. The marginal counts are preserved, but different combinations of barriers coexist. A weight of 100 gives an extreme, fully aligned ordering. A weight of 50 is a midpoint in the ranking formula. It is not a measured correlation. Only comparisons within each scenario use the same individual profiles.
- The unequal continuation test assigns an 80% chance of continuing in each district except Riverside, where it is 60%. Combined pressures also impose 75% setup success and an overlap weight of 50. Limited connectivity sets the four access chances to 45%, 35%, 25% and 15%. These deliberately chosen values test sensitivity. The dashboard shows additional starters and active users compared with no support under the same assumptions.
- An active user in the model stays for six months. Others stop after three months. Continued use does not establish treatment adherence or a measured blood pressure. The gap is the largest minus smallest district percentage among all eligible residents. It describes geography only. Gender, income, language and disability inequalities cannot be inferred from a district.
- CU are fictional cost units. The exercise retains the scale of the earlier prototype. There is no exchange rate. Public cost is 45 per delivered loan plus 8 per delivered session plus 6 per active user-month less household payments. Payment is the applicable fee times months used by paying users. The 200,000 ceiling flags overspending without rationing the service. Staff capacity, household time, unplanned visits, replacement devices and overheads require local estimates. Lower spending from early discontinuation is not a measure of value.

## Before modelling clinical outcomes

Establish comparable local denominators, service prices and joint barrier counts. Measure continuation separately from clinical follow-up. Assess out-of-sample agreement and uncertainty by district. Establish a defensible causal contrast for AI versus matched scripted coaching and account for uptake, missing outcomes and possible differences across groups. A single trial run or a statistical power assumption cannot supply that effect. No calculation in this exercise converts use into blood pressure changes or events prevented.

## Preparation

AI assisted with coding, evidence checks and drafting. The counts in the scenario table come from the local deterministic model. Human reader testing and calibration to a particular service remain pending.
