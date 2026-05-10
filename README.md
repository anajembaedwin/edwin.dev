# edwin.dev — Terminal Portfolio

Personal portfolio for Edwin Anajemba, built to look and feel like a live terminal session. Every page is framed as a shell command and its output.

**Live at:** [edwin.dev](https://edwin.dev)

---

## Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + CSS variables
- **Content:** MDX via `next-mdx-remote`
- **Email:** Resend
- **Font:** JetBrains Mono (self-hosted)
- **Deployment:** Vercel

---

## Features

- Terminal aesthetic — GitHub Dark theme, monospace everything
- Interactive terminal shell — type `ls`, `cd`, `cat`, `help` to navigate
- GitHub integration — live stars and language pulled from the GitHub API
- MDX project write-ups and blog posts
- Expandable work history (`git log` style)
- Contact form backed by Resend
- OG image, sitemap, robots.txt — production-ready

---

## Local Development

```bash
# 1. Clone
git clone https://github.com/anajembaedwin/edwin.dev.git
cd edwin.dev

# 2. Install
npm install

# 3. Set up environment
cp .env.local.example .env.local
# Fill in RESEND_API_KEY and optionally GITHUB_TOKEN

# 4. Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | Yes | For the contact form — get one at [resend.com](https://resend.com) |
| `NEXT_PUBLIC_SITE_URL` | Yes | Your production domain e.g. `https://edwin.dev` |
| `GITHUB_TOKEN` | No | Raises GitHub API rate limit from 60 to 5000 req/hr |

---

## Content

- **Projects** → `content/projects/*.mdx`
- **Blog posts** → `content/blog/*.mdx`
- **Work experience** → `data/experience.json`

---

## Deployment

Push to GitHub and import into [Vercel](https://vercel.com). Set the environment variables in the Vercel dashboard and deploy. No additional configuration needed.
