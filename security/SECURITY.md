# Security, Firewall & SQL Database Architecture Guide

## Why a Browser App Alone Cannot Run SQL or a Firewall
A static HTML/CSS/JS app runs entirely inside each user's browser (`localStorage`). A real **SQL database** and **Web Application Firewall (WAF)** must run on a server/edge platform so attackers cannot bypass them.

## Ready-to-Use Files Added to This Project
- **`database/schema.sql`**: Production-ready PostgreSQL/Supabase schema (`users`, `language_progress`, `aptitude_progress`, `english_progress`, `study_calendar`, `feedback_messages`) with foreign keys, constraints, and indexes.
- **`vercel.json`**: Strict HTTP security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `HSTS`, `Referrer-Policy`, `Permissions-Policy`).
- **`sw.js`**: Offline Service Worker for smooth, fast loading on Android Chrome and desktop browsers.

## Recommended Free Production Setup (Handles 1,000+ Users)
1. **Firewall & Global CDN (DDoS + Bot Protection)**
   - Deploy on **Vercel**, **Netlify**, or **Cloudflare Pages**.
   - Put your domain behind **Cloudflare Free WAF** to enable rate limiting, bot filtering, DDoS protection, and automatic HTTPS.
2. **Real SQL Database & Secure Auth**
   - Create a free project on **Supabase** (PostgreSQL).
   - Run `database/schema.sql` in the SQL Editor.
   - Enable **Row Level Security (RLS)** so each user can only read/write their own rows (`auth.uid() = user_id`).
   - Use Supabase Auth for real Google Sign-In, encrypted password hashing, and Forgot Password emails.
3. **Key Security Rules for Backend APIs**
   - Never concatenate user input into SQL strings (always use parameterized queries).
   - Validate all payloads server-side and enforce rate limits on login/feedback routes.
   - Keep API secrets strictly in server environment variables — never commit keys into frontend JS.
