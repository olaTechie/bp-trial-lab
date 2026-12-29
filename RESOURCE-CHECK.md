# Six-month service resource check

Use this check to compare a service’s recorded workload with planned capacity and with the simulation’s assumptions about staff time. It also reconciles programme costs and fees. No service observations are supplied.

## Prepare one aggregate row

1. Choose one six-month period and one consistent service scope. Sum the six monthly totals before entering anything. Use the same period and scope for capacity, activity, staff time, costs and fees.
2. Open [the blank resource template](resource-template.csv). Keep the headings in their original order and replace the single empty row with numeric totals. The first three fields are required. If any of these quantities are unknown, obtain the missing total before running the check.
3. Leave unavailable optional fields empty. Write **0** only for a confirmed zero. Keep all 12 columns, including trailing empty cells. Save as a UTF-8 comma-separated file.

Use aggregate data only. Exclude names, sites, dates, identifiers, notes, individual records and small totals that could disclose a person. Numerical checks cannot determine whether an entry identifies someone. Use separate forms for participation and reader feedback.

## Field guide

| Column | What to enter for the full period |
| --- | --- |
| `active_months` | Required. Sum the number of active residents in each month. One resident active for all six months contributes six. |
| `loans` | Required. Number of connected devices issued as loans, including loans to people who did not start using the service. |
| `sessions` | Required. Number of assisted setup sessions delivered, including unsuccessful attempts. |
| `devices_available` | Planned number of loans the service could issue during the period. Count each available loan opportunity once. |
| `session_slots` | Planned number of assisted setup places over six months. |
| `hours_available` | Planned staff-hours available for loans and setup together, after reserving time for other work. Subtract protected hours once when preparing this total. |
| `loan_minutes` | Total staff-minutes devoted to issuing the recorded loans. |
| `session_minutes` | Total staff-minutes devoted to the recorded setup sessions. |
| `service_cost` | Service delivery costs assigned to this period before fees. Exclude costs in the next two columns. |
| `loan_cost` | Total cost of the device loan programme for this period, including allocated staff time and connectivity. |
| `session_cost` | Total assisted setup cost for this period, including allocated staff time. |
| `fees_collected` | Fees actually received for active months in the period. Enter zero if no fees were collected. |

The first five fields take whole numbers up to nine digits. Time and money accept up to two decimal places with a decimal point. Time takes up to nine digits before the point and money up to twelve. Use nonnegative numbers without leading zeros, spaces, thousands separators, currency symbols, quotes, formulas or scientific notation. Commas separate fields. The checker accepts one header and one data row.

## Avoid double counting

- Work in a single local currency and price period. Allocate any shared costs once using a consistent method. Include staff costs once in their respective cost components. The checker never adds a second salary based on recorded hours.
- For a worker covering both tasks, split their minutes between tasks. Sum across workers. Enter totals rather than minutes per task. The checker converts recorded minutes to hours and compares them with the available hours. It makes no further deduction for protected time.
- Record costs before subtracting fees. Gross cost sums the three components. Net service cost deducts fees once. This is a funding calculation. It does not measure household hardship or value for money.

## Read the output

The capacity table compares the plan with delivered quantities and recorded staff-hours. A separate row shows the hours the same workload would require at **15 minutes per loan** and **30 minutes per setup session**. These are model assumptions. Never add these two staff-hour rows together. An overrun prompts a review of overtime, extra provision or inconsistent reporting periods. The checker retains the submitted totals.

The time table divides recorded staff-minutes by the corresponding quantity and compares these averages with the assumed minutes per task. The cost table divides each component by its own quantity. Zero activity has no unit rate. A recorded cost for an idle service still counts. Values are rounded for display after comparisons.

Missing minutes for a delivered task prevent a combined recorded-hours calculation. A task with zero deliveries contributes zero delivery time. Missing capacity leaves the corresponding balance unavailable. A missing cost component prevents both gross and net totals, even with zero deliveries. Missing fees prevent the net calculation. Fees above gross costs produce a negative balance and a prompt to reconcile the figures.

This single-period audit cannot establish whether the model represents a particular population. It makes no conversion to fictional simulation costs, estimates no treatment effects and changes no model inputs.

## Technical check

Run `node --test tests/validation-resources.mjs` from the source directory. The tests use constructed arithmetic examples. The checker reads one CSV string in memory and returns text tables. It performs no file writes, network requests or browser storage operations.
