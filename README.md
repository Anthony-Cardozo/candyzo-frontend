# Cardozo Enchilados

The story of Cardozo Enchilados: chamoy candy handmade in Dallas by two brothers.
A static React site. It shows what we make and how to reach us; it does not take orders.

## Run it

```bash
npm install
npm run dev
```

`npm test` runs the tests and `npm run build` makes the production build. Vercel deploys
`main` using the settings in `vercel.json`.

## Change things

- **Candies:** edit `src/data/products.js` and put the photo in `public/images/candies/<slug>.webp`.
- **Home page story:** the words are in `src/pages/Home.jsx` and its photos are in `public/images/story/`.
- **Photos:** resize them (about 900px) and strip metadata first. Phone photos can carry GPS location.
- **Contact form:** sends through EmailJS; the ids are at the top of `src/pages/Contact.jsx`.

## History

This was an online store with an Express, MongoDB and Stripe backend. That code is in the git
history (`git log -- backend`), and the last product export is in `docs/archive/`.
