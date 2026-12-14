# Axion Group — corporate landing page

Static marketing site for **Axion Group Limited** (Hong Kong).

- Live domain: [axiongroupltd.net](https://axiongroupltd.net/)
- Source: [github.com/axion2026group/axionlanding](https://github.com/axion2026group/axionlanding)
- Hosting: GitHub Pages via GitHub Actions

## Preview

![Axion Group landing page, light theme](./docs/preview-light.jpg)

![Axion Group landing page, dark theme](./docs/preview-dark.jpg)

## Stack

- **Next.js 16** (App Router) with static export (`output: "export"`)
- **React 19** and **TypeScript** in strict mode
- **Tailwind CSS 4** with CSS-variable design tokens
- **Radix UI** primitives for the mobile navigation sheet, privacy dialog and theme switch
- **next-themes** for class-based light/dark theme handling and persistence
- **lucide-react** icons
- Self-hosted **Cormorant Garamond**, **Manrope** and **IBM Plex Mono** via `next/font/local`
- ESLint 9 with `eslint-config-next`
- pnpm as the package manager

## Local development

```bash
corepack enable
pnpm install
pnpm dev
# open http://localhost:3000/
```

Production checks:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm dlx serve out
```

`pnpm build` writes the complete static site to `out/`.

## Structure

```text
src/
├── app/
│   ├── layout.tsx          # metadata, fonts, JSON-LD, header/footer shell
│   ├── page.tsx            # landing page composition
│   ├── not-found.tsx       # static 404 page
│   ├── globals.css         # theme tokens, base styles and motion
│   └── fonts/              # local woff2 font files
├── components/
│   ├── ui/button.tsx       # CVA + Radix Slot button primitive
│   ├── site-header.tsx     # fixed header and scroll state
│   ├── mobile-nav.tsx      # Radix Dialog navigation sheet
│   ├── theme-toggle.tsx    # Radix Switch theme control
│   ├── privacy-dialog.tsx  # Radix Dialog privacy notice
│   ├── contact-form.tsx    # mailto contact form
│   └── …                   # hero, ticker, expertise, about, approach, company, contact, footer
├── content/site.ts         # company facts, services, steps, navigation, links
└── lib/utils.ts            # cn() helper
public/                     # favicon, OG image, CNAME, robots.txt, sitemap.xml, licences
```

## Theme switching

The site supports light and dark themes:

- `next-themes` is configured with `attribute="class"` and `defaultTheme="system"`.
- The `ThemeToggle` in the header is a Radix Switch showing the active mode.
- The theme is persisted in `localStorage` by `next-themes`; first-time visitors follow their system preference.
- Design tokens live in `src/app/globals.css` (`:root` for light, `.dark` for dark).
- Fixed-contrast regions use `.paper-scope` / `.ink-scope` so the light form and dark corporate sections stay readable in either theme.

## Editing content

- Company facts, service cards, process steps, navigation and links live in `src/content/site.ts`.
- Hero, about, approach and footer copy is directly in the section components under `src/components/`.
- Company details and metadata are also represented in the JSON-LD block in `src/app/layout.tsx`.
- Update `public/sitemap.xml` and the metadata in `layout.tsx` when content changes.

## Company details shown on the site

- Legal name: Axion Group Limited
- Company number: 81878424
- Incorporated: 4 December 2026 (Hong Kong)
- Business Registration No.: 81878424-000-12-26-6
- Business registration valid: 4 December 2026 – 3 December 2027
- Registered office: Unit 903, 9/F, Cameron Comm Centre, 458–468 Hennessy Road, Causeway Bay, Hong Kong
- Status: Body corporate

These facts come from the Certificate of Incorporation and Business Registration Certificate. Passport details, passport photographs, signature samples and address documents were **not** included in the site or repository.

## Contact form

The form is a static, privacy-friendly `mailto:` composition: it validates the fields, then opens the visitor's email app with a prepared message to `axion2026group@gmail.com`. No data is posted to a server and the site sets no cookies or analytics.

To switch to a domain mailbox later (for example `hello@axiongroupltd.net`), update the address in:

- `src/content/site.ts` (`SITE.email`)
- `src/app/layout.tsx` (JSON-LD)
- the privacy text in `src/components/privacy-dialog.tsx`
- any fallback email in component copy

## GitHub Pages deployment

`.github/workflows/deploy.yml` runs on every push to `main`:

1. install dependencies with pnpm,
2. lint and type-check,
3. build the static export,
4. upload `out/` as a Pages artifact,
5. deploy with `actions/deploy-pages`.

Repository settings needed once:

1. Make the repository **public** (GitHub Pages on the Free plan is not available for private repositories).
2. `Settings → Pages → Build and deployment → Source`: **GitHub Actions**.
3. `Settings → Pages → Custom domain`: `axiongroupltd.net`.
4. DNS (Namecheap BasicDNS):

```text
A     @      185.199.108.153
A     @      185.199.109.153
A     @      185.199.110.153
A     @      185.199.111.153
CNAME www    axion2026group.github.io
```

Remove any Namecheap URL Redirect / URL Forwarding for the apex domain. Otherwise the apex will not serve GitHub Pages directly. After DNS and the certificate are ready, enable **Enforce HTTPS** in the Pages settings.

## Accessibility and quality

- Semantic landmarks, visible skip link, keyboard-operable navigation, focus management via Radix primitives.
- `prefers-reduced-motion` disables marquee, orbit and rise animations.
- Axe-core audit clean in light and dark themes after launch tooling and build.
- Responsive checks at 320 / 360 / 390 / 768 / 1024 / 1280 / 1440 px.
- JSON-LD Organization data, canonical URL, Open Graph and Twitter metadata.

## Licences

Typefaces are distributed under the SIL Open Font License; license texts are in `public/licenses/`. Site code and content belong to Axion Group Limited.
