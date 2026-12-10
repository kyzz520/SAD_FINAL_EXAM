# Kyzel Mae – Static Personal Portfolio

A responsive, static personal portfolio built with HTML, CSS, and JavaScript.

## 1. Run locally

1. Extract the ZIP file.
2. Open the extracted `kyzel_static_portfolio` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. To run the project checks, open a terminal and run:

```bash
npm install
npm run check
npm run build
```

The website does not need a database, backend server, or user authentication.

## 2. Personalize before publishing

Search `index.html` and replace:
- `your-email@example.com` with your real email address.
- Project descriptions with your actual completed work and links.
- Education details if any wording or dates need correction.

Only publish contact details and project information you are comfortable sharing publicly.

## 3. Required Git branch structure

Create these exact branches:
- `main` – production branch.
- `develop` – integration/testing branch.
- `dev/kyzel` – your personal development branch (you may use your GitHub username instead).

Recommended workflow:

```bash
git init
git add .
git commit -m "Initial static portfolio"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main

git checkout -b develop
git push -u origin develop

git checkout -b dev/kyzel
git push -u origin dev/kyzel
```

Make your feature changes on `dev/kyzel`, then push them:

```bash
git add .
git commit -m "Build personal portfolio website"
git push -u origin dev/kyzel
```

On GitHub, create a Pull Request:
- Base: `develop`
- Compare: `dev/kyzel`

Wait for CI checks to pass before merging. Promote the tested `develop` branch to `main` using a Pull Request or your instructor's required process.

## 4. GitHub Actions included

### CI – `.github/workflows/ci.yml`
Runs only when:
- A Pull Request targets `develop`.
- A commit is pushed to `develop`.

It checks that the important website files and sections exist, then runs the project's build check.

### CD – `.github/workflows/deploy.yml`
Runs only when code is pushed to `main`. It uses the Vercel CLI to build and deploy the production website.

## 5. Configure Vercel deployment secrets

1. Create a Vercel account and import/connect your GitHub repository.
2. In Vercel, create or open the project and note its Organization ID and Project ID.
3. Create a Vercel access token.
4. In GitHub, open your repository: **Settings → Secrets and variables → Actions → New repository secret**.
5. Add these three secrets exactly:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
6. Ensure the Vercel project uses `main` as its production branch.
7. Merge/push an approved update to `main`. Check the Actions tab for the deployment result and Vercel for the live URL.

Do not put tokens or secret values directly in source code.

## 6. Exam submission checklist

- [ ] Website has meaningful content and responsive layout.
- [ ] GitHub repository is your own.
- [ ] `main`, `develop`, and `dev/your-name` branches exist.
- [ ] Pull Request goes from `dev/your-name` into `develop`.
- [ ] CI runs for PRs targeting `develop` and pushes to `develop`.
- [ ] Deployment workflow runs on pushes to `main`.
- [ ] GitHub Actions checks pass.
- [ ] Vercel website opens using its public URL.
- [ ] Final PDF contains your full name, repository URL, live URL, overview, and CI explanation.

**Important:** The workflows are included as a starting configuration. You still need to connect your own GitHub repository and Vercel project, add the required GitHub secrets, run the workflows, and verify the deployment yourself.
