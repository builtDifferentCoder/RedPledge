# Contributing to RedPledge

Thank you for contributing to RedPledge! This guide outlines our engineering workflow, branching strategy, pull request protocol, quality gates, and branch protection configuration.

---

## 1. Branching Strategy

- **`main`**: The primary branch representing production-ready code. Commits should never be pushed directly to `main`.
- **Feature & Phase Branches**:
  - `phase-*-<description>`: Used for phase-based architectural delivery (e.g., `phase-10-ci-hardening`).
  - `feat/<feature-name>`: Used for discrete feature implementations (e.g., `feat/leads-intake`).
  - `fix/<bug-name>`: Used for defect remediation and bug fixes (e.g., `fix/cal-embed-focus`).

Always branch off the latest commit on `main`:

```bash
git checkout main
git pull origin main
git checkout -b feat/your-feature-name
```

---

## 2. Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) standard. All commit messages should be prefixed with a clear type and scope:

- `feat:` A new user-facing feature or architecture capability
- `fix:` A bug fix or defect correction
- `test:` Adding or updating unit, integration, or end-to-end tests
- `refactor:` Code refactoring that neither fixes a bug nor adds a feature
- `perf:` Performance optimizations
- `chore:` Maintenance, build tooling, or dependency updates
- `docs:` Documentation improvements

**Example**:

```bash
git commit -m "feat(ci): add codeql analysis and ci-ok summary gate"
```

Our Git pre-commit hooks (managed by Husky and lint-staged) automatically format code and check for lint errors before commits are created.

---

## 3. Local Verification Protocol

Before opening a pull request or pushing changes, ensure your code passes local verification gates:

### Standard Verification

Runs formatting checks, ESLint, TypeScript compilation, asset audit, unit tests, and production build:

```bash
pnpm verify
```

### Full Verification

Runs the complete battery including End-to-End browser tests (Playwright) and Lighthouse CI audits (desktop & mobile performance, accessibility, SEO, best practices):

```bash
pnpm verify:full
```

### Security Audit

Scans installed dependencies for high or critical CVE advisories:

```bash
pnpm audit:security
```

---

## 4. Pull Request Workflow

1. **Push Branch**:

   ```bash
   git push -u origin feat/your-feature-name
   ```

2. **Open Pull Request**:
   Use GitHub CLI or the GitHub web UI to open a pull request targeting `main`:

   ```bash
   gh pr create --base main --head feat/your-feature-name --title "feat(scope): description"
   ```

3. **Automated CI Gates**:
   Every pull request triggers the CI workflow (`.github/workflows/ci.yml`) comprising parallelized jobs:
   - **Quality Checks**: Prettier formatting, ESLint 9, strict TypeScript, asset check, Vitest unit suite.
   - **Security Audits**: Gitleaks secret scanner, pnpm vulnerability audit, GitHub Dependency Review.
   - **CodeQL Analysis**: Deep semantic static security analysis for JavaScript and TypeScript.
   - **Build Application**: Production Next.js build with cache verification.
   - **End-to-End Tests**: Cross-browser Chromium and mobile viewport Playwright suites.
   - **Lighthouse CI**: Audits performance ($\ge 0.90$), accessibility ($\ge 0.95$), best practices ($\ge 0.95$), SEO ($\ge 0.95$), and Core Web Vitals budgets (LCP, CLS, JS weight).
   - **`ci-ok`**: Summary gate depending on all upstream jobs. Fails if any job is red or canceled.

4. **Code Review & Merge**:
   - Automated review is provided by CodeRabbit.
   - Once `ci-ok` passes and approval is granted, squash-merge into `main`.

---

## 5. Branch Protection Configuration (`ci-ok`)

To protect `main` so that only pull requests passing the unified `ci-ok` summary job can be merged, apply branch protection using the GitHub CLI:

### Setting Branch Protection with GitHub CLI

```bash
gh api --method PUT /repos/:owner/:repo/branches/main/protection \
  -H "Accept: application/vnd.github+json" \
  -F "required_status_checks[strict]=true" \
  -F "required_status_checks[contexts][]=ci-ok" \
  -F "enforce_admins=false" \
  -F "required_pull_request_reviews[dismiss_stale_reviews]=true" \
  -F "required_pull_request_reviews[require_code_owner_reviews]=false" \
  -F "required_pull_request_reviews[required_approving_review_count]=1" \
  -F "restrictions=null"
```

### Verifying Branch Protection Status

```bash
gh api /repos/:owner/:repo/branches/main/protection/required_status_checks
```
