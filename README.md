# Portfolio · Dimitrije Stasic

Live at **[dimitrijestasic.com](https://dimitrijestasic.com)**.

A fast, type-and-content-driven personal site. Single-scroll home, long-form
case studies for Box Optimizer, DormSy, and Dr Anamneza, and a résumé page.
Built with Next.js (App Router), Tailwind CSS v4, and MDX. No CMS, no database; all copy lives in typed files under
`/content`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm run start      # serve the production build
npx tsc --noEmit   # type check
```

Requires Node 20+ (Node 24 LTS recommended, matching Vercel).

## Where to edit content

All copy is separated from components. You can change everything below without
touching JSX.

| File | What it controls |
| --- | --- |
| `content/site.ts` | Name, positioning line, location, email, GitHub/LinkedIn URLs, résumé paths. Feeds the hero, footer, résumé, metadata, and OG image. |
| `content/projects.ts` | Every project card. `/projects` lists them all; `homeSlugs` picks the three shown on the home page. |
| `content/experience.ts` | Roles at Mayo Clinic and SkyIT. Dates are real; bullets are placeholders. |
| `content/about.ts` | The short About paragraphs. |
| `content/resume.ts` | The `/resume` page. Mirrors `public/resume.pdf` word for word. |
| `content/box-optimizer.mdx` | The Box Optimizer case study (HackNorse 2026 winner), built from the same components. |
| `content/dormsy.mdx` | The full DormSy case study. Prose is Markdown; the boxed sections are React components imported at the top of the file. |
| `content/dr-anamneza.mdx` | The Dr Anamneza case study, built from the same components plus `PhoneScreens` for the mobile screenshots. |

**Screenshots:** drop image files into `public/screenshots/`, then point
`ScreenshotSlot` at them (or swap it for `next/image`). Until then, slots render
as labelled placeholder frames. Mobile apps use portrait screenshots instead:
set `phoneScreens` on the project in `content/projects.ts` for the card cover,
and use `PhoneScreens` in the case study. Both wrap each shot in a `PhoneFrame`.

**Résumé:** `public/resume.pdf` is the download. `/resume` renders the same
document as HTML from `content/resume.ts`, a word-for-word transcription of
that PDF. It is separate from `content/experience.ts` on purpose, because the
home page uses longer bullets than the PDF. Whenever you replace the PDF, update
`content/resume.ts` in the same change so the page and the download never
drift apart. The web version leaves out the phone number and the "Portfolio"
link; the PDF keeps both.

The page is styled as a white sheet set in Latin Modern Roman, the font the
LaTeX PDF uses. The font files live in `src/app/resume/fonts/`: CTAN's OpenType
release (GUST Font License), subset to Latin with fontTools and renamed, about
84KB for all four. Only `/resume` loads them.

## Design system

- **Type:** Fraunces (display) + Inter (body), self-hosted via `next/font`.
- **Color:** off-white background, near-black ink, one burnt-orange accent.
- **Tokens:** defined once in `src/app/globals.css` under `@theme` (Tailwind v4
  is CSS-first, so there is no `tailwind.config`). Spacing sticks to the
  4 / 8 / 16 / 24 / 48 / 96 scale.
- Custom case-study components live in `src/components/mdx/`; site components in
  `src/components/site/`.

## TODO checklist (fill these before publishing)

Search the codebase for `TODO(dimi)` to jump to each. Grouped by file:

**`content/site.ts`**
- [x] Set your real GitHub URL.
- [x] Set your real LinkedIn URL.

**`content/experience.ts`**
- [x] Real roles and bullets (Mayo Clinic, Jaka Lounge, WEBX).
- [x] SkyIT: Backend Developer Intern (Jun – Aug 2026) and Backend Team Lead
      Intern (Aug – Oct 2026), real bullets and dates from the résumé.

**`content/projects.ts`**
- [x] Real projects: DormSy (featured), Impostor League, Clinic Management.
- [x] DormSy live URL added (getdormsy.com).
- [x] TipLiga added and featured on the home page in place of Impostor League
      (live + repo, leaderboard screenshot).
- [ ] Add DormSy's repo URL if the repository is public.
- [ ] Optional: add a live/demo and repo link for Clinic Management Web App.
- [x] DormSy screenshot added (`public/screenshots/dormsy-home.png`).

**`content/about.ts`**
- [x] Personal detail added (basketball at Luther College).

**`content/dormsy.mdx`**
- [x] QuickFacts timeline set (March – April 2026).
- [x] QuickFacts live link added (getdormsy.com).
- [x] The problem: how Luther students currently handle move-out.
- [x] Architecture: three decisions written (why / tradeoff / reconsider).
- [x] What's next: three real directions.
- [ ] QuickFacts: add the repo link if the repository is public (optional).
- [ ] Problems: link each bug to a real file/commit if the repo is public
      (add a `source={{ href, label }}` prop to `ProblemFix`) (optional).
- [x] Case-study screenshot added (DormSy landing page).

**`content/dr-anamneza.mdx`**
- [x] Project card (status "In development"), case study, share card, and
      sitemap entry added; featured on the home page in place of Clinic
      Management.
- [x] Phone screenshots added (home, vault, document, medications, paywall).
- [ ] Problems: describe what the iCloud build failure actually looked like
      (1–2 sentences, replaces the Problem part of that entry).
- [ ] Optional: add a screenshot of the pre-visit brief. It needs an account
      with an active trial, since the brief is locked once the trial ends.

**`content/box-optimizer.mdx`**
- [x] Project card with winner badge, case study, screenshots, share card, and
      sitemap entry added; featured on the home page in place of TipLiga.
- [ ] My role: what you worked on and what Ahmed worked on (2–3 sentences),
      then update `role` in QuickFacts to match.
- [ ] Optional: add a hero icon (`public/icons/box-optimizer.png`) to replace
      the "BO" tile.

**`content/skills.ts`**
- [x] Education (B.A. Computer Science, 2023–2027) and Technical Skills from the résumé.

**Assets**
- [x] Replace `public/resume.pdf` with your real résumé.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, **Add New → Project** and import the repo. Framework preset
   (Next.js) and build settings are detected automatically.
3. Add an environment variable so metadata, the sitemap, robots, and the OG
   image use absolute production URLs:

   ```
   NEXT_PUBLIC_SITE_URL = https://dimitrijestasic.com
   ```

   (Without it, these fall back to `http://localhost:3000`.) It is inlined at
   build time, so changing it requires a redeploy.
4. Deploy.

### Custom domain

Production runs on `dimitrijestasic.com`, registered at Cloudflare with DNS
hosted there. Vercel serves the apex and issues both certificates.

| Host | Record | Value | Cloudflare proxy |
| --- | --- | --- | --- |
| `@` | `A` | `216.198.79.1` | DNS only |
| `www` | `CNAME` | `portfolio-tau-sage-31.vercel.app` | DNS only |

In Vercel → **Settings → Domains**, the apex is the primary domain and `www`
is set to redirect to it with a 308, so canonical tags, sitemap entries, and
the generated OG images all resolve without a hop.

Both DNS records must stay **DNS only** (grey cloud). Proxying Cloudflare in
front of Vercel breaks certificate renewal, and pairing it with a Cloudflare
redirect rule produces an apex ↔ www redirect loop.
