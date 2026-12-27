# Candyzo: from store to story site (consolidation)

## Intent
Cardozo Enchilados no longer takes online orders. The site shows what Anthony and Andrew
have made and can keep making, and invites people to get in touch about events, custom
batches or delivery.

## Goals
- One repo, both git histories kept, no backend.
- Nothing on the site can charge anyone.
- No Render, MongoDB, Stripe or paid domain.
- Pages stop downloading full-size phone photos.

## Non-goals
- The storytelling redesign. It is the next project; this one keeps the current look.

## Anti-goals
- Inquiry details that silently go missing from the email.
- Published photos that carry location data.

## Approaches
1. **Static site on Vercel (picked by Anthony).** Already connected, address at the root of
   a `.vercel.app` domain. The free plan is for non-commercial use, so paid-event promotion
   is a grey area.
2. GitHub Pages. Free, but needs a move and serves from a `/candyzo` subpath.
3. Keep the store and move checkout to serverless functions. Dropped: no more orders.

## Design
- **Candies** live in `src/data/products.js`. `/candies` is the gallery, `/candies/:slug` is
  one candy. No prices. Old `/shop` and `/product/:id` links redirect.
- **Contact** adds inquiry type, event date and rough quantity. These are written into the
  message text, because the existing EmailJS template may only print the fields it knows.
- **Images** are WebP, resized, with metadata stripped. Originals stay in git history.
- **Build** is Vite, with settings in `vercel.json` so the dashboard needs no change.
- The last MongoDB export is kept in `docs/archive/`.

## Left to Anthony (dashboards)
Merge with a merge commit (a squash drops the backend history), test the contact form,
rename and archive repos, shut down Render, MongoDB and the Stripe key, update social links,
forward then drop the domain.
