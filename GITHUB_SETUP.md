# GitHub Setup Instructions

**Complete guide to initialize your Futurous-Artifacts repository on GitHub and push all files.**

---

## Prerequisites

✅ **You have:**
- GitHub account (github.com)
- SSH key added to GitHub (via SSH key we provided)
- Git installed locally (`git --version` should work)
- All these files downloaded to your computer

---

## Step 1: Create Repository on GitHub

1. Go to **github.com**
2. Click **"+" → "New repository"** (top right)
3. Fill in:
   - **Repository name:** `Futurous-Artifacts`
   - **Description:** `Strategic templates library for prospective analysis and complexity mapping`
   - **Visibility:** Private (for now) OR Public (if you want to open-source)
   - **Initialize with:** ✅ Check "Add a README file" (we'll replace it)
4. Click **"Create repository"**

---

## Step 2: Prepare Files Locally

Create this folder structure on your computer:

```
Futurous-Artifacts/
├── HUB/
│   └── FUTUROUS_ARTIFACTS_HUB.jsx
├── templates/
│   ├── prospective-analysis/
│   │   ├── PROSPECTIVE_ANALYSIS.jsx
│   │   └── README.md               [Copy TEMPLATE_PROSPECTIVE_README.md here]
│   ├── complexity-dashboard/
│   │   ├── COMPLEXITY_DASHBOARD.jsx
│   │   └── README.md               [Copy TEMPLATE_COMPLEXITY_README.md here]
│   ├── tech-socio-ethical/
│   │   └── README.md               [Create: "Coming soon - v1.0 beta Q3 2026"]
│   └── legacy-framework/
│       └── README.md               [Create: "Coming soon - Roadmap Q2 2026"]
├── docs/
│   ├── GETTING_STARTED.md          [Create: See template below]
│   ├── DESIGN_PHILOSOPHY.md        [Create: See template below]
│   └── CONTRIBUTING.md             [Move CONTRIBUTING.md here]
├── README.md                       [Use the README.md we created]
├── DESIGN_STANDARDS.md
├── VERSIONING.md
├── LICENSE
├── .gitignore
└── package.json
```

---

## Step 3: Terminal Commands

Open Terminal (Mac/Linux) or Git Bash (Windows) and follow these commands:

```bash
# Navigate to your project folder
cd ~/path/to/Futurous-Artifacts

# Initialize Git repository
git init

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin git@github.com:Philippe-Blanchard/Futurous-Artifacts.git

# Configure Git (if first time)
git config user.name "Philippe Blanchard"
git config user.email "Philippe.Blanchard@me.com"

# Add all files to staging
git add .

# Create initial commit
git commit -m "feat(init): Initialize Futurous Artifacts repository

- Add Futurous Artifacts Hub v1.0
- Add Prospective Analysis template v2.1
- Add Complexity Dashboard template v1.2
- Add design standards and documentation
- Configure npm package with metadata"

# Push to GitHub (first time - creates main branch)
git push -u origin main
```

**Expected output on final push:**
```
Enumerating objects: 45, done.
...
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

✅ **Success!** Your repo is now on GitHub.

---

## Step 4: Verify on GitHub

1. Go to **github.com/Philippe-Blanchard/Futurous-Artifacts**
2. You should see:
   - All files listed
   - README.md displayed as landing page
   - Folder structure visible
   - License shown

---

## Step 5: Set Up Branches (Optional but Recommended)

Create a development branch for future work:

```bash
# Create and switch to development branch
git checkout -b develop

# Push develop to GitHub
git push -u origin develop
```

**Then in GitHub:**
1. Go to Settings → Branches
2. Change default branch to `develop` (optional)
3. Add branch protection rule for `main` (require reviews before merge)

---

## Step 6: Future Updates

When you make changes to templates or docs:

```bash
# Check what changed
git status

# Stage changes
git add .

# Commit with meaningful message
git commit -m "feat(templates): Update Prospective Analysis to v2.2

- Improved scenario probability display
- Enhanced mobile responsiveness
- Fixed accessibility issues"

# Push to GitHub
git push origin main
```

---

## Step 7: Collaborate (If Needed)

To allow others to contribute:

1. Go to GitHub repo → Settings → Collaborators
2. Add email addresses of team members
3. Choose permission level (Maintain/Write/Read)

---

## Troubleshooting

### Error: "Permission denied (publickey)"
**Problem:** SSH key not properly set up.

**Solution:**
```bash
# Check if SSH agent is running
ssh -T git@github.com

# Should output: "Hi Philippe-Blanchard! You've successfully authenticated..."

# If error, verify SSH key is added:
ssh-add -l

# If empty, add it:
ssh-add ~/.ssh/id_ed25519
```

---

### Error: "fatal: remote origin already exists"
**Problem:** Repository already initialized.

**Solution:**
```bash
# Remove existing remote
git remote remove origin

# Add new remote
git remote add origin git@github.com:Philippe-Blanchard/Futurous-Artifacts.git
```

---

### Error: "Updates were rejected"
**Problem:** GitHub has a newer version.

**Solution:**
```bash
# Pull latest changes first
git pull origin main

# Then push your changes
git push origin main
```

---

## File Template: GETTING_STARTED.md

Create `docs/GETTING_STARTED.md`:

```markdown
# Getting Started with Futurous Artifacts

## For Claude.ai Users

1. Open Claude (claude.ai)
2. Copy code from a template (e.g., `HUB/FUTUROUS_ARTIFACTS_HUB.jsx`)
3. Paste into Claude chat and ask:
   "Create a [template name] for [your situation]"
4. Claude generates a customized artifact

## For Developers

### Install
```bash
git clone git@github.com:Philippe-Blanchard/Futurous-Artifacts.git
cd Futurous-Artifacts
npm install
```

### Use in React
```javascript
import AnalysePerspective from './templates/prospective-analysis/PROSPECTIVE_ANALYSIS.jsx'

function MyApp() {
  return <AnalysePerspective 
    data={yourData}
    theme="futurous"
  />
}
```

## For Strategic Analysts

1. Read [DESIGN_STANDARDS.md](../DESIGN_STANDARDS.md)
2. Browse [VERSIONING.md](../VERSIONING.md) for release notes
3. Start with Prospective Analysis or Complexity Dashboard
4. Customize to your use case
```

---

## File Template: DESIGN_PHILOSOPHY.md

Create `docs/DESIGN_PHILOSOPHY.md`:

```markdown
# Futurous Design Philosophy

## The Techno-Humanist Approach

All Futurous templates integrate three dimensions:

### 1. Technology
What's technically possible?
- Current state of the art
- Emerging capabilities
- Adoption curves

### 2. Sociology
How do communities interact with technology?
- User adoption patterns
- Equity and access
- Social resistance

### 3. Ethics & Regulation
How does morality and legislation govern technology?
- Legal frameworks
- Ethical boundaries
- Governance models

## Why This Approach?

Technology alone is deterministic. Add sociology and ethics, and you get strategic insight grounded in human and regulatory reality.

## In Our Templates

- **Prospective Analysis:** Explores tech + social + regulatory futures
- **Complexity Dashboard:** Maps stakeholders across all three dimensions
- **Tech-Socio-Ethical Framework:** Explicit 3-pillar assessment
```

---

## Commit Message Convention

For consistency, use this format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat` — New feature/template
- `fix` — Bug fix
- `docs` — Documentation
- `style` — Code style (formatting)
- `refactor` — Code restructure
- `test` — Tests
- `chore` — Maintenance

**Example:**
```
feat(templates): Add Legacy Framework v1.0-beta

Implement Logic-Legacy-Liability assessment framework
for mega-event planning and heritage strategy.

Includes:
- Timeline prospective (T-5 to T+10)
- Stakeholder outcome mapping
- Integrated metrics dashboard

Closes #5
```

---

## Next Steps

Once repo is live:

1. ✅ Share link with stakeholders
2. ✅ Integrate into Futurous website
3. ✅ Create GitHub Discussions for feedback
4. ✅ Set up GitHub Issues for bug tracking
5. ✅ Plan Q3 2026 releases (TSE Framework, Legacy Framework)

---

## Questions?

GitHub documentation: https://docs.github.com
SSH setup help: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

---

**Good luck! 🚀**
