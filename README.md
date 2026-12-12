# Jaswanth Ram Nagabhyrava: Portfolio

Personal portfolio site for a Data Analyst, built with Next.js, Tailwind CSS and Framer Motion and deployed on Vercel.

**Live:** https://jaswanth-ram-nagabhyrava.vercel.app

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

All site content lives in [`src/utils/constants.js`](src/utils/constants.js):

| Export | Controls |
| --- | --- |
| `PERSONAL_INFO` | Name, title, contact links |
| `HERO` | Headline, subheadline, impact stats |
| `PROJECTS` | Project cards: title, context, approach, impact, metrics, stack, GitHub link, optional screenshot |
| `SKILLS` | Skill groups |
| `EXPERIENCE` | Work history |
| `EDUCATION` | Degrees |

When you add a project, copy the repository URL exactly as GitHub shows it.

The link preview image shown on LinkedIn, Slack and other sites is `src/app/opengraph-image.png` (1200×630).

## Deploy

Pushes to `main` deploy automatically on Vercel.
