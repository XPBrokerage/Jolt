# Counsel — Deploy Guide

This is your Counsel website, ready to deploy to Vercel.

## What's in this folder

```
counsel-site/
├── index.html          ← Homepage (hero + demos + signup CTA)
├── styles.css          ← Shared styles for the homepage
├── script.js           ← Form submission handler
├── vercel.json         ← Vercel config (clean URLs)
├── browse/
│   └── index.html      ← The founder browsing experience
└── dashboard/
    └── index.html      ← The advisor dashboard experience
```

When deployed, your URLs will be:
- **`yoursite.com/`** — the homepage with signup form
- **`yoursite.com/browse/`** — the founder browsing demo
- **`yoursite.com/dashboard/`** — the advisor dashboard demo

---

## Deploy to Vercel — Easiest Path (5 minutes)

### Option A: Drag and drop (no GitHub needed)

1. Go to **vercel.com** and sign up (free, use Google or email)
2. On your dashboard, click **"Add New..." → "Project"**
3. Look for the **"deploy a template"** section, then scroll down to find **"Browse All Templates"** OR look for an option to **"deploy without a Git repository"**
4. If you don't see a drag-and-drop option (Vercel has been moving things around), use Option B below — it's also fast.
5. Once deployed, Vercel gives you a URL like `counsel-site-xyz.vercel.app`

### Option B: GitHub (recommended — easier to update later)

1. Go to **github.com** and sign up if you don't have an account
2. Create a new repository called `counsel-site` (keep it Public or Private, your choice)
3. Click **"uploading an existing file"** on the new repo page
4. Drag every file and folder from `counsel-site/` into the upload area
5. Click **"Commit changes"**
6. Go to **vercel.com** and sign up using your GitHub account
7. Click **"Add New... → Project"**
8. Find your `counsel-site` repo and click **"Import"**
9. Leave all settings as default and click **"Deploy"**
10. Wait ~30 seconds. You're live.

**Why GitHub is worth the extra 3 minutes:** anytime you (or I) update a file, you push it to GitHub and Vercel auto-deploys. No re-uploading.

### Option C: Vercel CLI (most technical, fastest if you've used a terminal)

```bash
npm install -g vercel
cd counsel-site
vercel
```

Follow the prompts. Done.

---

## Set Up the Form (Important!)

Right now the form has placeholder values. Here's how to make it actually email you signups:

### 1. Sign up for Formspree (3 minutes, free)

1. Go to **formspree.io** and create an account using the email where you want to receive signups
2. Click **"+ New Form"**
3. Name it "Counsel Early Access"
4. They'll give you an endpoint URL like `https://formspree.io/f/xpzgkrvb`
5. **Copy just the ID part** (the `xpzgkrvb` bit)

### 2. Update the homepage

Open `index.html` and find this line (around line 169):

```html
<form id="earlyAccessForm" action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST">
```

Replace `YOUR_FORMSPREE_ID` with your real ID:

```html
<form id="earlyAccessForm" action="https://formspree.io/f/xpzgkrvb" method="POST">
```

### 3. (Optional) Set the fallback email

In `script.js`, change `YOUR_EMAIL@example.com` to your actual email. This is a backup that opens the user's email client if Formspree ever fails — most people will never see it, but it's good insurance.

### 4. Re-deploy

If you used GitHub: just push the updated files. Vercel will redeploy automatically.
If you dragged/dropped: re-upload the updated `index.html` (and `script.js` if you edited it).

### 5. Test it

Submit the form yourself. You should get an email from Formspree within seconds.

---

## (Optional) Custom Domain

Vercel's default `.vercel.app` URL works fine, but a real domain looks more credible:

1. Buy a domain on **Namecheap** or **Cloudflare** (~$12/year). Suggestions: `getcounsel.io`, `joincounsel.com`, `counselboard.com`
2. In Vercel, go to your project → **Settings → Domains**
3. Add your domain. Vercel walks you through the DNS setup.

---

## Need help?

Most issues come from one of:
- Formspree ID still says `YOUR_FORMSPREE_ID` → form won't email you
- File paths broken → make sure the folder structure exactly matches the layout above
- Browser cache showing old version → hard refresh with Cmd/Ctrl+Shift+R

If you get stuck, paste the error or screenshot back to me and I'll help you debug.
