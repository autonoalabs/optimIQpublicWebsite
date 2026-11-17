# Git Workflow & Branching Strategy

## 1. Purpose

This repository follows a simple Git branching strategy to maintain code quality, avoid conflicts, and ensure that only approved code reaches the production environment.

All developers must follow this workflow when making changes.

## 2. Branch Structure

We use the following branch structure:

| Branch | Purpose | Who Can Push |
|---|---|---|
| `main` | Production-ready code | Repository Owner only |
| `feature/*` | New features and development tasks | Developers |
| `bugfix/*` | Fixing bugs | Developers |
| `hotfix/*` | Urgent production fixes | Developers |

**Important:** The `main` branch must always contain stable, tested, production-ready code.

## 3. Development Workflow

### Step 1: Get the Latest Code

Before starting any task, update your local `main` branch.

```bash
git switch main
git pull origin main
```

### Step 2: Create a New Branch

Create a separate branch for every feature, bug fix, or task.

For a new feature:

```bash
git switch -c feature/feature-name
```

For a bug fix:

```bash
git switch -c bugfix/bug-description
```

Examples:

```bash
git switch -c feature/user-registration
git switch -c feature/order-management
git switch -c bugfix/payment-calculation
```

### Step 3: Make Changes and Commit

Make your changes and test them locally.

Stage and commit your changes:

```bash
git add .
git commit -m "Add user registration API"
```

Use clear and meaningful commit messages.

Examples:

- `Add user registration API`
- `Fix order calculation issue`
- `Update delivery charge logic`
- `Improve API validation`

### Step 4: Push Your Branch

Push your branch to GitHub:

```bash
git push -u origin feature/feature-name
```

Example:

```bash
git push -u origin feature/user-registration
```

### Step 5: Create a Pull Request

1. Open the repository on GitHub.
2. Click **Compare & pull request**.
3. Set the base branch to `main`.
4. Set the compare branch to your feature or bugfix branch.
5. Add a meaningful title and description.
6. Submit the Pull Request.

**Do not push directly to `main`.**

### Step 6: Code Review and Approval

The repository owner will:

1. Review the code.
2. Check the changes and implementation.
3. Request modifications if required.
4. Approve the Pull Request.
5. Merge the changes into `main`.

Only the repository owner is responsible for merging changes into `main`.

### Step 7: Production Deployment

Production deployment must happen only from the `main` branch.

After a Pull Request is approved and merged:

1. The owner verifies the merged code.
2. The owner initiates the production deployment.
3. The production server is updated from `main`.

Developers must not deploy their feature branches directly to production.

## 4. Hotfix Workflow

For urgent production issues:

1. Create a hotfix branch from the latest `main`.
2. Fix the issue and test it.
3. Push the hotfix branch.
4. Create a Pull Request targeting `main`.
5. The owner reviews and merges it.
6. Deploy the updated `main` branch to production.

Example:

```bash
git switch main
git pull origin main
git switch -c hotfix/payment-failure

# Make changes

git add .
git commit -m "Fix payment failure issue"
git push -u origin hotfix/payment-failure
```

Then create a Pull Request targeting `main`.

## 5. Branch Naming Convention

Use lowercase names and hyphens to separate words.

| Type | Naming Convention | Example |
|---|---|---|
| Feature | `feature/description` | `feature/user-login` |
| Bug Fix | `bugfix/description` | `bugfix/order-status` |
| Hotfix | `hotfix/description` | `hotfix/payment-error` |

Create one branch per task. Avoid working on multiple unrelated tasks in the same branch.

## 6. Important Rules

1. Never push directly to `main`.
2. Never merge your own Pull Request into `main`.
3. Always create a separate branch for each task.
4. Always pull the latest `main` before creating a new branch.
5. Test your changes before creating a Pull Request.
6. Keep Pull Requests focused on one task.
7. Do not commit passwords, API keys, private keys, or other secrets.
8. Do not merge unfinished or untested code.
9. Do not delete another developer's branch without checking with its owner.
10. Production deployment must use the `main` branch only.

## 7. GitHub Repository Permissions

The repository owner must configure the following permissions:

- **Repository Owner:** Admin access.
- **Developers:** Write access.
- Developers can create and push their own branches.
- Developers must submit Pull Requests for changes to `main`.
- Only the repository owner should have permission to merge into `main`.

Configure branch protection or rulesets for `main` wherever supported by the repository hosting platform.

## 8. Quick Reference

| Action | Command |
|---|---|
| Switch to main | `git switch main` |
| Update main | `git pull origin main` |
| Create feature branch | `git switch -c feature/name` |
| Check current branch | `git branch` |
| Check changed files | `git status` |
| Stage changes | `git add .` |
| Commit changes | `git commit -m "Your message"` |
| Push branch | `git push -u origin branch-name` |

---

**Final Rule:** All development work happens on separate branches. All production code must go through a Pull Request, be reviewed by the repository owner, and be merged into `main` before deployment.
