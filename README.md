# Candyzo

Storefront for Cardozo Enchilados — chamoy-covered candy, sold online.

Live at **https://cardozo-enchilados.com**

One repo, one deployment. The React storefront and the single serverless
function that creates Stripe Checkout sessions live and deploy together on
Vercel. There is no database and no separate backend service.

## Structure

```
api/create-checkout-session.js   Vercel serverless function (CommonJS)
public/product-images/           product photos, named <product _id>.jpeg
src/data/catalog.js              the 12 products — replaces the database
src/                             React app (Create React App)
vercel.json                      SPA rewrite so client-side routes resolve
```

## Local development

```bash
npm install
cp .env.example .env.local     # then fill in the values
vercel dev                     # serves the app AND the api/ function
```

Use `vercel dev`, not `npm start`. `npm start` runs only the React dev server,
so `/api/create-checkout-session` returns 404 and checkout cannot be tested.

`npm run build` produces the production bundle and is what CI/Vercel runs.
It fails on lint errors.

## Environment variables

Set these in the Vercel dashboard for both Production and Preview, and in
`.env.local` for local development.

| Variable | Scope | Notes |
|---|---|---|
| `STRIPE_SECRET_KEY` | server | Read by the serverless function. **Never** prefix with `REACT_APP_`. |
| `SITE_URL` | server | Base URL for Stripe success/cancel redirects. |

> **Critical:** Create React App inlines every `REACT_APP_*` variable into the
> client bundle at build time. Naming the Stripe secret key
> `REACT_APP_STRIPE_SECRET_KEY` would publish it to every visitor. The two
> server-side variables above must not carry that prefix.

The Stripe **publishable** key (`pk_live_...`) is currently hardcoded in
`src/components/Modal.js`. That is safe — publishable keys are meant to be
public.

## Adding or changing a product

1. Add the photo to `public/product-images/` named `<_id>.jpeg`.
2. Add the matching record to `src/data/catalog.js`.
3. Create the product and price in Stripe; put the Price ID in the `price` field.
4. Commit and push. Vercel redeploys.

`price` holds a **Stripe Price ID**, not a number, despite the name.
`price_amount` is the display price and must be kept in sync with what Stripe
actually charges.

## Deployment

Vercel builds `main` to production automatically. Every branch and pull request
gets a preview deployment.

To roll back, promote a previous deployment from the Vercel Deployments tab —
that is faster than reverting a commit.

## History

This repo was formerly `candyzo-frontend`. The Express + MongoDB backend that
lived at `candyzo-backend` was folded in here, and its git history is preserved
in this repo's history.
