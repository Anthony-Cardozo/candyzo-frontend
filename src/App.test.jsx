import { existsSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppContent } from './App';
import products, { imageFor } from './data/products';

window.scrollTo = () => {};

const visit = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppContent />
    </MemoryRouter>
  );
const heading = (name) => screen.getByRole('heading', { level: 1, name });

test('every candy has a unique slug and a photo on disk', () => {
  expect(products).toHaveLength(12);
  expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  products.forEach((p) => expect(existsSync(`public${imageFor(p)}`), p.name).toBe(true));
});

test('gallery lists every candy with nothing to buy', () => {
  const { container } = visit('/candies');
  products.forEach((p) => expect(screen.getByRole('heading', { name: p.name })).toBeTruthy());
  expect(container.textContent).not.toMatch(/\$|cart|checkout/i);
});

test('candy page shows the candy and a way to get in touch', () => {
  visit('/candies/gushers');
  expect(heading('Gushers')).toBeTruthy();
  expect(screen.getByRole('link', { name: /ask us about this candy/i }).getAttribute('href')).toBe('/contact');
});

test('old shop link opens the gallery', () => {
  visit('/shop');
  expect(heading(/gummy enchilados/i)).toBeTruthy();
});

test('old product link opens the same candy', () => {
  visit('/product/68016854f998fecb9389ef9d');
  expect(heading('Gushers')).toBeTruthy();
});

test.each(['/candies/nope', '/product/nope', '/nope'])('%s shows Not Found', (path) => {
  visit(path);
  expect(heading(/page not found/i)).toBeTruthy();
});
