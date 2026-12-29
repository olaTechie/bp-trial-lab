# Participation in a hypothetical service

This analysis covers simulated service use. The seven strategies offer the same chatbot.

**Question.** In a hypothetical primary care service offering a hypertension chatbot, what changes when a service removes fees, lends devices, provides staff help with setup or combines these measures? Whose participation improves if the same limited capacity goes first to households with fewer resources?

**Unit and contrasts.** Generate 1,000 independent pseudorandom scenario blocks (seed 43821). For each block apply all seven policies to exactly the same 10,000 fictional eligible adults using common random numbers. Keep only aggregate results. The primary quantity is the within-block difference in the number active at six months compared with basic rollout. Also compare priority with combined support, using the same stocks, capacity, unit costs and waiver rules. Keep household and geographic inequalities separate. The primary comparator is an offer of the same service with no extra implementation support. It is distinct from the four clinical trial arms.

## Population and assumptions

Harbour, Central, Hillside and Riverside each have 2,500 eligible adults. In that order the percentages of households with constrained resources are 20, 35, 50 and 65 (4,250 residents overall). This is a hypothetical socioeconomic grouping. No actual income thresholds or individual data enter the model.

| Probability, percent | Harbour | Central | Hillside | Riverside | Common triangular shift in points, min to max | Difference between other and constrained households, points |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Suitable device and data | 94 | 82 | 66 | 52 | −5 to 5 | 15 |
| Setup skills | 92 | 80 | 68 | 57 | −5 to 5 | 15 |
| Can pay CU 3 monthly | 88 | 72 | 55 | 40 | −8 to 8 | 30 |
| Willing to start | 85 | 80 | 76 | 72 | −6 to 6 | 8 |
| Active in month six if started | 80 | 80 | 80 | 60 | −10 to 10 | 10 |

First four rows reuse the existing fictional community inputs. The final row follows the unequal-continuation exercise. All ranges, grouping and differences are illustrative. Draw each common shift independently with mode zero. For district marginal p and constrained share q, rates are p − (1−q)d and p + qd. Limit d to the largest feasible difference up to the specified value so both probabilities remain between zero and one. The weighted average stays p. Conditional on district, stratum and shared inputs, individual draws for barriers, willingness, successful setup and continued use are independent. The common stratum introduces overlap between barriers.

**Intake and persistence.** One intake in month one. Assess device access, successful setup, ability to pay or exemption, then willingness. Record each non-starter at the first unresolved step. Offer loans before setup, including to people who may subsequently decline. Staff help is offered once to connected people without skills. Each session succeeds with a common triangular probability (0.65, 0.80, 0.95). The same retention draw is compared with s raised to (month − 1)/5 for months 2–6, where s is month-six continuation. No re-entry or late starts. This differs from the rolling intake in the six-decision game.

**Policies.** Basic rollout charges CU 3 per active month. Fee-free access removes charges for everyone. Targeted waivers exempt all constrained households. Device loans supply up to 1,000 devices including connectivity. Community workers provide up to 1,600 setup sessions. Combined support provides targeted waivers plus both forms of help. Each scarce resource has its own randomly ordered queue. Priority support uses the same combined package with constrained households served first in each queue. Any remaining places pass to other households. Individual eligibility and the two queue orders stay fixed across policies.

**Costs and staff time.** Unit costs have independent triangular multipliers (0.8, 1, 1.2) on CU 6 per active month, CU 45 per loan and CU 8 per session. Round prices to cents. Include all delivered loans and sessions even when setup fails. Public cost is resource cost less household contributions. CU are fictional cost units. Setup and loan prices include staff time. A triangular draw of 1,100, 1,300 or 1,500 total staff hours (minimum, mode, maximum) is rounded to the nearest hour. Protect 400 hours for independent trial work before allocating loans (15 minutes each) then sessions (30 minutes each). Truncate delivered resources at available capacity. Report unmet demand. No effect on clinical follow-up, power or health is inferred. Financial limits flag unfunded proposals rather than rationing service retrospectively.

## Reporting and stress tests

Summarise per-strategy outcomes and paired differences by medians and linearly interpolated 2.5th and 97.5th percentiles. The household gap is the signed difference in active percentages (other minus constrained). The district gap is the largest minus smallest district active percentage. Report active shares in both strata. Compute inclusion of the financial ceiling separately and together with participation and geographic goals. The reference ceiling of CU 200,000 and the 5,500 active target, district minimum 875 and maximum gap 30 points come from the game. Use CU 150,000, 250,000 and 300,000 for budget sensitivity. Also report descriptive public cost per active resident and aggregate household payments. These measures do not establish cost-effectiveness.

Repeat the paired runs using the same draws in separate scenarios with (1) limited device access at 45, 35, 25 and 15%, (2) equal month-six continuation at 75% plus the shared shift without household or district differences, (3) 30% fewer total staff hours before reserving the same 400 hours, and (4) fixed programme parameters at their modes with stochastic residents. No model parameters will be adjusted to obtain desired results. Summarise Monte Carlo error of the scenario fractions and paired means, and check stability using a new seed. Intervals describe model variation, not uncertainty about observed effects. Frequencies are conditional on these design choices. There is no country calibration, blood pressure projection or estimate of the benefit of AI.
