# Tailspin Toys development guidance

- This is an Astro 7 static storefront with Tailwind CSS, Drizzle ORM, and local Node SQLite.
- Keep all examples fictional and deterministic; do not use production or customer data.
- Source is in `src/`, database setup and seed data in `db/`, unit tests use Vitest, and browser tests use Playwright.
- Run `npm run check` for a fast code-quality gate. Run `npm run build` for the static site and `npm run test:e2e` for browser coverage when UI behavior changes.
- Keep data-layer helpers in `src/lib/` with injectable database arguments.
- Use explicit TypeScript types and the repository's scoped instruction files for Astro, Drizzle, style, and unit-test details.
- Never weaken tests to accept a regression. Diagnose and fix the root cause.
- Never commit or push to `main` without explicit user instruction.
- Never edit `.github/hooks/*.json` without checking the official GitHub Copilot hooks reference.
