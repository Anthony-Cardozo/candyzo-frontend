# Candyzo Frontend

Check out my website: cardozo-enchilados.com

Candyzo is a React-based storefront for browsing candy products, managing a cart, and kicking off checkout. The app is built with Create React App, uses React Router for routing, and integrates with a backend API plus third-party services for checkout and contact messaging.

## What’s inside
**Core features**
- Browse featured and shop listings, view product details, and manage a cart in a modal overlay.
- Persist cart state in local storage via the cart context provider.
- Trigger Stripe Checkout sessions for cart items using the backend checkout endpoint.
- Contact form powered by EmailJS for customer inquiries.

**Tech stack**
- React 19 + React Router 7
- Create React App tooling
- Axios for API access, Stripe.js, EmailJS
- CSS organized by page/component styles

## Project structure

```
src/
components/   # Shared UI like NavBar, Footer, cart Modal
context/      # CartContext state + helpers
data/         # Local product data
hooks/        # Custom hooks (product fetching)
pages/        # Route-level pages (Home, Shop, About, Contact, Product, Checkout)
services/     # API clients + helpers
styles/       # Shared/global styles
```

## Backend integration

The frontend expects a backend at `https://candyzo-backend.onrender.com` for product data and Stripe checkout session creation. Update `src/services/api.js` (and the checkout fetch in `Modal.js`) if your backend URL differs.
	
## Getting started

```bash
npm install
npm start
```

Other useful scripts:

```bash
npm run build
npm test
```

## Notes

- Stripe publishable key and EmailJS service/template IDs are currently hardcoded in the source. For production, consider moving them to environment variables and updating the components accordingly.
