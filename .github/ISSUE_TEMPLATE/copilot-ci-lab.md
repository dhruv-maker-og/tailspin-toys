---
name: Copilot CI lab
about: Pre-staged deterministic issue for the workshop cloud-agent exercise
title: "Fix the half-star boundary reported by CI"
labels: workshop
---

## Goal

Restore the documented half-star display behavior without changing the component API.

## Current evidence

On the prepared workshop branch, a rating of exactly 3.5 does not display a half star. The component contract and tests require the half-star boundary at `>= 0.5`, so CI fails.

## Acceptance criteria

- A 3.5 rating renders `★★★½☆`.
- A 4.75 rating renders `★★★★½`.
- `npm run check` and `npm run verify:hooks` pass.
- GitHub Actions is green.
- A pull request contains the smallest fix and is ready for human review.

## Guardrails

- Do not alter tests to match the failing implementation.
- Do not add real secrets or production configuration.
- Preserve the star-rating formatter signature and visual contract.
