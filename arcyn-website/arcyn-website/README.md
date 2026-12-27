# ARCYN Interactive website

The official website of ARCYN Interactive, an independent software company that develops applications for PC gamers. It presents the company and its products, publishes news, and distributes installers.

**Everything Gaming. Better.**

## Technology

- [Next.js 16](https://nextjs.org) with the App Router, React 19 and TypeScript
- Tailwind CSS 4. Its configuration is in `src/app/globals.css`, under `@theme`
- Motion for the ecosystem diagram, CSS and a canvas for everything else
- Lucide icons and the Mona Sans typeface, served by the site itself

No database and no paid service is needed.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000. Changes appear while you save.

| Command | What it does |
|---|---|
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm start` | Runs the production build |
| `npm run typecheck` | Checks the types |

## Change the content

| To change | Edit |
|---|---|
| Products, features, versions, installers | `src/content/products.ts` |
| News | Every published version announces itself. Other articles: one Markdown file each in `content/news` |
| Support answers | `src/content/support.ts` |
| Company facts, founder photo, social links, menu | `src/config/site.ts` |
| Colors and type | `src/app/globals.css` |
| Privacy policy and terms | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |

### Publish a new version of ARCYN Launcher

Installed copies look at `public/updates/launcher.json` or `performance.json` to find new versions, so each has to be signed together with its installer.

1. In the launcher's project, with your private signing key:

   ```
   ARCYN_UPDATE_KEY=/path/to/arcyn-update.key node scripts/sign-update.mjs path/to/ARCYN-setup.exe path/to/this/website
   ```

   It copies the installer into `public/files` and writes the file in `public/updates`. Never put the private key in this folder.
2. In `src/content/products.ts`, add a release at the top of the launcher's `releases`:

   ```ts
   {
     version: "0.8.0",
     date: "2027-01-31",
     installer: { url: "/files/ARCYN-Launcher-0.8.0-setup.exe", platform: "Windows" },
     notes: [{ title: "What changed", text: "One sentence about it." }],
   },
   ```

3. Commit and push everything together. Size and SHA-256 are read from the file. If the file is missing, or the signed file belongs to another version, the build stops and says so.

Other products need no signed file: put the installer in `public/files` and add the release.

Launchers have this website's address built in. If you move to another domain, keep `arcyn-interactive.vercel.app` working too.

GitHub refuses files over 100 MB. Host larger installers elsewhere, such as GitHub Releases, and use the complete `https://` address with `size` (in bytes) and `sha256`.

### Release a product that was "Coming Soon"

Change its `status` to `early-access` or `available`, add a release with an installer, move finished features to `state: "available"` and add `screenshots`. The download center, product page and cards follow by themselves.

### Add a product

Copy a block in `src/content/products.ts`. `icon: "generic"` works until it has its own shape in `src/components/brand/ProductIcon.tsx`. Also add a link preview picture (1200 × 630) as `public/og/<slug>.png`.

### Write an article

Create `content/news/my-article.md`. The file name becomes the address.

```
---
title: A clear title
date: 2027-01-31
category: Development update
summary: One or two sentences for the list and for search engines.
image: /images/news/my-article.webp
imageAlt: What the picture shows
product: launcher
---

The text, in Markdown.
```

Categories: Product announcement, Release, Development update, Changelog, Company, Future project. `product` is optional.

## Environment variables

All are optional. Copy `.env.example` to `.env.local`, or add them in Vercel.

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public address, such as `https://example.com`. Set it when you have your own domain |
| `RESEND_API_KEY` | Contact form: key from [Resend](https://resend.com) |
| `CONTACT_TO_EMAIL` | Contact form: the inbox that receives messages |
| `CONTACT_FROM_EMAIL` | Contact form: a sender on a domain you verified in Resend |

The contact form turns itself on when the last three are set and the site is deployed again. Until then it says that sending isn't enabled.

## Put it on GitHub

Create an empty repository on github.com, then run this in the project folder with your own address:

```
git init
git add .
git commit -m "ARCYN Interactive website"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/arcyn-website.git
git push -u origin main
```

`.gitignore` keeps `.env` files, `node_modules` and build output out of the repository.

## Deploy on Vercel

1. On vercel.com, choose **Add New**, then **Project**, and import the repository.
2. Keep the suggested settings (Next.js) and choose **Deploy**.
3. For your own domain, open the project's **Settings**, then **Domains**. Afterwards set `NEXT_PUBLIC_SITE_URL` and deploy again.

Every push to `main` publishes the site again.

## How it is organized

```
content/news/          Articles
public/files/          Installers
public/images, og/     Pictures and link previews
src/app/               One folder per route, plus sitemap, robots, icons and error pages
src/app/api/           Contact form, downloads, release list
src/components/        Interface. brand/ has the logo and product icons
src/config/site.ts     Company facts
src/content/           Products, support answers and their types
src/lib/               Reading content, search, mail, SEO
docs/ADMIN.md          Plan for the administration system
```

Useful addresses:

- `/api/download/launcher` always leads to the newest installer. `?version=0.5.0` asks for one version.
- `/api/releases` lists the newest versions as JSON, for applications that will check for updates.

## License

© ARCYN Interactive. All rights reserved. Mona Sans is used under the SIL Open Font License, included in `src/fonts`.
