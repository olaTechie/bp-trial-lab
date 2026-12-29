# Community service over six months

The strategy game follows 10,000 fictional adults in four districts, with 2,500 per district. A reader can change access to the service and how long people use it. The model makes no predictions about blood pressure or health events. The city and the separate virtual trial have different populations.

## How a decision changes the next month

1. **Offer devices and setup.** Each month has a limit on new device and data loans and a separate limit on setup sessions. Residents lacking access enter the device queue. Residents with a connection who need help enter the setup queue, including people who just got a device. One completed session resolves that barrier. This is an optimistic assumption.
2. **Use a stable order.** The city draws separate lotteries for the two queues. Giving a district priority sends eligible residents of that district to the front of both queues. Unused places then go to residents of the other districts in lottery order. Unused capacity expires. Delivered help stays with the resident for the rest of the game. Devices are never reassigned.
3. **Check the monthly price.** Residents who cannot pay may qualify for a full waiver. The same eligibility draw is compared with the new waiver percentage each month. A resident can therefore lose a waiver after a policy change. A zero fee removes the affordability barrier for everyone.
4. **Start or continue.** Someone who has never joined gets another chance each month. Willingness is fixed. Someone already active stops if the new charge is unaffordable without an available waiver. All other active users face the month's chance of discontinuing. The probability of continuing applies to existing users only, beginning in month two. Stops are permanent in this exercise. The model does not simulate re-entry, clinical deterioration or individual medical care.
5. **Pay for delivery.** Every user active during the month, including each new starter, incurs a full month of service costs. A user who stops before that month incurs no further charge. Loans and setup sessions are paid for when delivered, even if the resident subsequently declines or does not enrol.

The model counts a resident who has never started at the first unresolved step, in order of device or data access, skills, affordability, and declining to join. A lower count at one step can expose a barrier at the next. If an existing user stops, their reason is counted separately from those steps. Price-related exits take precedence over other exits. This prevents counting one person twice.

## Reading the numbers

- **Joined** counts distinct people who have started by the end of the selected month. **Active** counts those using the service during that month, including new starters. **Stopped** counts former users. Active plus stopped always equals joined.
- Monthly active reach uses all eligible residents as the denominator. In month six it includes late starters. Six months of uninterrupted use cannot be inferred from this percentage. The district gap is the highest minus the lowest district active share, in percentage points. Inspect each district's absolute share as well.
- **CU** means fictional cost units. Neither the charges nor the operational assumptions are calibrated to a real service. Public spending and household payments are cumulative through the month shown.

Each delivered loan costs 45 CU, a setup session costs 8 CU and service costs 6 CU per active user-month. Households contribute the applicable fee for each active user without a waiver. Public spending equals these delivery and service costs plus any fixed monthly programme expense, less household payments. Charges are credited only once. Equal-sized districts share the fixed expense equally, rotating any single-unit remainder. A budget flag is a warning. Only explicit resource limits in the decisions restrict delivery.

## Reproducible checks

The model uses the initial independent access, skills, affordability and willingness assumptions from the original community. It replays the seven original lottery draws per resident using seed 43821. After reserving the two additional equity simulation draws per resident, it draws a continuation value for each of the five transitions and each resident in fixed calendar order. The same values apply whenever readers compare choices. New decisions affect subsequent states without changing earlier months.

At a fee of 3 CU, the original citywide mixed plan used 557 loans and 1,809 sessions, with a waiver for everyone unable to pay. Giving those amounts in month one, covering all waivers thereafter and assuming everyone continues reproduces the earlier model. In month six there are 6,177 active users, a 36.92 percentage point district gap, 186,903 CU of public spending and 75,006 CU of household payments. This checks arithmetic and population continuity. It provides no empirical validation.

One separate calculation illustrates staggered entry. Each month allows 120 new loans and 360 sessions, gives Riverside priority, sets waiver coverage at 90%, charges 3 CU and adds 500 CU of fixed expenses. The chance of continuing each month is 98%. These inputs are an implementation check, independent of the game's individual decision prompts.

| Month | Ever started | Stopped | Active | District gap, points | Public CU | Household CU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 4,689 | 0 | 4,689 | 42.72 | 26,849 | 10,065 |
| 2 | 4,979 | 90 | 4,889 | 41.12 | 54,676 | 20,352 |
| 3 | 5,277 | 177 | 5,100 | 38.04 | 83,412 | 30,996 |
| 4 | 5,589 | 269 | 5,320 | 35.48 | 113,078 | 42,030 |
| 5 | 5,905 | 373 | 5,532 | 31.96 | 143,671 | 53,409 |
| 6 | 6,051 | 497 | 5,554 | 31.00 | 172,643 | 64,749 |

In the example, 146 people join during month six. The 5,554 active users include these late starters. Harbour has 1,815 active residents (72.60%) and Hillside 1,040 (41.60%). Subtracting the latter percentage from the former gives the 31-point gap.

## Technical interface

Run `node --test tests/game-operations.mjs` from the source project. The `runCity(actions)` function in `src/game/operations.mjs` returns one snapshot for each supplied month, up to six. Pass all seven integer controls each month.

| Control | Range | Meaning |
| --- | --- | --- |
| loan, coach | 0–10,000 each | Available new loans and sessions citywide |
| waive | 0–100 | Waiver coverage among people who cannot pay, percent |
| fee | 0–6 | CU per paying user that month |
| engage | 0–100 | Probability of continuing among existing users who can still access the service, percent |
| focus | −1, 0, 1, 2, 3 | Whole city, Harbour, Central, Hillside, Riverside |
| expense | 0–1,000,000,000 | Other fixed public costs that month, CU |

The snapshots contain only district and city summaries, the district gap and the scripted status of Maya, the existing fictional character. The game's resident-level state is temporary and is excluded from the returned results. The calculations do not use reader feedback. All counts in this document are simulated. AI assisted in coding, testing and documentation.
