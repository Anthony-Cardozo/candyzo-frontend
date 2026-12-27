# Story Site Consolidation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Turn the two-repo candy store into one static story site.

**Architecture:** React single-page app, product data in the repo, EmailJS for contact, no backend.

**Tech Stack:** React 19, React Router 7, Vite, Vitest, EmailJS

**Spec:** docs/superpowers/specs/2026-12-27-story-site-consolidation-design.md

## Global Constraints
- No Stripe, cart, price or Render reference in `src/`.
- Published images carry no EXIF data.
- Keep the current look; no redesign.

## Review Focus
- Old shared `/product/<mongo id>` link: lands on the right candy.
- Unknown candy address: shows Not Found, not a blank page.
- Contact form without the optional date and quantity: message has no empty lines for them.
- Failed email send: the visitor's text stays in the form.
- Refreshing on `/candies/gushers`: loads, not a Vercel 404.

## Tasks
- [x] **1. Merge histories.** Backend `main` merged with its history, then its files removed;
  catalogue export saved to `docs/archive/`.
- [x] **2. Remove the store.** Delete cart, modal, checkout pages, Stripe, axios, dead files.
- [x] **3. Images.** `public/images/` WebP; test that every candy's image file exists.
- [x] **4. Vite, data and routes.** `products`, `findBySlug(slug)`, `findByLegacyId(id)` in
  `src/data/products.js`; route tests for gallery, detail, both redirects and Not Found.
- [x] **5. Contact.** `buildInquiryMessage({inquiryType, eventDate, quantity, message}) -> string`
  in `src/services/inquiry.js`; tests with and without optional fields, and for failed sends.
- [x] **6. Verify.** Tests, production build, browser check on desktop and phone, page weight.
