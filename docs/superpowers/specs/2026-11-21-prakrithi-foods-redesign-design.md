# Prakrithi Foods Website Redesign — Design Document

## Intent and why

Prakrithi Foods is a Kerala-based heritage food brand (pickles, masalas, and
other traditional products) currently running on a static Bootstrap HTML site
with ad-hoc inline styling, dead links, copy-paste content errors, and a
plaintext SMTP password committed in a PHP file. The site needs a full visual
and technical rebuild into a modern Next.js/React/TypeScript/Tailwind
application — not a like-for-like HTML-to-JSX port, but a genuine redesign of
visual identity, layout, and UX, while carrying forward every piece of real
content and functionality from the existing site.

This is **not an ecommerce site**. No cart, checkout, or online payment. The
goal is brand identity, storytelling, a well-organized product catalogue, and
converting visitors into inquiries (consumer or business) via contact forms.

## Audiences (in priority order, as described by the client)

1. **New consumers** discovering the brand — want the story, authenticity,
   ingredients, and product range.
2. **Existing customers / brand followers** — want to browse the catalogue,
   discover other products, find recipes/usage instructions.
3. **Business prospects** — distributors, retailers, partners assessing
   credibility, certifications, and manufacturing standards, with a path to
   inquire.

Decision: one shared, consumer-first homepage (not an early audience fork),
with a clearly discoverable path for business prospects (main nav item +
footer link + homepage mention), leading to a dedicated page built from real
existing credibility material (no invented facts).

## Goals

- Preserve all real content and functionality from the existing site.
- A genuinely redesigned visual identity: warm heritage tone, modern
  execution — earthy/spice-inspired palette, restrained traditional accents,
  clean modern grid/typography. Keep the existing logo as-is; everything else
  (palette, type, layout, imagery treatment) is a genuine refresh.
- Fully responsive, mobile-first, accessible (semantic HTML, keyboard nav,
  proper alt text, good contrast).
- Clean Next.js App Router architecture: server components by default,
  client components only where interactivity requires them (mobile menu,
  contact form, recipe image lightbox).
- Production-ready: TypeScript checks, lint, and build must pass.

## Non-goals

- No ecommerce functionality of any kind.
- No new photography/videography commission in this pass (existing assets
  only; see Constraints).
- No multi-language UI (Malayalam content preserved via downloadable PDFs,
  not duplicated in the on-site UI — see Recipes below).
- No CMS/admin UI. Content is structured as typed data files in the
  repository for this iteration; a CMS is out of scope unless requested
  later.

## Anti-goals (would count as failure even if "working")

- Any dropped or silently altered product, price/size detail, or page from
  the current site.
- Any invented marketing claim (e.g., a "Best Seller" badge not backed by
  real data) or invented product description.
- Broken links, placeholder/lorem content, or dead `href="#"` links in the
  shipped site (the current site has several; all must be fixed, not
  reproduced).
- A generic AI-template look — heavy gradients, glassmorphism, excessive
  rounded cards, decorative shapes without purpose.
- A committed secret (SMTP password, API key) anywhere in the new repo.

## Current-state content inventory (audit summary)

Full page-by-page inventory was performed (about-us, pickles, masala, foods,
recipes, recipesold, contact, contact-handler.php) — the key facts that
drive migration:

- **Nav/pages:** Home, Pickles (18 products), Masalas (4 products), Other
  Products / "foods" (4 products), Recipes, About Us, Contact. All must be
  represented in the new IA, plus one new Business/Partners page.
- **Products:** 26 total across 3 categories, each with name, pack size(s),
  and a short description. One product description (Dried Mango) is a
  copy-paste error from Mango Pickle and does not describe the actual
  product — to be replaced with a minimal, honest, non-invented description
  based on the product name/category (client-approved).
- **"Best Seller" badges** are inconsistently/incompletely applied (5 of 18
  pickles, 3 of 4 masalas, 0 of 4 other products) and confirmed by the
  client as leftover template tagging, not a real current claim. Decision
  (client-approved, left to builder's judgment): drop the badge rather than
  carry forward an arbitrary, unsubstantiated subset.
- **Recipes:** `recipes.html` and `recipesold.html` both link to the same 5
  real PDFs in `/pdfs/`; `recipesold.html` is a strict subset (missing the
  marketing image gallery) and is confirmed stale — **drop it**, do not
  migrate. The 5 PDFs themselves are real bilingual (Malayalam + English)
  product-use cards with genuine ingredients, a nutrition-facts table, and
  prep steps, plus an FSSAI license number (11324013000249) and a Vegan
  certification mark that appear **nowhere else on the current site**.
  Decision (client-approved): rebuild these as proper on-site recipe pages
  in English only (ingredients, nutrition facts, steps), using the real
  content from each PDF (not invented), and keep the original PDF linked as
  a download for anyone who wants it/the Malayalam version. The FSSAI
  number and Vegan mark should be surfaced as trust signals on the site
  (About and/or the new Business page), since they're genuine credibility
  assets currently buried in PDFs.
- **Contact info (client-approved as current/correct):**
  address "KARA, PAYYANUR, KANNUR-DIST, KERALA"; phone `04985358545` (to
  become a real `tel:` link — currently plain text); primary public email
  `customercare@prakrithifoods.in` (to become a real `mailto:` link —
  currently `href="#"`; the secondary `prakrithifoods21@gmail.com` found on
  the PDFs is not used as a public contact); the `www.prakrithifoods.in`
  link is malformed (missing protocol) and must be fixed.
- **Contact form:** fields are Name, Email (required), Phone, Message,
  submitted via AJAX to `contact-handler.php`, which sends mail via
  PHPMailer/SMTP with a **plaintext password hardcoded in source**
  (flagged to client; they should rotate that mailbox password regardless
  of this rebuild, independent of this project). The new site replaces
  this entirely: **no email is sent**. Client decision: form submissions
  trigger a **Telegram bot notification** instead. A Next.js API route
  receives the form POST and calls the Telegram Bot API
  (`sendMessage`) using a bot token and chat ID supplied by the client as
  environment variables (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) once
  they create the bot. This is built now, fully wired, pending only those
  two values — no SMTP, no email library, no third-party email provider
  account needed.
- **Social media / WhatsApp:** none currently exist. Client will create
  these soon. Decision: build header/footer with social/WhatsApp link
  slots in the component structure, but keep them hidden/absent until real
  URLs are supplied (no placeholder/dead links at launch).
- **Orphaned assets** (not migrated): `recipesold.html`; unused product
  images `1.png–8.png` (except `7.png`, which is used), `off-01.png`,
  `off-02.png`, `chickenm.jpg`; five stray PDFs inside
  `assets/img/products/` that duplicate (under different names) the real
  files in `/pdfs/` and aren't linked from any page.
- **Images:** the slider hero photo (`slide_new.jpg`, 1920×1078, a real
  product-lineup lifestyle shot with a model) is high quality and reusable
  for large hero treatments. Individual product cutout images are small
  (215×215px) — client-approved approach: design the catalogue/grid at a
  size where these look crisp, and reserve large hero-scale visual moments
  for the high-res lifestyle photo. Better product photography is a
  flagged future improvement, not in scope now.
- **About Us copy** (story, Vision, Mission) is preserved verbatim except
  for obvious typos (e.g. "redy-to-use" → "ready-to-use", "time-tasted" →
  "time-tested", spacing/grammar fixes) — meaning preserved exactly,
  wording only cleaned where it's clearly a typo rather than a style
  choice.

## Decided: how it gets built

- **Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS,
  lucide-react icons, `next/image` for all imagery. No unnecessary
  dependencies — e.g. no form library/state-management library unless a
  concrete need appears during implementation; the contact form is simple
  enough for a plain controlled form + `fetch` to an API route.
- **Project location:** the new app is scaffolded directly in this
  directory (`/Users/jithinramapurath/code/prakruthi/prakrithi`). The
  current HTML/PHP/assets are moved into a `legacy/` subfolder (kept for
  reference, not deleted — source of truth during migration, removable
  later at the client's discretion). A git repository is initialized here
  so the rebuild is version-controlled from the start.
- **Information architecture / routes:**
  - `/` — Home
  - `/pickles`, `/masalas`, `/products` (renamed from "foods" for clarity;
    nav label stays "Other Products") — category catalogue pages
  - `/recipes` — recipe index
  - `/recipes/[slug]` — individual recipe detail pages
  - `/about` — brand story, Vision, Mission, certifications
  - `/business` (nav label "For Business" or similar) — new page for
    distributors/retailers/partners, built from existing credibility
    content (certifications, quality story, product range) plus a
    business-flavored CTA into Contact
  - `/contact` — address, phone, email, map, contact form
- **Contact form:** one form, one inquiry-type selector ("General /
  Product Inquiry" vs "Business / Distributor Inquiry"), POSTing to a
  Next.js API route that forwards the submission to a Telegram chat via
  the Telegram Bot API (`TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` as
  environment variables, never committed). No email sending, no SMTP, no
  email library.
- **Product data:** typed data files (e.g. `data/products.ts`) per
  category, each entry with id, slug, name, image, sizes, description,
  category — single source of truth driving the catalogue pages, so
  category pages are generated from data rather than hand-duplicated
  markup (fixes the current duplicate-`id`/invalid-HTML issues as a
  natural side effect).
- **Visual design system** (builder's call, within the "warm heritage,
  modern execution" direction agreed with the client):
  - Palette: spice-orange and deep-green accents (echoing the existing
    logo/brand), warm cream/off-white backgrounds, charcoal text, a
    turmeric-gold tertiary accent for certification badges/highlights.
  - Typography: a warm, slightly characterful display face for headings
    paired with a clean modern sans for body text, loaded via
    `next/font`.
  - Traditional motifs (if used) are restrained accents, not a dominant
    pattern language.
- **Certifications/trust signals** (ISO 22000, Kerala Agro, FSSAI
  11324013000249, Vegan mark) get a consistent visual treatment and
  appear on Home (brief), About, and the new Business page (prominent).

## Constraints

- No ecommerce (cart/checkout/payment) in any form.
- No content may be silently dropped, shortened, or replaced — only
  corrected where it's an unambiguous error (typos, broken links, the
  Dried Mango copy-paste bug), each such correction noted above as
  client-approved.
- No secrets committed to the repository.
- Must deploy cleanly to a Node-capable host (Vercel assumed).
- Existing logo file must be reused as-is (low resolution accepted for
  now).

## What's left to the builder (next phase: implementation plan)

- Exact Tailwind color tokens / type scale.
- Exact component breakdown and file structure.
- Reading the remaining 4 recipe PDFs in full to extract their real
  ingredients/nutrition/steps content (only 1 of 5 has been read in depth
  during this design phase, confirming the format) — this is scheduled
  implementation work, not an open client question.
- Copy for the new Business/Partners page beyond what already exists on
  the site (assembled from existing approved material only); further
  copy/content questions during implementation go back to the client the
  same way design-phase questions did — there is no separate approval
  process to set up.
- Specific layout/visual comps for Home, a category page, a recipe detail
  page, About, Business, and Contact.

## Deployment and timeline (client-confirmed)

- **No hard launch deadline** — build it right; no external date pressure.
- **Deployment is out of scope for this build phase.** The client will set
  up the Vercel account and `prakrithifoods.in` DNS cutover themselves,
  separately, once the build is ready for review. This phase ends with a
  working local dev environment and a passing production build
  (`next build`), not a live URL.

## Acceptance criteria

- Every current page/section is represented in the new site (with
  `recipesold.html` intentionally excluded, documented here as stale).
- All 26 products appear with correct images, sizes, and corrected
  descriptions.
- Nav: Home, Pickles, Masalas, Other Products, Recipes, About, For
  Business, Contact — all links work, footer mirrors primary nav.
- Contact form submission successfully posts to Telegram in local
  testing once a bot token/chat ID are supplied (production delivery is
  the client's responsibility once they deploy).
- Recipes are readable on-site pages built from real PDF content; original
  PDFs remain linked as downloads.
- No `href="#"`, malformed URLs, or placeholder/lorem content anywhere.
- No committed secrets.
- Responsive and keyboard-navigable at mobile/tablet/desktop breakpoints.
- `tsc`, lint, and `next build` all pass with no errors.
