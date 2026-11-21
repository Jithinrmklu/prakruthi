# Prakrithi Foods Website Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild prakrithifoods.in from static Bootstrap HTML into a modern, accessible, mobile-first Next.js/TypeScript/Tailwind site, preserving all real content (26 products, 5 recipes, brand story, contact info) while fixing every known content/link defect and adding a new Business/Partners page and Telegram-based contact notifications.

**Architecture:** Next.js App Router, server components by default, client components only for the mobile nav, contact form, and recipe image lightbox. All product/recipe content lives in typed data files (`data/*.ts`), so category and recipe pages are generated from data rather than hand-duplicated markup. A single `lib/telegram.ts` helper and one API route replace the old PHP mailer.

**Tech Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react · next/font (Google Fonts) · Vitest + @testing-library/react for tests. No email library, no form-state library, no CMS — per the spec's "no unnecessary dependencies" constraint.

**Spec:** `docs/superpowers/specs/2026-11-21-prakrithi-foods-redesign-design.md`

## Global Constraints

- No ecommerce functionality (no cart, checkout, payment) anywhere in the app.
- No content silently dropped, shortened, or replaced — only the specific, client-approved corrections listed in the spec (Dried Mango description, Best Seller badge removal, typo fixes, broken-link fixes).
- No invented marketing claims or placeholder/lorem copy anywhere in shipped pages.
- No secrets committed to the repo; `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` are read from environment variables only, with a `.env.example` documenting the names.
- All 26 products (18 pickles, 4 masalas, 4 other products) must appear with correct images, sizes, and descriptions.
- `recipesold.html` and the orphaned assets listed in the spec are excluded, not migrated.
- Existing logo file is reused as-is.
- `tsc --noEmit`, `next lint`, and `next build` must all pass with zero errors before the plan is considered done.
- Deployment (Vercel project, DNS cutover) is explicitly out of scope for this plan.

## Review Focus

- A form submission when `TELEGRAM_BOT_TOKEN`/`TELEGRAM_CHAT_ID` are missing or Telegram's API errors must return a clean error response, not an unhandled server crash — covered in Task 15 (`sendTelegramMessage` error path) and Task 16 (API route 500 handling).
- Recipe content must come from the real PDFs, not placeholders — covered in Task 10's data-integrity test, which asserts non-empty ingredients/steps and rejects known placeholder markers.
- Visiting a recipe slug that doesn't exist (`/recipes/not-a-real-recipe`) must render a proper 404, not throw — covered in Task 12.
- The footer/header must never render a social/WhatsApp link when no URL is configured, since none exist yet and dead links are an explicit anti-goal — covered in Task 5 (footer) and Task 4 (header).
- A contact message containing special characters (quotes, Markdown-significant characters like `_`, `*`, backticks, emoji) must reach Telegram intact without breaking the API call — covered in Task 16, by sending in plain text mode (no `parse_mode`) and testing with such a payload.

---

## File Structure

```
legacy/                          # archived original HTML/PHP/assets (reference only)
app/
  layout.tsx                     # root layout: fonts, SiteHeader, SiteFooter
  globals.css                    # Tailwind v4 import + @theme design tokens
  page.tsx                       # Home
  about/page.tsx
  business/page.tsx
  contact/page.tsx
  pickles/page.tsx
  masalas/page.tsx
  products/page.tsx              # "Other Products"
  recipes/
    page.tsx                     # recipe index
    [slug]/page.tsx               # recipe detail
  api/
    contact/route.ts              # POST handler -> Telegram
components/
  layout/
    SiteHeader.tsx
    MobileNav.tsx                 # "use client"
    SiteFooter.tsx
  ui/
    Button.tsx
    CertificationBadge.tsx
    SectionHeading.tsx
    Breadcrumbs.tsx
  products/
    ProductCard.tsx
    ProductGrid.tsx
    CategoryPageTemplate.tsx
  recipes/
    RecipeCard.tsx
    RecipeDetail.tsx
  contact/
    ContactForm.tsx               # "use client"
  home/
    Hero.tsx
    BrandStory.tsx
    WhyPrakrithi.tsx
    FeaturedProducts.tsx
    CertificationStrip.tsx
    BusinessCta.tsx
data/
  products.ts
  recipes.ts
  certifications.ts
  site-config.ts                  # nav items, contact info, social link slots
lib/
  telegram.ts
  validation.ts
types/
  product.ts
  recipe.ts
public/
  images/...                      # migrated from legacy/assets/img
  favicons...
.env.example
```

---

## Task 1: Project scaffold, legacy archive, and tooling

**Files:**
- Create: `legacy/` (moved content), Next.js scaffold (`app/`, `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`)
- Create: `vitest.config.ts`, `vitest.setup.ts`
- Create: `.env.example`
- Create: `.gitignore` (Next.js default + `.env*.local`)

**Interfaces:**
- Produces: a working `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm test` script set that every later task relies on.

- [ ] **Step 1: Move all existing site files into `legacy/`**

Move `about-us.html`, `contact.html`, `contact-handler.php`, `foods.html`, `index.html`, `masala.html`, `pickles.html`, `recipes.html`, `recipesold.html`, `error_log`, `assets/`, `libs/`, `pdfs/` into a new `legacy/` directory. Leave `docs/` where it is.

- [ ] **Step 2: Initialize git**

```bash
git init
git add -A
git commit -m "chore: archive legacy static site"
```

- [ ] **Step 3: Scaffold Next.js in place**

Run `npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"` (answer "no" to any prompt that would overwrite `legacy/` or `docs/`). Confirm `app/page.tsx`, `tailwind` v4 setup in `globals.css`, and `tsconfig.json` with `"@/*": ["./*"]` exist.

- [ ] **Step 4: Add Vitest + Testing Library**

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @vitejs/plugin-react
```

Create `vitest.config.ts` (jsdom environment, `@` alias matching tsconfig, setup file `vitest.setup.ts`) and `vitest.setup.ts` (`import '@testing-library/jest-dom'`). Add to `package.json`: `"test": "vitest run"`, `"test:watch": "vitest"`, `"typecheck": "tsc --noEmit"`.

- [ ] **Step 5: Add `.env.example`**

```
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

- [ ] **Step 6: Verify tooling**

Run: `npm run build && npm run lint && npm run typecheck && npm test`
Expected: all pass (build produces the default Next.js starter page; no tests exist yet so `npm test` reports "no test files found" — acceptable at this step only).

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js app with TypeScript, Tailwind v4, Vitest"
```

---

## Task 2: Design tokens, fonts, and root layout shell

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Create: `types/product.ts`, `types/recipe.ts`

**Interfaces:**
- Produces: Tailwind theme tokens (`--color-spice`, `--color-leaf`, `--color-turmeric`, `--color-cream`, `--color-charcoal`, font variables `--font-display`, `--font-body`) usable as Tailwind utility classes (`bg-cream`, `text-charcoal`, `font-display`, etc.) in every later component task.
- Produces: `Product` type (`{ id: string; slug: string; name: string; category: 'pickles' | 'masalas' | 'products'; image: string; sizes: string[]; description: string }`) and `Recipe` type (`{ slug: string; title: string; ingredients: string[]; nutrition: { label: string; value: string }[]; steps: string[]; sourcePdf: string }`) in `types/`, consumed by Tasks 7, 8, 10, 11, 12.

- [ ] **Step 1: Define `types/product.ts` and `types/recipe.ts`**

```ts
// types/product.ts
export type ProductCategory = 'pickles' | 'masalas' | 'products';
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  image: string;
  sizes: string[];
  description: string;
}
```

```ts
// types/recipe.ts
export interface NutritionFact { label: string; value: string; }
export interface Recipe {
  slug: string;
  title: string;
  usedWithProductSlug: string;
  ingredients: string[];
  nutrition: NutritionFact[];
  steps: string[];
  sourcePdf: string;
}
```

- [ ] **Step 2: Add Tailwind v4 theme tokens to `app/globals.css`**

In the `@theme` block, define the spice-orange/deep-green/turmeric/cream/charcoal palette and two font-family variables bound to `next/font` variables. Exact hex values are the builder's call within the spec's "warm heritage, modern" direction.

- [ ] **Step 3: Load fonts via `next/font/google` in `app/layout.tsx`**

Use `Fraunces` (display, headings) and `Inter` (body), each with a CSS variable (`--font-display`, `--font-body`) applied to `<html>` or `<body>` className, consumed by the `@theme` font-family tokens from Step 2.

- [ ] **Step 4: Verify**

Run: `npm run build`
Expected: builds successfully with no font-loading or Tailwind errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: design tokens, fonts, and shared types"
```

---

## Task 3: Site config (nav, contact info, certifications, social slots)

**Files:**
- Create: `data/site-config.ts`
- Create: `data/certifications.ts`
- Test: `data/site-config.test.ts`

**Interfaces:**
- Produces: `siteConfig.nav: { label: string; href: string }[]`, `siteConfig.contact: { address: string; phone: string; phoneHref: string; email: string; emailHref: string; mapEmbedUrl: string }`, `siteConfig.social: { label: string; href: string; icon: 'instagram' | 'facebook' | 'whatsapp' }[]` (empty array for now), consumed by Tasks 4, 5, 13.
- Produces: `certifications: { id: string; name: string; detail: string }[]` (ISO 22000, Kerala Agro, FSSAI 11324013000249, Vegan), consumed by Tasks 6, 13, 14, 17.

- [ ] **Step 1: Write the failing test**

```ts
// data/site-config.test.ts
import { describe, it, expect } from 'vitest';
import { siteConfig } from './site-config';
import { certifications } from './certifications';

describe('site-config', () => {
  it('has exactly 7 nav items in the correct order', () => {
    expect(siteConfig.nav.map((n) => n.label)).toEqual([
      'Home', 'Pickles', 'Masalas', 'Other Products', 'Recipes', 'About', 'For Business',
    ]);
  });

  it('contact links are well-formed, not placeholders', () => {
    expect(siteConfig.contact.phoneHref).toMatch(/^tel:\+?\d+$/);
    expect(siteConfig.contact.emailHref).toBe('mailto:customercare@prakrithifoods.in');
  });

  it('has no social links configured yet (none exist in real life)', () => {
    expect(siteConfig.social).toEqual([]);
  });
});

describe('certifications', () => {
  it('includes the FSSAI license number found in the source PDFs', () => {
    const fssai = certifications.find((c) => c.id === 'fssai');
    expect(fssai?.detail).toContain('11324013000249');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- site-config`
Expected: FAIL (modules don't exist)

- [ ] **Step 3: Implement `data/site-config.ts` and `data/certifications.ts`**

`siteConfig.contact.phone` is `04985358545` formatted as `+91` national number for `phoneHref` (e.g. `tel:+914985358545` — builder confirms correct Kannur STD code mapping, falling back to `tel:04985358545` if uncertain, as long as the regex above passes). `emailHref` is exactly `mailto:customercare@prakrithifoods.in`. `mapEmbedUrl` is the same Google Maps embed URL already used in `legacy/contact.html`. `siteConfig.social` is `[]`. Certifications array has 4 entries: `iso22000`, `kerala-agro`, `fssai` (detail string containing `11324013000249`), `vegan`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- site-config`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: site config, nav, contact, and certification data"
```

---

## Task 4: SiteHeader + MobileNav

**Files:**
- Create: `components/layout/SiteHeader.tsx`
- Create: `components/layout/MobileNav.tsx` (`"use client"`)
- Test: `components/layout/MobileNav.test.tsx`

**Interfaces:**
- Consumes: `siteConfig.nav`, `siteConfig.social` from Task 3.
- Produces: `<SiteHeader />` (no props — reads `siteConfig` directly), rendered once in `app/layout.tsx` by Task 2's layout (wired in this task).

- [ ] **Step 1: Write the failing test**

```tsx
// components/layout/MobileNav.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { MobileNav } from './MobileNav';

const items = [{ label: 'Home', href: '/' }, { label: 'Pickles', href: '/pickles' }];

describe('MobileNav', () => {
  it('opens on burger click and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<MobileNav items={items} />);
    const burger = screen.getByRole('button', { name: /toggle menu/i });
    expect(burger).toHaveAttribute('aria-expanded', 'false');

    await user.click(burger);
    expect(burger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Pickles' })).toBeVisible();

    await user.keyboard('{Escape}');
    expect(burger).toHaveAttribute('aria-expanded', 'false');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- MobileNav`
Expected: FAIL (module not found)

- [ ] **Step 3: Implement `MobileNav({ items }: { items: { label: string; href: string }[] })` and `SiteHeader()`**

`MobileNav` is a client component: a burger `<button aria-expanded>` toggling a visible nav panel, closing on Escape key and on outside click (same behavior as `legacy/index.html`'s `#prakrithi-menu` script, reimplemented with React state instead of a manual DOM IIFE). `SiteHeader` renders the logo (`/images/logo/main-logo.png` via `next/image`), the desktop nav list (hidden on mobile via Tailwind), the `Contact` CTA button, and `<MobileNav items={siteConfig.nav} />`. `SiteHeader` only renders social icons from `siteConfig.social` when that array is non-empty.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- MobileNav`
Expected: PASS

- [ ] **Step 5: Wire into `app/layout.tsx`**

Render `<SiteHeader />` above `{children}`.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: site header and accessible mobile nav"
```

---

## Task 5: SiteFooter

**Files:**
- Create: `components/layout/SiteFooter.tsx`
- Test: `components/layout/SiteFooter.test.tsx`

**Interfaces:**
- Consumes: `siteConfig.nav`, `siteConfig.social`, `siteConfig.contact` from Task 3.
- Produces: `<SiteFooter />`, rendered in `app/layout.tsx` below `{children}` in this task.

- [ ] **Step 1: Write the failing test**

```tsx
// components/layout/SiteFooter.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SiteFooter } from './SiteFooter';

describe('SiteFooter', () => {
  it('renders the nav links and copyright, but no social icons when none are configured', () => {
    render(<SiteFooter />);
    expect(screen.getByRole('link', { name: 'Masalas' })).toBeInTheDocument();
    expect(screen.getByText(/prakrithifoods\.in/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/instagram|facebook|whatsapp/i)).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- SiteFooter`
Expected: FAIL

- [ ] **Step 3: Implement `SiteFooter()`**

Mirrors `siteConfig.nav`, shows `© {currentYear} prakrithifoods.in`, renders a social-icon row only if `siteConfig.social.length > 0` (lucide-react icons keyed by each entry's `icon` field), and shows the "a taste of real food" tagline from the legacy footer.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- SiteFooter`
Expected: PASS

- [ ] **Step 5: Wire into `app/layout.tsx`**

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: site footer"
```

---

## Task 6: Shared UI primitives

**Files:**
- Create: `components/ui/Button.tsx`, `components/ui/CertificationBadge.tsx`, `components/ui/SectionHeading.tsx`, `components/ui/Breadcrumbs.tsx`
- Test: `components/ui/CertificationBadge.test.tsx`, `components/ui/Breadcrumbs.test.tsx`

**Interfaces:**
- Produces: `<Button href? onClick? variant="primary"|"secondary">`, `<CertificationBadge id={certifications[number]['id']} />`, `<SectionHeading eyebrow? title subtitle? />`, `<Breadcrumbs trail={{label: string; href?: string}[]} />` — consumed by Tasks 8, 9, 12, 13, 14, 17, 18.

- [ ] **Step 1: Write the failing tests**

```tsx
// components/ui/CertificationBadge.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CertificationBadge } from './CertificationBadge';

describe('CertificationBadge', () => {
  it('renders the FSSAI license number', () => {
    render(<CertificationBadge id="fssai" />);
    expect(screen.getByText(/11324013000249/)).toBeInTheDocument();
  });
});
```

```tsx
// components/ui/Breadcrumbs.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Breadcrumbs } from './Breadcrumbs';

describe('Breadcrumbs', () => {
  it('renders a trail with the last item not a link', () => {
    render(<Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Pickles' }]} />);
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Pickles' })).not.toBeInTheDocument();
    expect(screen.getByText('Pickles')).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- CertificationBadge Breadcrumbs`
Expected: FAIL

- [ ] **Step 3: Implement all four components**

`CertificationBadge` looks up its `id` in `certifications` (Task 3) and renders name + detail. `Breadcrumbs` renders each trail item as a link except the last, which is plain text. `Button` and `SectionHeading` are presentational only (no test required — pure styling wrappers with no conditional logic).

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- CertificationBadge Breadcrumbs`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: shared UI primitives (button, certification badge, section heading, breadcrumbs)"
```

---

## Task 7: Migrate product images and author product data

**Files:**
- Create: `public/images/products/*.png` (copied/renamed from `legacy/assets/img/products/`)
- Create: `public/images/logo/main-logo.png`, `public/images/hero/slide-new.jpg`, `public/images/certifications/*.png`
- Create: `data/products.ts`
- Test: `data/products.test.ts`

**Interfaces:**
- Consumes: `Product` type from Task 2.
- Produces: `products: Product[]` (26 entries) and `getProductsByCategory(category: ProductCategory): Product[]`, consumed by Tasks 8, 9, 18.

- [ ] **Step 1: Copy only the referenced image assets into `public/images/...`**

Copy exactly the files identified in the spec's inventory as in-use (18 pickle images, 4 masala images, 4 other-product images, the logo, the hero lifestyle photo, the 2 certification badge images). Do not copy the orphaned files (`1.png`–`8.png` except `7.png`, `off-01.png`, `off-02.png`, `chickenm.jpg`, the 5 stray PDFs in `assets/img/products/`).

- [ ] **Step 2: Write the failing test**

```ts
// data/products.test.ts
import { describe, it, expect } from 'vitest';
import { products, getProductsByCategory } from './products';

describe('products data', () => {
  it('has 26 total products split 18/4/4 across categories', () => {
    expect(products).toHaveLength(26);
    expect(getProductsByCategory('pickles')).toHaveLength(18);
    expect(getProductsByCategory('masalas')).toHaveLength(4);
    expect(getProductsByCategory('products')).toHaveLength(4);
  });

  it('has unique slugs and no empty descriptions', () => {
    const slugs = products.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    products.forEach((p) => expect(p.description.trim().length).toBeGreaterThan(0));
  });

  it('fixes the Dried Mango copy-paste bug from the legacy site', () => {
    const driedMango = products.find((p) => p.slug === 'dried-mango');
    expect(driedMango?.description).not.toMatch(/tangy-sour favorite/i); // the old Mango Pickle text
  });

  it('carries no Best Seller flag (removed per spec)', () => {
    products.forEach((p) => expect(p).not.toHaveProperty('bestSeller'));
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test -- products`
Expected: FAIL

- [ ] **Step 4: Implement `data/products.ts`**

Transcribe all 26 products from the spec's inventory (name, sizes, description, category, image path under `/images/products/...`) exactly as catalogued, with the single approved correction to the Dried Mango description (a short, honest, non-invented description based on its name/category) and no `bestSeller` field on any entry. Implement `getProductsByCategory`.

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- products`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: migrate product images and author product catalogue data"
```

---

## Task 8: ProductCard, ProductGrid, CategoryPageTemplate

**Files:**
- Create: `components/products/ProductCard.tsx`, `components/products/ProductGrid.tsx`, `components/products/CategoryPageTemplate.tsx`
- Test: `components/products/ProductGrid.test.tsx`

**Interfaces:**
- Consumes: `Product` type (Task 2), `getProductsByCategory` (Task 7), `SectionHeading`/`Breadcrumbs` (Task 6).
- Produces: `<CategoryPageTemplate category title subtitle />`, consumed by Tasks 9.

- [ ] **Step 1: Write the failing test**

```tsx
// components/products/ProductGrid.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ProductGrid } from './ProductGrid';
import { getProductsByCategory } from '@/data/products';

describe('ProductGrid', () => {
  it('renders one card per product in the category', () => {
    render(<ProductGrid products={getProductsByCategory('masalas')} />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- ProductGrid`
Expected: FAIL

- [ ] **Step 3: Implement `ProductCard({ product: Product })`, `ProductGrid({ products: Product[] })`, `CategoryPageTemplate({ category: ProductCategory; title: string; subtitle: string })`**

`ProductCard` renders the product image (`next/image`, fixed small size matching the 215×215 source resolution — no large upscaled crops), name, sizes, description. `ProductGrid` maps products to cards in a responsive grid. `CategoryPageTemplate` renders `Breadcrumbs`, `SectionHeading`, and `ProductGrid` for `getProductsByCategory(category)`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- ProductGrid`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: product card, grid, and category page template"
```

---

## Task 9: Category routes — Pickles, Masalas, Other Products

**Files:**
- Create: `app/pickles/page.tsx`, `app/masalas/page.tsx`, `app/products/page.tsx`
- Test: `app/pickles/page.test.tsx`

**Interfaces:**
- Consumes: `CategoryPageTemplate` (Task 8).
- Produces: working `/pickles`, `/masalas`, `/products` routes — consumed by Task 4/5 nav links and Task 18 metadata.

- [ ] **Step 1: Write the failing test**

```tsx
// app/pickles/page.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import PicklesPage from './page';

describe('PicklesPage', () => {
  it('renders all 18 pickle products', () => {
    render(<PicklesPage />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(18);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- pickles/page`
Expected: FAIL

- [ ] **Step 3: Implement the three route files**

Each is a one-line server component rendering `<CategoryPageTemplate category="pickles" title="Pickles" subtitle="..." />` (and equivalents for masalas/products), each with a `metadata` export (real title/description, not "agency, ecommerce").

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- pickles/page`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: pickles, masalas, and other-products category pages"
```

---

## Task 10: Extract real recipe content and author recipe data

**Files:**
- Create: `data/recipes.ts`
- Create: `public/pdfs/*.pdf` (copied from `legacy/pdfs/`)
- Test: `data/recipes.test.ts`

**Interfaces:**
- Consumes: `Recipe` type (Task 2).
- Produces: `recipes: Recipe[]` (5 entries) and `getRecipeBySlug(slug: string): Recipe | undefined`, consumed by Tasks 11, 12.

- [ ] **Step 1: Read all 5 source PDFs in `legacy/pdfs/`**

(`sambar_masala prep.pdf` already read during design — confirms the format: ingredients list, a "Nutrition Facts" table, and a "How to Prepare" steps block, plus an FSSAI number and Vegan mark.) Read the remaining 4 (`chicken_masala.pdf`, `chemmeen chammandi podi.pdf`, `coconut_chammandi.pdf`, `fish_masala.pdf`) and transcribe their real ingredients, nutrition facts, and steps.

- [ ] **Step 2: Write the failing test**

```ts
// data/recipes.test.ts
import { describe, it, expect } from 'vitest';
import { recipes, getRecipeBySlug } from './recipes';

const PLACEHOLDER_MARKERS = /lorem|todo|tbd|placeholder/i;

describe('recipes data', () => {
  it('has exactly 5 recipes, each with real, non-empty content', () => {
    expect(recipes).toHaveLength(5);
    recipes.forEach((r) => {
      expect(r.ingredients.length).toBeGreaterThan(0);
      expect(r.steps.length).toBeGreaterThan(0);
      expect(r.nutrition.length).toBeGreaterThan(0);
      expect(r.ingredients.join(' ')).not.toMatch(PLACEHOLDER_MARKERS);
      expect(r.steps.join(' ')).not.toMatch(PLACEHOLDER_MARKERS);
    });
  });

  it('getRecipeBySlug finds a known recipe and returns undefined for an unknown one', () => {
    expect(getRecipeBySlug('sambar-masala')?.title).toMatch(/sambar/i);
    expect(getRecipeBySlug('not-a-real-recipe')).toBeUndefined();
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test -- recipes`
Expected: FAIL

- [ ] **Step 4: Implement `data/recipes.ts`**

5 entries transcribed from the PDFs, each `sourcePdf` pointing to `/pdfs/<file>.pdf` and `usedWithProductSlug` linking to the matching product in `data/products.ts` (e.g. `sambar-masala`). Implement `getRecipeBySlug`.

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- recipes`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: transcribe recipe PDFs into structured recipe data"
```

---

## Task 11: RecipeCard and recipe index page

**Files:**
- Create: `components/recipes/RecipeCard.tsx`
- Create: `app/recipes/page.tsx`
- Test: `app/recipes/page.test.tsx`

**Interfaces:**
- Consumes: `recipes` (Task 10), `Breadcrumbs`/`SectionHeading` (Task 6).
- Produces: working `/recipes` route linking to `/recipes/[slug]`, consumed by Task 12 and nav (Task 4).

- [ ] **Step 1: Write the failing test**

```tsx
// app/recipes/page.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import RecipesPage from './page';

describe('RecipesPage', () => {
  it('links each of the 5 recipes to its detail page', () => {
    render(<RecipesPage />);
    const links = screen.getAllByRole('link', { name: /view recipe|read more/i });
    expect(links).toHaveLength(5);
    expect(links[0]).toHaveAttribute('href', expect.stringMatching(/^\/recipes\//));
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- recipes/page`
Expected: FAIL

- [ ] **Step 3: Implement `RecipeCard({ recipe: Recipe })` and the index page**

Card shows title, a short teaser (first ingredient or step count), and a "View Recipe" link to `/recipes/${recipe.slug}`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- recipes/page`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: recipe index page"
```

---

## Task 12: RecipeDetail and dynamic recipe route

**Files:**
- Create: `components/recipes/RecipeDetail.tsx`
- Create: `app/recipes/[slug]/page.tsx`
- Test: `app/recipes/[slug]/page.test.tsx`

**Interfaces:**
- Consumes: `getRecipeBySlug` (Task 10), `Breadcrumbs` (Task 6).
- Produces: working `/recipes/[slug]` route, including a PDF download link and a 404 for unknown slugs.

- [ ] **Step 1: Write the failing test**

```tsx
// app/recipes/[slug]/page.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import RecipePage from './page';

vi.mock('next/navigation', () => ({ notFound: vi.fn(() => { throw new Error('NEXT_NOT_FOUND'); }) }));

describe('RecipePage', () => {
  it('renders ingredients, nutrition, and steps for a known recipe', () => {
    render(<RecipePage params={{ slug: 'sambar-masala' }} />);
    expect(screen.getByRole('heading', { name: /sambar/i })).toBeInTheDocument();
    expect(screen.getByText(/nutrition facts/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /download pdf/i })).toHaveAttribute('href', expect.stringMatching(/\.pdf$/));
  });

  it('calls notFound() for an unknown slug', () => {
    expect(() => render(<RecipePage params={{ slug: 'nope' }} />)).toThrow('NEXT_NOT_FOUND');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- recipes/\[slug\]/page`
Expected: FAIL

- [ ] **Step 3: Implement `RecipeDetail({ recipe: Recipe })` and the dynamic route**

Route calls `getRecipeBySlug(params.slug)`; if undefined, calls `notFound()` from `next/navigation`. `RecipeDetail` renders ingredients as a list, nutrition as a table, steps as an ordered list, and a "Download PDF" link to `recipe.sourcePdf`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- recipes/\[slug\]/page`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: recipe detail page with ingredients, nutrition, steps, and PDF download"
```

---

## Task 13: About page

**Files:**
- Create: `app/about/page.tsx`
- Test: `app/about/page.test.tsx`

**Interfaces:**
- Consumes: `certifications` (Task 3), `CertificationBadge`/`Breadcrumbs`/`SectionHeading` (Task 6).

- [ ] **Step 1: Write the failing test**

```tsx
// app/about/page.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AboutPage from './page';

describe('AboutPage', () => {
  it('preserves the corrected founding story, vision, and mission copy', () => {
    render(<AboutPage />);
    expect(screen.getByText(/ready-to-use curry spices/i)).toBeInTheDocument(); // typo-fixed from "redy-to-use"
    expect(screen.getByText(/trusted household name across the globe/i)).toBeInTheDocument(); // Vision, verbatim
    expect(screen.getByText(/empower local communities and farmers/i)).toBeInTheDocument(); // Mission, verbatim
  });

  it('surfaces the FSSAI certification', () => {
    render(<AboutPage />);
    expect(screen.getByText(/11324013000249/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- about/page`
Expected: FAIL

- [ ] **Step 3: Implement the About page**

Transcribe the founding story, Vision, and Mission from the spec verbatim except the specific approved typo fixes ("redy-to-use" → "ready-to-use", "time-tasted" → "time-tested", "15years" → "15 years", "every packets" → "every packet"). Render all 4 `certifications` via `CertificationBadge`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- about/page`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: about page with corrected brand story and certifications"
```

---

## Task 14: Business/Partners page

**Files:**
- Create: `app/business/page.tsx`
- Test: `app/business/page.test.tsx`

**Interfaces:**
- Consumes: `certifications` (Task 3), `Button` (Task 6).
- Produces: `/business` route, linked from nav (Task 4) and Home (Task 17), linking onward to `/contact?type=business` (consumed by Task 17's `ContactForm`).

- [ ] **Step 1: Write the failing test**

```tsx
// app/business/page.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import BusinessPage from './page';

describe('BusinessPage', () => {
  it('shows certifications and a CTA into the business contact flow', () => {
    render(<BusinessPage />);
    expect(screen.getByText(/iso 22000/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /get in touch|inquire|contact/i }))
      .toHaveAttribute('href', '/contact?type=business');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- business/page`
Expected: FAIL

- [ ] **Step 3: Implement the Business page**

Build from existing approved material only: quality/manufacturing story (reusing About's story content at a summary level, not duplicating it verbatim), all 4 certifications prominently, product range summary (links to the 3 category pages), and a CTA button to `/contact?type=business`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- business/page`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: business/partners page"
```

---

## Task 15: Telegram notification helper

**Files:**
- Create: `lib/telegram.ts`
- Test: `lib/telegram.test.ts`

**Interfaces:**
- Produces: `sendTelegramMessage(text: string): Promise<{ ok: true } | { ok: false; error: string }>`, consumed by Task 16.

- [ ] **Step 1: Write the failing test**

```ts
// lib/telegram.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { sendTelegramMessage } from './telegram';

describe('sendTelegramMessage', () => {
  beforeEach(() => {
    vi.stubEnv('TELEGRAM_BOT_TOKEN', 'test-token');
    vi.stubEnv('TELEGRAM_CHAT_ID', '12345');
    vi.stubGlobal('fetch', vi.fn());
  });
  afterEach(() => vi.unstubAllEnvs());

  it('posts plain text (no parse_mode) to the Telegram API with special characters intact', async () => {
    (fetch as any).mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    const text = 'Name: O\'Brien *Test* _underscore_ 😀';
    const result = await sendTelegramMessage(text);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.telegram.org/bottest-token/sendMessage',
      expect.objectContaining({ method: 'POST' })
    );
    const body = JSON.parse((fetch as any).mock.calls[0][1].body);
    expect(body.parse_mode).toBeUndefined();
    expect(body.text).toBe(text);
    expect(result).toEqual({ ok: true });
  });

  it('returns ok:false instead of throwing when env vars are missing', async () => {
    vi.unstubAllEnvs();
    const result = await sendTelegramMessage('hello');
    expect(result.ok).toBe(false);
  });

  it('returns ok:false when the Telegram API responds with an error', async () => {
    (fetch as any).mockResolvedValue({ ok: false, json: async () => ({ description: 'bad request' }) });
    const result = await sendTelegramMessage('hello');
    expect(result.ok).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- telegram`
Expected: FAIL

- [ ] **Step 3: Implement `sendTelegramMessage`**

Reads `process.env.TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID`; if either is missing, returns `{ ok: false, error: 'missing_config' }` without calling `fetch`. Otherwise POSTs JSON `{ chat_id, text }` (no `parse_mode`) to `https://api.telegram.org/bot${token}/sendMessage`; catches network/API errors and returns `{ ok: false, error: ... }` instead of throwing.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- telegram`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: Telegram notification helper"
```

---

## Task 16: Contact API route

**Files:**
- Create: `lib/validation.ts`
- Create: `app/api/contact/route.ts`
- Test: `lib/validation.test.ts`, `app/api/contact/route.test.ts`

**Interfaces:**
- Consumes: `sendTelegramMessage` (Task 15).
- Produces: `validateContactPayload(data: unknown): { valid: true; data: ContactPayload } | { valid: false; errors: string[] }` where `ContactPayload = { name: string; email: string; phone?: string; message?: string; inquiryType: 'general' | 'business' }`; `POST` handler at `app/api/contact/route.ts`, consumed by Task 17's `ContactForm`.

- [ ] **Step 1: Write the failing tests**

```ts
// lib/validation.test.ts
import { describe, it, expect } from 'vitest';
import { validateContactPayload } from './validation';

describe('validateContactPayload', () => {
  it('requires name and a valid email', () => {
    expect(validateContactPayload({ name: '', email: 'bad', inquiryType: 'general' }).valid).toBe(false);
    expect(validateContactPayload({ name: 'A', email: 'a@b.com', inquiryType: 'general' }).valid).toBe(true);
  });

  it('defaults inquiryType to general if omitted and rejects unknown values', () => {
    const r = validateContactPayload({ name: 'A', email: 'a@b.com' });
    expect(r.valid && r.data.inquiryType).toBe('general');
    expect(validateContactPayload({ name: 'A', email: 'a@b.com', inquiryType: 'bogus' }).valid).toBe(false);
  });
});
```

```ts
// app/api/contact/route.test.ts
import { describe, it, expect, vi } from 'vitest';
import { POST } from './route';

vi.mock('@/lib/telegram', () => ({ sendTelegramMessage: vi.fn().mockResolvedValue({ ok: true }) }));

function req(body: unknown) {
  return new Request('http://localhost/api/contact', { method: 'POST', body: JSON.stringify(body) });
}

describe('POST /api/contact', () => {
  it('returns 200 and forwards all fields to Telegram on valid input', async () => {
    const res = await POST(req({ name: 'Jane', email: 'jane@x.com', phone: '123', message: 'Hi', inquiryType: 'business' }));
    expect(res.status).toBe(200);
  });

  it('returns 400 on missing name/email', async () => {
    const res = await POST(req({ name: '', email: '' }));
    expect(res.status).toBe(400);
  });

  it('returns 500 (not an unhandled throw) when Telegram delivery fails', async () => {
    const { sendTelegramMessage } = await import('@/lib/telegram');
    (sendTelegramMessage as any).mockResolvedValueOnce({ ok: false, error: 'missing_config' });
    const res = await POST(req({ name: 'Jane', email: 'jane@x.com', inquiryType: 'general' }));
    expect(res.status).toBe(500);
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- validation route`
Expected: FAIL

- [ ] **Step 3: Implement `validateContactPayload` and the route handler**

`validateContactPayload` checks `name` non-empty, `email` matches a standard email regex, `inquiryType` is `'general' | 'business'` (defaulting to `'general'`). The route reads the JSON body, validates, formats a plain-text message (`Name`, `Email`, `Phone`, `Inquiry type`, `Message`), calls `sendTelegramMessage`, and returns `NextResponse.json({ success: true })` (200), `{ success: false, errors }` (400) on validation failure, or `{ success: false, error }` (500) when `sendTelegramMessage` returns `ok: false`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- validation route`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: contact API route with validation and Telegram delivery"
```

---

## Task 17: ContactForm and Contact page

**Files:**
- Create: `components/contact/ContactForm.tsx` (`"use client"`)
- Create: `app/contact/page.tsx`
- Test: `components/contact/ContactForm.test.tsx`

**Interfaces:**
- Consumes: `siteConfig.contact` (Task 3), `/api/contact` (Task 16).
- Produces: working `/contact` route reading `?type=business` to preselect the inquiry-type field.

- [ ] **Step 1: Write the failing test**

```tsx
// components/contact/ContactForm.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { ContactForm } from './ContactForm';

describe('ContactForm', () => {
  it('submits and shows a success message on 200', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }) as any;
    const user = userEvent.setup();
    render(<ContactForm defaultInquiryType="general" />);
    await user.type(screen.getByLabelText(/name/i), 'Jane');
    await user.type(screen.getByLabelText(/email/i), 'jane@x.com');
    await user.click(screen.getByRole('button', { name: /send/i }));
    expect(await screen.findByText(/thank you|message sent/i)).toBeInTheDocument();
  });

  it('shows an error message on failure instead of failing silently', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: false, json: async () => ({ success: false }) }) as any;
    const user = userEvent.setup();
    render(<ContactForm defaultInquiryType="general" />);
    await user.type(screen.getByLabelText(/name/i), 'Jane');
    await user.type(screen.getByLabelText(/email/i), 'jane@x.com');
    await user.click(screen.getByRole('button', { name: /send/i }));
    expect(await screen.findByText(/something went wrong|error/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- ContactForm`
Expected: FAIL

- [ ] **Step 3: Implement `ContactForm({ defaultInquiryType: 'general' | 'business' })` and the Contact page**

Form fields: Name, Email (both required, native HTML validation), Phone, Message, an inquiry-type `<select>` defaulting to the `defaultInquiryType` prop. On submit: `fetch('/api/contact', { method: 'POST', body: JSON.stringify(values) })`, disables the submit button and shows "Sending..." while pending, then shows a success or error message based on the response. The Contact page reads `searchParams.type` (`'business'` or default `'general'`), renders `siteConfig.contact` (address, real `tel:`/`mailto:` links, map iframe) alongside `<ContactForm defaultInquiryType={...} />`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- ContactForm`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: contact form and contact page"
```

---

## Task 18: Home page

**Files:**
- Create: `components/home/Hero.tsx`, `BrandStory.tsx`, `WhyPrakrithi.tsx`, `FeaturedProducts.tsx`, `CertificationStrip.tsx`, `BusinessCta.tsx`
- Create: `app/page.tsx`
- Test: `app/page.test.tsx`

**Interfaces:**
- Consumes: `products` (Task 7), `certifications` (Task 3), `ProductCard` (Task 8).

- [ ] **Step 1: Write the failing test**

```tsx
// app/page.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HomePage from './page';

describe('HomePage', () => {
  it('renders the brand story, 4 "why Prakrithi" features, a featured product set, and a business CTA', () => {
    render(<HomePage />);
    expect(screen.getByText(/rooted in a decade-plus of kitchen craft/i)).toBeInTheDocument();
    expect(screen.getByText(/authentic/i)).toBeInTheDocument();
    expect(screen.getByText(/premium/i)).toBeInTheDocument();
    expect(screen.getByText(/small-batch/i)).toBeInTheDocument();
    expect(screen.getByText(/ready-to/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /for business|partner with us/i })).toHaveAttribute('href', '/business');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- "app/page"`
Expected: FAIL

- [ ] **Step 3: Implement the 6 home section components and `app/page.tsx`**

`Hero` uses the high-res lifestyle photo (`/images/hero/slide-new.jpg`) via `next/image` with the "Taste. Aroma. Tradition." headline. `BrandStory` carries the legacy "Authentic, Pure, and Ready to Cook" paragraph verbatim. `WhyPrakrithi` renders the 4 existing feature cards (Authentic Taste, Premium Ingredients, Small-Batch Care, Ready-to-Use) verbatim. `FeaturedProducts` shows a curated subset (builder's call, e.g. one per category) via `ProductCard`. `CertificationStrip` renders all 4 certifications compactly. `BusinessCta` links to `/business`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- "app/page"`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: home page"
```

---

## Task 19: SEO metadata across all routes

**Files:**
- Modify: `app/layout.tsx` (root `metadata` / `metadataBase`), `app/page.tsx`, `app/about/page.tsx`, `app/business/page.tsx`, `app/contact/page.tsx`, `app/pickles/page.tsx`, `app/masalas/page.tsx`, `app/products/page.tsx`, `app/recipes/page.tsx`, `app/recipes/[slug]/page.tsx`
- Test: `app/metadata.test.ts`

**Interfaces:**
- Consumes: each route's existing page component.

- [ ] **Step 1: Write the failing test**

```ts
// app/metadata.test.ts
import { describe, it, expect } from 'vitest';
import { metadata as rootMetadata } from './layout';
import { metadata as aboutMetadata } from './about/page';

describe('metadata', () => {
  it('replaces the legacy generic "agency, ecommerce" description', () => {
    expect(rootMetadata.description).not.toMatch(/agency, ecommerce/i);
    expect(aboutMetadata.description).not.toMatch(/agency, ecommerce/i);
    expect(aboutMetadata.title).toMatch(/about/i);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- metadata`
Expected: FAIL

- [ ] **Step 3: Add a `metadata` export to every route listed above (static `metadata` object; `generateMetadata` for the dynamic `[slug]` recipe route)**

Each gets a real, distinct title (`"<Page> | Prakrithi Foods"`) and a one-to-two sentence description drawn from that page's actual content — no shared generic string.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- metadata`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: per-page SEO metadata replacing legacy placeholder"
```

---

## Task 20: Final verification

**Files:** none (verification only)

- [ ] **Step 1: Run the full test suite**

Run: `npm test`
Expected: all tests pass, 0 failures.

- [ ] **Step 2: Run typecheck**

Run: `npm run typecheck`
Expected: no errors.

- [ ] **Step 3: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 4: Run production build**

Run: `npm run build`
Expected: builds successfully, no route errors.

- [ ] **Step 5: Manual link/content audit**

Start `npm run start` against the production build and manually click through every nav item, footer link, product category, one recipe detail page (including its PDF download link and the invalid-slug 404), and submit the contact form in both inquiry-type modes (expect a clean error message, since `TELEGRAM_BOT_TOKEN`/`TELEGRAM_CHAT_ID` are not yet configured in this environment — confirming Task 15/16's graceful-failure path works for real, not just in the mocked test). Confirm no `href="#"`, no malformed URLs, and no leftover placeholder text anywhere.

- [ ] **Step 6: Manual responsive/accessibility pass**

Check mobile (375px), tablet (768px), and desktop (1280px+) breakpoints in the browser dev tools for all pages; confirm the mobile nav opens/closes correctly by touch, keyboard Tab order reaches every interactive element, and all images have meaningful `alt` text.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: final verification pass"
```

---
