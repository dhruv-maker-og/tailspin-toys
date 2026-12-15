# Cloud agent and CI fallback evidence

Use this packet only when the participant cannot start a cloud session or wait for Actions.

## Required evidence sequence

1. **Issue:** `copilot-ci-lab` from `.github/ISSUE_TEMPLATE`.
2. **Initial code:** `workshop/fixtures/ratings-failing.ts`, where exactly `x.5` no longer displays a half star.
3. **Failure:** the rating test expects a half glyph for 3.5 but receives an empty star position.
4. **Agent diagnosis:** the implementation uses `> 0.5`, conflicting with the component contract and test.
5. **Fix:** restore `>= 0.5`; do not change the test.
6. **Passing checks:** `npm run check` and `npm run verify:hooks` exit 0.
7. **Human review:** compare the one-constant diff, CI status, and test output before approving the PR.

## Exact local reproduction

```powershell
npm run lab:ci:seed
npm run test:unit
npm run lab:ci:restore
npm run check
npm run verify:hooks
```

The first `npm run test:unit` must fail. The final two verification commands must pass.
