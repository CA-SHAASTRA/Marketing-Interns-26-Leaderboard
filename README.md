# 🏆 SHAASTRA-26 MARKETING INTERNS — Leaderboard

A visually appealing, static leaderboard hosted on GitHub Pages with admin-only editing capabilities.

## Features

- **Two-column leaderboard**: Name and Total Points
- **Password-protected admin panel**: Add, Edit, and Delete participants
- **Manual JSON export**: Download `data.json` to commit to GitHub
- **Responsive design**: Works on desktop and mobile
- **Sorting options**: By points (high/low) or alphabetically

## Files

| File | Description |
|------|-------------|
| `index.html` | Main leaderboard page |
| `styles.css` | Visual styling (dark gradient theme) |
| `app.js` | Application logic and admin features |
| `data.json` | Participant data (commit this to update the leaderboard) |

## How to Use

### 1. Deploy to GitHub Pages

1. Push files to the repository (see commands below)
2. Go to **Settings** → **Pages**
3. Set **Source** to `main` branch and `/ (root)` folder
4. Click **Save** — your site will be live at `https://ca-shaastra.github.io/Marketing-Interns-26-Leaderboard/`

**Repository:** https://github.com/CA-SHAASTRA/Marketing-Interns-26-Leaderboard

### 2. Admin Access

1. Click **🔐 Admin Login** on the leaderboard
2. Enter the admin password (default: `shaastra2026`)
3. Use the admin panel to Add/Edit/Delete participants

### 3. Save Changes to GitHub

After editing:
1. Click **⬇ Download JSON** to get the updated `data.json`
2. Replace the old `data.json` in your repository
3. Commit and push:

```bash
git add data.json
git commit -m "Update leaderboard"
git push origin main
```

The live site will update automatically!

## Change Admin Password

Edit `app.js` and change this line:

```javascript
const ADMIN_PASSWORD = 'shaastra2026';  // ← Change this
```

## Quick Start (Local Testing)

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Then open http://localhost:8000
```

## Security Note

This uses client-side password checking for simplicity. For stronger security, consider:
- Using GitHub repository permissions (only collaborators can push `data.json`)
- Implementing a backend with proper authentication

---

Made for SHAASTRA-26 Marketing Interns 🚀
