# Agent guidance

## Project

- This repository is a Webapp3 plugin template built with TypeScript, Vite, and
  `@pexip/plugin-api`.
- It is intended to be forked. Keep changes here reusable for future plugins; in
  a fork, adapt the implementation to that plugin's requirements rather than
  assuming template defaults are product requirements.
- The plugin entry point is `src/index.ts`; its Vitest test is
  `src/index.test.ts`. TypeScript uses strict checking (`tsconfig.json`).
- Root configuration files define Vite, ESLint, and Prettier settings.
  `.github/workflows/` contains the CI and release workflows.
- Supported runtimes, as declared in `package.json`: Node.js
  `^22.19.0 || ^24.0.0 || >=26.0.0` and npm `>=10.0.0`. CI currently uses
  Node.js `26.14.0`.

## Commands

- `npm start` — start the development server. See the README for environment
  setup and server details.
- `npm test` — run tests with Vitest.
- `npm run lint` — lint with ESLint.
- `npm run format` — format files in place with Prettier.
- `npm run format:check` — check formatting without writing changes.
- `npm run build` — type-check with `tsc`, then create the production build in
  `dist/`.

## Change guidance

- Keep plugin implementation in `src/` and add or update colocated `*.test.ts`
  tests for behavior changes.
- Preserve the existing TypeScript, ESLint, and Prettier conventions.
- Run the relevant checks above; CI runs lint, formatting check, tests, and
  build.
- Use the README as the source of truth for setup, environment variables, and
  deployment instructions; avoid duplicating those details here.
- For Pexip product behavior, plugin API, compatibility, or deployment details,
  consult the [Pexip documentation](https://docs.pexip.com/) and
  [Developer Portal](https://developer.pexip.com/); do not infer product
  requirements from this template alone.
