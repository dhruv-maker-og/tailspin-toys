# Lab 06: Compare Fusion effort with your own evidence

**Time:** 10 minutes  
**Format:** optional buffer, pairs  
**Surface:** Copilot app Fusion effort/model picker and usage display  
**Status:** GA; billing and UI access may vary

## Objective

Run the same bounded task at Fusion Standard and High, then compare the evidence and credits displayed for those two runs. Do not treat one result as a benchmark.

## Prerequisites

- The facilitator confirms participant access to both effort levels and AI-credit usage display.
- A repository reset command or disposable branch is available.

## Steps

1. Use this identical task in two fresh sessions:

   > Improve the star-rating component's accessible label while preserving the existing visual glyph output and passing all checks.

2. Run once with Fusion Standard and once with Fusion High.
3. Capture: final diff, check results, displayed duration if present, AI credits, and any human correction needed.
4. Review both outputs against the same acceptance criteria. Do not optimize for the most impressive narrative.
5. State only what the two runs showed in this room.

## Expected result

Two directly comparable evidence sets. Either run can be selected based on the observed correctness, cost, and time—not a generalized claim about effort levels.

## Validate it worked

- [ ] Prompts and repository baseline were identical.
- [ ] Both runs have executable check results.
- [ ] AI-credit values come from the product for those runs.
- [ ] The comparison includes human rework.
- [ ] No benchmark percentage is inferred.

## Catch-up branch

Use `workshop/evidence/fusion-fallback.md` and complete the recording/review fields with the facilitator's captured sessions or a participant's two live runs.

## Troubleshooting

- **Usage values are unavailable:** compare only visible results and mark cost as not observable.
- **One run consumes too much time:** stop at the time box and use partial evidence.
- **Runs produce different prompts or baselines:** discard the comparison and rerun from the same disposable branch state.
- **High produces a different scope:** evaluate the diff against the acceptance criteria and record the extra work as human-review evidence.
