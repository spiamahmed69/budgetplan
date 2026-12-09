# BudgetPlan — BUILD REPORT

- **Workspace:** `~/workspace/budgetplan`
- **Stack:** React 19 + Vite + Tailwind v4, react-router-dom. Bengali-first, Hind Siliguri + Inter. No emoji — inline SVG icons only.
- **Design:** Inspired by the DESIGN/STRUCTURE of adarbepari.com only (deep teal #0F3D3A, cream #FAF6EE, crimson #D92B2B, mustard #E8A317, ticket motifs, outlined counters, carousels). All text, articles, guides and stories are original BudgetPlan writing. No copied text, logo or branding from Adar Bepari.
- **Canonical base (placeholder):** https://budgetplan.vercel.app

## Build result

- `npm run build` — **PASS**
- Sitemap generated: **34 URLs**
- Prerender: **34/34 routes** (missing route = failed build; prerender script exits 1 on any failure)
- `dist/` contains **34 static HTML files** (one per route)

## Routes (34)

`/`, `/bangladesh`, `/bidesh`, `/vromon-kahini`, `/tothyovandar`, `/toolbox`, `/shop`, `/events`, `/hotel`, `/proshnottor`, `/about`, `/contact`, `/privacy-policy`, `/login`, `/bangladesh/coxsbazar`, `/bangladesh/sajek`, `/bangladesh/sundarban`, `/bangladesh/sylhet`, `/bangladesh/bandarban`, `/bangladesh/kuakata`, `/bidesh/darjeeling`, `/bidesh/kashmir`, `/vromon-kahini/napittachora-trail`, `/vromon-kahini/hampta-pass`, `/vromon-kahini/tulian-lake`, `/vromon-kahini/dooars`, `/vromon-kahini/coxsbazar-family`, `/tothyovandar/packing-guide`, `/tothyovandar/budget-travel`, `/tothyovandar/train-ticket-guide`, `/toolbox/currency-converter`, `/toolbox/moon-phase`, `/toolbox/holiday-list`, `/toolbox/phone-directory`

Single source of truth: `src/data/site.js` (ROUTES) drives the router, `public/sitemap.xml` and the prerender list.

## Homepage sections present (all 14, in order)

1. Top utility bar (Bengali + Gregorian date, Hijri labelled আনুমানিক, Login link)
2. Main header (BudgetPlan wordmark, search overlay, shop button, hamburger below 1024px)
3. Mobile menu ("কোথায় যাবেন আজ?" + দ্রুত টুল ticket card)
4. Hero (Unsplash photo, "বাজেটে ঘুরি সারা বিশ্ব", ticket search that navigates to a matching destination)
5. বর্তমানে জনপ্রিয় (working region filter pills, carousel with 01/08 counter + red progress bar)
6. ফিচার্ড গন্তব্য (বিদেশ) — numbered cards ০১, ০২
7. যাত্রার আগে জানুন (feature guide + guide list)
8. ভ্রমণ টুলবক্স (graph-paper bg; phone directory, moon phase, nearby; train/launch/bus, holiday countdown, currency converter)
9. ট্রেইল শপ (product carousel, prices labelled নমুনা মূল্য, in-memory cart only — no checkout/order)
10. একটা ভ্রমণ কাহিনী (story slider 1/5, outlined counter, Prev/Next)
11. আসন্ন ইভেন্ট (countdown chips; dates labelled আনুমানিক)
12. মানচিত্র CTA
13. About block (compass-stamp, "আপনার বিশ্বস্ত ভ্রমণসঙ্গী", "ভ্রমণ কাহিনী পাঠান")
14. Footer (dark green, 3 columns, "© BudgetPlan ২০২৬ · সর্বস্বত্ব সংরক্ষিত")

## Toolbox (client-side, honest labels)

- Currency converter: fixed approximate rates, labelled আনুমানিক — ব্যাংক রেট যাচাই করুন.
- Moon phase: computed approximate illumination, labelled আনুমানিক.
- Holiday list: 2026–2027, labelled আনুমানিক / সরকারি ঘোষণা যাচাই করুন, with countdown.
- Phone directory: well-known public emergency numbers only (999 etc.).
- Train/launch/bus: general guidance + sample timetable labelled নমুনা.

## Honesty rules applied

- No fake reviews, ratings, view/follower counts, or invented stats anywhere.
- No invented exact train fares, hotel phone numbers, or official stats — ranges + "যাচাই করে নিন" / আনুমানিক labels.
- Login page is an honest "শীঘ্রই আসছে" placeholder — no fake auth. Contact form is labelled demo (nothing is sent/stored — no backend).
- Shop prices labelled নমুনা মূল্য; cart is in-memory only.

## Verified

- Raw HTML without JS contains page content: home (hero, all sections) + deep routes `/bangladesh/coxsbazar`, `/vromon-kahini/napittachora-trail`, `/toolbox/currency-converter`, `/login` — checked with grep on `dist/`.
- Local `vite preview` serve: home 200, deep route 200, `/sitemap.xml` 200.
- All 9 breakpoints (320 base, 375, 425, 576, 768, 992, 1024, 1280, 1440, 1920) have media queries in the built CSS; `body { overflow-x: clip; }` guard present.
- `public/robots.txt` + `public/sitemap.xml` (34 URLs) present in `dist/`. `vercel.json` SPA fallback included.

## NOT verified (say plainly)

- **Mobile/tablet widths were NOT visually verified** — the cloud browser cannot resize its viewport and no local browser can start on this VM (per the multi-device inspection skill). Only static checks (breakpoint media queries in built CSS, build + prerender passing, pages returning 200) were done. The user should check 320/375/430/768/1024 widths on a real phone/tablet after deploy.
- **NOT deployed to Vercel and NOT pushed to GitHub** — per instructions, the parent deploys. `dist/` is ready. The site has NOT been seen live on budgetplan.vercel.app yet.
- Unsplash image URLs were chosen from known-stable photo IDs; if any single image fails at runtime it should be swapped for a gradient placeholder.
- Google Search Console verification/sitemap submission not done — needs the user's account.
