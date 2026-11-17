# Git Branching Strategy

## 1. Overview

This repository follows a simple three-level Git branching strategy to keep development organized and production code stable.

### Permanent Branches

| Branch | Purpose | Description |
|---|---|---|
| `main` | Production | Contains stable, production-ready code. Only the repository owner can merge or push. |
| `develop` | Integration | Contains completed features merged through Pull Requests. Used for integration and testing before production. |

### Temporary Branches

Temporary branches are created from `develop` for individual tasks.

| Branch Pattern | Purpose | Example |
|---|---|---|
| `feature/*` | New features | `feature/login-api` |
| `bugfix/*` | Bug fixes | `bugfix/order-api` |

Examples:

```text
main
develop
feature/login-api
feature/payment
bugfix/order-api
feature/delivery
```

## 2. Branching Workflow

### Step 1: Start a New Task

Every developer must create a separate branch from the latest `develop` branch.

```bash
git checkout develop
git pull origin develop

git checkout -b feature/login-api
```

### Step 2: Development

Developers work only on their assigned feature or bugfix branches.

Commit and push changes:

```bash
git add .
git commit -m "feat: implement login API"

git push -u origin feature/login-api
```

### Step 3: Create Pull Request

Once development is completed:

- Create a Pull Request from the feature branch to `develop`.
- Add a meaningful PR title and description.
- Explain the changes made.
- Ensure the code is tested.
- Request a review.

### Step 4: Review and Merge into Develop

- Review the code before merging.
- Check for bugs and conflicts.
- Merge approved PRs into `develop`.
- Use Squash and Merge to maintain clean commit history.
- Delete the feature branch after merging.

### Step 5: Integration Testing

After features are merged into `develop`:

- Test the complete application.
- Verify that existing functionality is not broken.
- Fix integration issues through new bugfix branches.
- Do not move untested code into production.

### Step 6: Production Release

When `develop` is stable and ready for production:

1. Create a Pull Request from `develop` to `main`.
2. Repository owner reviews the changes.
3. Only the repository owner approves and merges the PR.
4. Deploy the application from `main`.

```text
develop → Pull Request → main → Production Deployment
```

## 3. Branch Permission Rules

| Action | Developers | Repository Owner |
|---|---|---|
| Create feature branches | Yes | Yes |
| Push feature branches | Yes | Yes |
| Create PR to develop | Yes | Yes |
| Merge PR into develop | According to review policy | Yes |
| Push directly to develop | No | Yes |
| Create PR to main | Yes | Yes |
| Merge PR into main | No | Yes |
| Push directly to main | No | Yes |
| Production deployment | No | Yes |

## 4. Naming Conventions

Use lowercase names with hyphens.

**Features:**
```text
feature/user-registration
feature/payment-gateway
feature/delivery-api
feature/order-tracking
```

**Bug fixes:**
```text
bugfix/login-validation
bugfix/order-calculation
bugfix/payment-failure
```

## 5. Important Rules

1. Never develop directly on `main`.
2. Never develop directly on `develop`.
3. Always create feature branches from the latest `develop`.
4. Never merge a feature branch directly into `main`.
5. All completed features must go through Pull Requests.
6. Test changes before merging into `develop`.
7. Only the repository owner can merge into `main`.
8. Never force-push to permanent branches.
9. Delete temporary branches after successful merging.
10. Keep Pull Requests focused on one feature or bug fix.

## 6. Quick Workflow Reference

```text
                 main
                  |
             Production
                  |
             (Owner Only)
                  |
               develop
                  |
          Integration Testing
                  |
          -------------------
          |        |        |
       feature  feature   bugfix
       /login   /payment  /orders
          |        |        |
          -------------------
                  |
             Pull Requests
                  |
               develop
```

## 7. Golden Rule

**Developers are responsible for developing and submitting code through Pull Requests. The repository owner is responsible for controlling production releases.**

No untested or unfinished code should ever reach `main`.
