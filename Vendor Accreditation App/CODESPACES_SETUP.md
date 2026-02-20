# GitHub Codespaces Setup Guide

## Quick Start with GitHub Codespaces

This project is configured to run in **GitHub Codespaces** - a cloud-based development environment with everything pre-installed.

### Steps:

#### 1. Push to GitHub (if not already there)
```bash
git add .
git commit -m "Add dev container configuration"
git push origin main
```

#### 2. Create Codespace
1. Go to your GitHub repository
2. Click the green **"Code"** button
3. Select **"Codespaces"** tab
4. Click **"Create codespace on main"**
5. Wait for the environment to build (2-3 minutes)

#### 3. VS Code Opens in Browser
- Everything is pre-installed (Node.js, Docker, PostgreSQL)
- Terminal opens at the bottom
- You can start coding immediately!

#### 4. Start Development Servers
In the VS Code terminal:

**Option A: Run with Docker Compose**
```bash
npm run dev
```
- Frontend: http://localhost:3000
- API: http://localhost:3001
- Database: PostgreSQL on port 5432

**Option B: Run Locally (separate terminals)**

Terminal 1 - Start API:
```bash
npm run dev:api
```

Terminal 2 - Start Frontend:
```bash
npm run dev:web
```

### What Gets Installed Automatically

When you create the codespace, these happen automatically:
- ✅ Node.js 18+
- ✅ Docker & Docker Compose
- ✅ PostgreSQL database (running in background)
- ✅ npm dependencies (`npm install`)
- ✅ Prisma setup (`npm run prisma:generate`)
- ✅ VS Code extensions (Prettier, ESLint, Prisma, Docker, etc.)

### Useful Codespaces Features

**See all your codespaces:**
```
https://github.com/codespaces
```

**Stop/Resume a codespace** (to save compute hours):
- Go to https://github.com/codespaces
- Click the three dots on your codespace
- Select "Stop codespace" or "Resume"

**Delete a codespace:**
- Same as above, select "Delete"

### Free Tier Details

GitHub Codespaces free tier includes:
- **120 core-hours/month** (plenty for development!)
- **15GB storage/month** (for repositories)

### Need Help?

If something doesn't work:
1. Stop the codespace: Right-click in codespaces list → "Stop"
2. Delete it: Right-click → "Delete"
3. Create a new one - it will rebuild from scratch

---

**You're all set!** 🎉 Start coding in the cloud with no local setup needed.
