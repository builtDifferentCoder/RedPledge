# RedPledge Agency Website

[![CI Pipeline](https://github.com/builtDifferentCoder/RedPledge/actions/workflows/ci.yml/badge.svg)](https://github.com/builtDifferentCoder/RedPledge/actions/workflows/ci.yml)
[![Security & CodeQL](https://img.shields.io/badge/Security-CodeQL%20%26%20Gitleaks-brightgreen)](https://github.com/builtDifferentCoder/RedPledge/actions/workflows/ci.yml)
[![Accessibility](https://img.shields.io/badge/Accessibility-WCAG%202.1%20AA-blue)](https://github.com/builtDifferentCoder/RedPledge)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-100%2F100%2F100%2F100-success)](https://github.com/builtDifferentCoder/RedPledge)

Official web application for **RedPledge**, a modern full-service technology agency delivering AI & workflow automation, web development, app development, custom software engineering, and continuous support.

Designed in friendly neo-brutalism (inspired by Gumroad with unique brand motifs) featuring high-contrast ink borders, hard offset shadows, distinct flat color blocks, tight-tracked display typography, and responsive micro-interactions.

---

## Technical Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, strict TypeScript)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with tokens configured in `@theme`
- **UI & Accessibility**: Radix UI primitives, [axe-core](https://github.com/dequelabs/axe-core) / `vitest-axe`
- **Animation**: Motion
- **Forms & Validation**: React Hook Form with Zod schemas
- **Testing**: [Vitest](https://vitest.dev/), Testing Library (`@testing-library/react`, `@testing-library/jest-dom`), `vitest-axe`, jsdom, [Playwright](https://playwright.dev/)
- **Performance & Quality Audits**: Google Lighthouse CI (`@lhci/cli`)
- **Security & Secret Scanning**: CodeQL, Gitleaks, GitHub Dependency Review, pnpm audit
- **Quality & Linting**: ESLint 9 (flat config with `eslint-config-next`, `jsx-a11y`, and `simple-import-sort`), Prettier (with Tailwind plugin), Husky, `lint-staged`
- **Package Manager**: [pnpm](https://pnpm.io/) strictly enforced

---

## Prerequisites

- **Node.js**: `v22.x` (see `.nvmrc`)
- **pnpm**: `v10.x` or `v12.x` (`pnpm@12.15.0` specified via `packageManager`)

To use the recommended Node version:

```bash
nvm use
# or
fnm use
```

---

## Getting Started

1. **Clone the repository**:

   ```bash
   git clone https://github.com/builtDifferentCoder/RedPledge.git
   cd RedPledge
   ```

2. **Install dependencies**:

   ```bash
   pnpm install --frozen-lockfile
   ```

3. **Configure environment variables**:

   ```bash
   cp .env.example .env.local
   ```

4. **Start the development server**:
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## Available Scripts

| Script           | Command               | Purpose                                                                                              |
| ---------------- | --------------------- | ---------------------------------------------------------------------------------------------------- |
| `dev`            | `pnpm dev`            | Starts local Next.js development server with Turbopack                                               |
| `build`          | `pnpm build`          | Compiles optimized production build                                                                  |
| `start`          | `pnpm start`          | Runs built production application                                                                    |
| `lint`           | `pnpm lint`           | Runs ESLint 9 checks across all source files                                                         |
| `typecheck`      | `pnpm typecheck`      | Validates TypeScript types with `tsc --noEmit`                                                       |
| `format`         | `pnpm format`         | Formats code with Prettier and Tailwind class sorter                                                 |
| `format:check`   | `pnpm format:check`   | Verifies code conforms to Prettier style rules                                                       |
| `check:assets`   | `pnpm check:assets`   | Audits SVG brand assets for byte budgets ($\le 30\text{KB}$) and embedded metadata                   |
| `test`           | `pnpm test`           | Executes unit and accessibility test suites with Vitest                                              |
| `test:watch`     | `pnpm test:watch`     | Runs Vitest in interactive watch mode                                                                |
| `test:e2e`       | `pnpm test:e2e`       | Executes end-to-end browser tests across Chromium and mobile viewports with Playwright               |
| `lighthouse`     | `pnpm lighthouse`     | Runs Lighthouse CI audits (3 runs across 5 core routes with budget assertions)                       |
| `verify`         | `pnpm verify`         | Runs standard quality pipeline: `format:check`, `lint`, `typecheck`, `check:assets`, `test`, `build` |
| `verify:full`    | `pnpm verify:full`    | **Comprehensive local verification**: `verify` + `test:e2e` + `lighthouse`                           |
| `audit:security` | `pnpm audit:security` | Scans dependency tree for high and critical CVE security advisories                                  |

---

## Architecture & Conventions

- **Server Components by Default**: Client components (`"use client"`) are restricted to interactive leaves.
- **Strict Typing**: Zero `any` policy. All schemas, props, and API boundaries are strictly typed.
- **Accessibility First**: Automated accessibility checks via `vitest-axe`, `@axe-core/playwright`, and full WCAG 2.1 AA compliance.
- **Mobile First**: All styles and layouts start at mobile viewport and scale progressively.
- **Accessibility & Motion**: Respects `prefers-reduced-motion` across animations.

---

## Continuous Integration & Contributing

We maintain a rigorous CI pipeline and unified branch protection model. Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed guidelines on:

- Branching conventions (`main`, `phase-*`, `feat/*`, `fix/*`)
- Conventional Commit standards and automated pre-commit hooks
- Parallelized CI jobs (`quality`, `security`, `codeql`, `build`, `e2e`, `lighthouse`)
- Unified required status check summary job: **`ci-ok`**
- Branch protection setup commands via GitHub CLI

---

## Legal Review Notice

The Privacy Policy (`/privacy`) and Terms of Service (`/terms`) included in this repository are standard agency templates and require formal legal review and customization by qualified legal counsel in your respective operating jurisdictions (US, UK, and international) prior to commercial production launch. In non-production environments, an advisory banner is rendered at the top of both pages to remind the team of this requirement.
