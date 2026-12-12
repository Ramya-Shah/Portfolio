# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring engineers for engineering roles: AI agents, forward deployed engineering, backend, distributed systems and AI infrastructure. They arrive from a resume, LinkedIn or an application link, usually skim on a laptop between other candidates, and decide whether Ramya is worth an interview. Engineers who look closer open the live demos and GitHub repos.

## Product Purpose

Ramya Shah's personal portfolio. It shows that he builds and ships working systems: what he built, how it performs, and where to see it running. Success is a recruiter reaching a confident "interview him" in under a minute, and an engineer finding a live demo or repo to verify it.

## Positioning

Forward Deployed Engineer (AI Agents) at Prodigal, building voice and text AI agents for lending and collections (joining December 2026). Before that: Business Analyst at Meesho (2026) and Founding Software Engineer at a digital marketing startup (2025). The difference is evidence: most projects are live and linked, with measured numbers from load tests and real data.

- Prodigal start date is 28 Dec 2026, or 21 Dec if HR confirms. The GitHub profile README already shows Prodigal (12 Dec 2026).
- The Meesho title is Business Analyst. Never present it as software engineering employment, and never present project metrics as Meesho production numbers.
- Show the startup as "Digital Marketing Startup", without its name.

## Pending Content Update

The live site still shows Meesho as the current job (role line in `app/components/BentoDashboard.tsx`, bio in `app/utils/whoAmIData.ts`, `app/utils/experienceData.ts`), names the startup "Markit Solutions LLP" in `experienceData.ts`, and shows DSA as "500+ (250+ LeetCode)" in `app/utils/educationList.ts`; the master profile now says 1,000+ and 500+. The structured data in `app/site.ts` has `worksFor: Meesho` with `jobTitle: Software Engineer`, which breaks the Meesho title rule. Ramya chose to leave the site as is for now (12 Dec 2026); update all of these together, with his approval on the new copy.

## Operating Context

Visited from resumes, LinkedIn and job applications. Next.js 14 app router site (Tailwind, NextUI, framer-motion) deployed on Vercel from GitHub `Ramya-Shah/Portfolio`, branch `main`, at https://ramya.is-a.dev (`ramya-umber.vercel.app` 308-redirects there). Pages: About (home), Projects (filterable catalog), Contact (form posting to `/api/contact`). Current redesign scope: the home page.

## Capabilities and Constraints

- Content lives in `app/utils` (projectList, experienceData, educationList, whoAmIData, contactData) and in page components.
- All current wording is binding: headings, bio, project and experience text stay as written. Ask before changing any copy.
- Facts must match the master profile (`D:\Download\planner\resume\Ramya_Shah_Master_Profile.md`; the repo's `Ramya_Shah_Updated_Profile.md` is an older copy): CPI is 8.6; no invented users, metrics or claims.
- SEO settings (page titles, descriptions, canonical URLs, Person structured data) live in `app/site.ts`; the share image is `app/opengraph-image.tsx`. Each new page exports metadata through `pageMetadata()`.
- `public/googleaf951d4f335e033e.html` is the Google Search Console verification file. Never delete it.
- The home page shows the intro first, then both projects and experience.

## Brand Commitments

- Name: Ramya Shah. The site currently introduces him as Software Engineer; the new title is Forward Deployed Engineer (AI Agents) at Prodigal. Ask Ramya which one the site should lead with when the content update happens.
- Must read as professional and easy to skim; plain or template-looking is a failure.
- Rejected by the user (do not repeat): a dark green-black editorial look; playful laptop-sticker styling; a cluttered drum-machine look; an engineering-drawing look (drafting grid, zone letters, title blocks), which was scrapped as ugly. The robot illustration (`public/profile.jpg`) was removed as unprofessional; there is no real photo.
- Liked by the user: the component-datasheet direction (precise, measured, professional) and the earlier blue-on-white redesign on branch `redesign-cobalt`.

## Evidence on Hand

- Project screenshots in `public/` and live links and repos in `app/utils/projectList.tsx`.
- No testimonials, client logos, press or photo of Ramya exist; do not add any.

## Product Principles

- Proof over adjectives: lead with what runs and what it measured.
- Let a recruiter skim: role, strongest projects, experience and contact reachable fast.
- Every claim traceable to a live demo, repo or the master profile.
