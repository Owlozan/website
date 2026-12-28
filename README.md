# Owlozan Technologies — Official Website

The official bilingual corporate website of **Owlozan Technologies**, a software and technology company building practical digital solutions.

الموقع الرسمي لشركة **أولوزان للتقنيات**، ويعرض هوية الشركة وحلولها ومنتجاتها الرقمية باللغتين العربية والإنجليزية.

## Overview

The website introduces Owlozan Technologies, showcases its digital products, communicates its vision, and provides information about its work.

### Key Features

- Bilingual content: English and Arabic.
- Dedicated language routes: `/en/` and `/ar/`.
- Right-to-left (RTL) support for Arabic.
- Responsive layouts for desktop and mobile devices.
- Centralized translation management.
- Shared page layout and global design tokens.
- Static site generation for efficient hosting.

## Technology Stack

| Technology | Purpose |
|---|---|
| Astro 7 | Website framework and static generation |
| TypeScript | Typed translation data |
| CSS | Layout, styling, and design system |
| Cloudflare Pages | Static website hosting |

The project currently uses Astro without a frontend UI framework such as React or Vue.

## Project Structure

```text
.
├── public/
│   ├── brand/
│   ├── favicon.ico
│   ├── favicon.svg
│   └── _redirects
├── src/
│   ├── i18n/
│   │   └── translations.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── ar/
│   │   │   └── index.astro
│   │   └── en/
│   │       └── index.astro
│   └── styles/
│       ├── global.css
│       └── tokens.css
├── .vscode/
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Requirements

- Node.js `>=22.23.4`
- npm
- Git

## Local Development

Clone the repository:

```bash
git clone https://github.com/Owlozan/website.git
cd website
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The development server will display the local address.

## Build and Preview

Generate the production website:

```bash
npm run build
```

Astro generates the static website inside `dist/`.

Preview the production build locally:

```bash
npm run preview
```

## Internationalization

The website currently supports two locales:

| Locale | Language | Direction | Route |
|---|---|---|---|
| `en` | English | LTR | `/en/` |
| `ar` | Arabic | RTL | `/ar/` |

Translation content is maintained in `src/i18n/translations.ts`.

Keep both language versions consistent when adding or updating content.

The root route `/` redirects to `/en/` through the Cloudflare Pages redirect configuration in `public/_redirects`.

## Design System

- Brand assets: `public/brand/`
- Design tokens: `src/styles/tokens.css`
- Global styles: `src/styles/global.css`
- Shared layout: `src/layouts/BaseLayout.astro`

Official brand assets should be reused rather than recreated or replaced without authorization.

## Deployment — Cloudflare Pages

Recommended deployment settings:

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Production branch | `main` |
| Node.js version | `>=22.23.4` |

The project uses static output and does not currently require an Astro server adapter.

Ensure that `public/_redirects` is included in the generated `dist/` directory.

## Development Guidelines

- Keep the English and Arabic experiences consistent.
- Preserve Arabic RTL behavior.
- Reuse the shared layout and design tokens.
- Keep brand assets consistent with the official identity.
- Avoid unnecessary dependencies.
- Test the production build before submitting changes.
- Never commit secrets, private credentials, or local environment files.

## Contributing

Contributions should preserve the website's architecture, accessibility, responsive behavior, and bilingual experience.

Before submitting changes, run:

```bash
npm run build
```

## Repository

[Owlozan Technologies — Official Website](https://github.com/Owlozan/website)

---

**Owlozan Technologies**
Practical Digital Solutions.
