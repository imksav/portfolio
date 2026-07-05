# Keshav Bhandari — Portfolio Website

Dynamic portfolio built with Next.js (App Router), TypeScript, Prisma + PostgreSQL, NextAuth, and Tailwind CSS.

## What's included — fully built

- **Public site**: Home, About, Projects, Skills, Blog, Resume, Contact — all pulling live from the database
- **Admin panel** at `/admin` (login protected via NextAuth credentials):
  - Projects: full CRUD + image upload
  - Skills: add/delete categories, add/delete skills within them
  - Blog: full CRUD with markdown editor + live preview, Draft/Published status
  - Resume: PDF upload, automatically marks the latest as active
  - Profile/About: edit bio, tagline, contact links; add/delete Experience entries
- **File uploads**: wired to Cloudinary (free tier) for project images, blog covers, and resume PDFs
- **Seed script**: pre-filled with your actual resume content (bio, skills, projects, experience) and creates your admin login

## What you need to install on your computer

1. **Node.js** (v20 or later recommended) — download from nodejs.org. Comes with `npm`.
2. **Git** (to clone/manage the repo) — optional but recommended, download from git-scm.com.
3. A code editor — VS Code recommended.

That's it for local tools — the database and file storage are free cloud services (no local Postgres install needed).

## Accounts you need to create (all free)

1. **A PostgreSQL database** — pick one:
   - Supabase (supabase.com) — easiest, also includes a storage bucket if you want to skip Cloudinary later
   - Neon (neon.tech) — serverless Postgres, generous free tier
   - Railway (railway.app)

   After signing up, create a project/database and copy its connection string (looks like `postgresql://user:password@host:5432/dbname`).

2. **Cloudinary** (cloudinary.com) — free tier, used for image/PDF uploads. After signup, your dashboard shows: Cloud Name, API Key, API Secret.

## Step-by-step local setup

1. **Unzip this project** and open the `portfolio` folder in your terminal/VS Code.

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create your environment file**
   ```bash
   cp .env.example .env
   ```
   Open `.env` and fill in:
   - `DATABASE_URL` — from your Postgres provider (step above)
   - `AUTH_SECRET` — generate one by running:
     ```bash
     npx auth secret
     ```
     (this writes it into `.env` automatically)
   - `ADMIN_EMAIL` — the email you'll use to log into `/admin` (e.g. imksav@gmail.com)
   - `ADMIN_PASSWORD` — choose a real password, this is used once by the seed script to create your account
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — from your Cloudinary dashboard

4. **Generate the Prisma client and create your database tables**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Seed the database** with your resume content and admin login
   ```bash
   npx prisma db seed
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```
   - Public site: http://localhost:3000
   - Admin login: http://localhost:3000/admin/login (use the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set in `.env`)

That's the whole setup. From there, log into `/admin` and you'll see Dashboard, Projects, Skills, Blog Posts, Resume, and Profile/About — all editable, and changes reflect immediately on the public pages.

## Common issues

- **"Can't reach database"** — double check `DATABASE_URL`, and that your Postgres provider's project is active (some free tiers pause after inactivity — just reopen the dashboard to wake it).
- **Upload fails** — check your three `CLOUDINARY_*` values are correct and have no extra spaces/quotes.
- **Login fails** — make sure you ran `npx prisma db seed` after setting `ADMIN_EMAIL`/`ADMIN_PASSWORD` in `.env` (the seed script is what creates the account).
- If you change `ADMIN_EMAIL`/`ADMIN_PASSWORD` later, re-run `npx prisma db seed` — it uses `upsert`, so it's safe to run again, it'll just update or skip if the user already exists.

## Deploying later (once you decide on hosting)

- **Vercel** pairs easiest with Next.js: push this to a GitHub repo, import it in Vercel, add the same `.env` variables in the Vercel dashboard, deploy.
- Your Supabase/Neon/Railway Postgres database works as-is for production — no separate setup needed.

## Suggested next steps for content

- Your resume currently lists 2 GitHub projects, both full-stack/mobile. Since you're targeting Data Analyst roles, consider adding a dedicated data project (a Power BI dashboard, a Python/Pandas analysis notebook, etc.) through the admin panel once you've built one.
- Write 1–2 blog posts about projects or things you're learning — recruiters and hiring managers do look at these, and it's a low-effort way to show ongoing growth.
