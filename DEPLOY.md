# Global Deployment Guide — CodeAtlas Hub

This project is a **100% static web app** (HTML + CSS + JS with zero database bottleneck). When hosted on any global CDN below, it easily supports **100+ to 100,000+ concurrent users** over HTTPS with automatic caching.

## Option 1: Vercel (Fastest — ~2 Minutes)
1. Upload this folder to a GitHub repository.
2. Go to https://vercel.com → **Add New Project** → import your repo.
3. Keep framework preset as **Other** (no build command needed).
4. Click **Deploy** — you immediately get a global public `https://...vercel.app` link!

## Option 2: Netlify Drop (No Git Required)
1. Go to https://app.netlify.com/drop
2. Drag and drop this entire project folder.
3. Your live global HTTPS URL is ready in seconds!

## Option 3: GitHub Pages
1. Push this folder to a GitHub repository.
2. Open **Settings → Pages → Build and deployment**.
3. Set Source to **Deploy from a branch** → `main` / `/ (root)` → **Save**.

## Activate Direct Feedback Emails (`jagratijha0095@gmail.com`)
- The feedback form sends messages via **FormSubmit** to `jagratijha0095@gmail.com`.
- After deploying to your public URL, submit **one test feedback** from the live website.
- Check `jagratijha0095@gmail.com` and click the **one-time confirmation link** from FormSubmit. After that, every user feedback message arrives directly in your Gmail inbox!
- Offline users can also click **Open Directly in Email App** (`mailto:` fallback).

## Important Note on Security & Copyright
Pure client-side HTML/CSS/JS runs inside every visitor's browser, so **no website can mathematically make frontend code 100% uncopyable**. This app includes:
- Visible copyright & Terms of Use modal (`© 2026–2027 CodeAtlas Hub`).
- Polite client-side deterrents (right-click & `Ctrl+S` / `Ctrl+U` notice outside inputs/code blocks).
- For stronger enterprise protection (private logins, real Google OAuth, encrypted content, or licensed access), deploy behind a backend API (e.g., Supabase Auth + server-side endpoints).
