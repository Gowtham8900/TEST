# Trunk-Based Development Demo

A simple Node.js app demonstrating trunk-based development with GitHub Actions CI/CD.

---

## Branching Strategy

```
main  ──●──────────────●──────────────●──────── (trunk)
         \            /               /
          feature/    PR merged       feature/
          test-45 ───                 test-46 ──
```

- **`main`** is the trunk. It must always be deployable.
- **Feature branches** are short-lived (hours to 1-2 days max), branched from `main`.
- All changes go through a PR and must pass CI before merging.

---

## Workflow: Day-to-Day Development

### 1. Create a feature branch

```bash
git checkout main
git pull origin main
git checkout -b feature/test-45
```

> Branch naming: `feature/<ticket-id>`, e.g. `feature/test-45`, `fix/login-bug`, `chore/update-deps`

### 2. Make changes, commit often

```bash
git add src/utils.js
git commit -m "feat: add formatMessage helper"
git push origin feature/test-45
```

### 3. Open a Pull Request

```bash
gh pr create --base main --title "feat: add formatMessage helper" --body "Closes #45"
```

CI will automatically run tests on the PR via `.github/workflows/ci.yml`.

### 4. Merge to main (squash merge recommended)

Once approved and CI passes, merge the PR. This triggers auto-deploy to **Dev**.

---

## Environments & Deployment

| Environment | Trigger | Approval Required |
|-------------|---------|-------------------|
| **Dev**     | Auto — every merge to `main` | No |
| **UAT**     | Manual — `Actions > Deploy to UAT > Run workflow` | Yes (configure in repo settings) |
| **Prod**    | Manual — `Actions > Deploy to Production > Run workflow` | Yes (configure in repo settings) |

### Set up GitHub Environments (required)

Go to **Settings > Environments** in your GitHub repo and create three environments:

- `dev` — no protection rules needed
- `uat` — add required reviewers
- `prod` — add required reviewers + optionally a deployment branch rule (only `main`)

### Deploy to UAT

1. Go to **Actions > Deploy to UAT > Run workflow**
2. Optionally enter a specific SHA (defaults to latest `main`)
3. A reviewer approves via the GitHub environment protection gate

### Deploy to Production

1. Go to **Actions > Deploy to Production > Run workflow**
2. Enter the SHA that was deployed to UAT
3. Type `yes` in the `confirmed` field
4. A reviewer approves via the GitHub environment protection gate

---

## Project Structure

```
.
├── src/
│   ├── app.js          # HTTP server
│   └── utils.js        # Utility functions
├── tests/
│   └── app.test.js     # Unit tests (Node built-in test runner)
├── .github/
│   └── workflows/
│       ├── ci.yml          # Runs on every PR to main
│       ├── deploy-dev.yml  # Auto-deploy to dev on merge to main
│       ├── deploy-uat.yml  # Manual deploy to UAT
│       └── deploy-prod.yml # Manual deploy to prod with confirmation
├── package.json
└── README.md
```

---

## Running Locally

```bash
npm test        # Run tests
npm start       # Start server on port 3000
```
