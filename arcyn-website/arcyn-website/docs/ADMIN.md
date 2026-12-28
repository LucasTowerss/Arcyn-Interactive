# Administration system: plan

There is no admin area yet, on purpose: nothing on the site can be changed from the internet. This is how to add one without rebuilding the pages.

## What is already prepared

Pages never read the content files directly. They call these functions, which can read from a database instead:

| Function | File | Today | Later |
|---|---|---|---|
| `getProducts`, `getProduct` | `src/lib/catalog.ts` | `src/content/products.ts` | Tables `products`, `features`, `releases` |
| `installerFacts` | `src/lib/installers.ts` | Files in `public/files` | Size and SHA-256 saved during the upload |
| `getArticles`, `getArticle` | `src/lib/news.ts` | `content/news/*.md` | Table `articles` |
| `sendMail` | `src/lib/mail.ts` | Resend | Also a table `messages`, if wanted |
| Download route | `src/app/api/download/[slug]/route.ts` | Redirects | Also counts downloads |

`src/content/types.ts` describes the data and can become the table definitions almost one to one.

## Steps

1. Use the ARCYN service at Cloudflare (`arcyn-service`), or a project of your own. Add its address and keys as environment variables. The service key is only for the server and must never start with `NEXT_PUBLIC_`.
2. Create the tables with row level security on: everyone may read published rows, only administrators may write.
3. Change the functions above to read from the tables. Replace `dynamicParams = false` with revalidation, so new products and articles appear without a deployment.
4. Add `/admin` with Supabase Auth. Check the administrator's role on the server in every page and in every action, not only in the menu.
5. Upload installers to Supabase Storage through a signed address. Calculate the SHA-256 on the server and allow only `.exe` and `.msi`.
6. Keep `/admin` out of the sitemap and forbid it in `src/app/robots.ts`.
