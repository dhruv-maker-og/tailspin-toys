# Validation and progress check

From the primary repository root, run:

```powershell
npm run verify:workshop
```

The command exits nonzero with a named gate when any required asset, timing rule, hook behavior, seed scenario, or code-quality check has drifted. It is the default progress signal for Copilot and the facilitator.

## Faster phase checks

```powershell
npm run lint
npm run test:unit
npm run typecheck
npm run build
npm run verify:hooks
```

## Seeded scenario check

`verify:workshop` temporarily seeds the known CI failure, confirms that the test suite fails for the expected reason, restores the healthy fixture, and reruns the checks. The restoration runs in a `finally` block so validation does not leave the repository in the failing state.

If a validation command fails:

1. Read the named gate and first error.
2. Correct the repository asset or implementation.
3. Rerun the smallest phase command.
4. Rerun `npm run verify:workshop`.
5. Do not weaken a test, hook, timing threshold, or source label to make validation pass.
