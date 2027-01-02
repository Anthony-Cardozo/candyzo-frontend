import { existsSync } from 'node:fs';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';
import products from '../data/products';

const show = () => render(<MemoryRouter><Home /></MemoryRouter>).container;

test('tells the story in order', () => {
  show();
  expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/it started\s*with one\s*taste/i);
  expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
    'I made some for a family cookout.',
    'Every batch got a little better.',
    'It was a lot of small moments.',
    'Then we started sharing it.',
    'From family and friends to quinceañeras.',
    'We kept redoing the packaging.',
    'It started at a fruteria. Then we were selling at one.',
    'We set up our own table.',
    'We partnered with a club at UTD.',
    'Andrew helped us sell it.',
    'Dallas, TX to Seattle, WA',
    'Everything we make.',
    'Need candy for a party?',
  ]);
});

test('names Andrew without calling him "my brother"', () => {
  expect(show().textContent).not.toMatch(/brother/i);
});

test('every event link goes to the contact page', () => {
  show();
  const links = screen.getAllByRole('link', { name: /ask about your event/i });
  expect(links).toHaveLength(2);
  links.forEach((a) => expect(a.getAttribute('href')).toBe('/contact'));
});

test('every candy links to its own page', () => {
  show();
  products.forEach((p) =>
    expect(screen.getByRole('link', { name: p.name }).getAttribute('href')).toBe(`/candies/${p.slug}`)
  );
});

test('every photo exists on disk', () => {
  show().querySelectorAll('img').forEach((i) =>
    expect(existsSync(`public${i.getAttribute('src')}`), i.getAttribute('src')).toBe(true)
  );
});

test('comments stay visible when the browser cannot animate them', () => {
  show(); // jsdom has no IntersectionObserver
  const chat = screen.getByRole('list', { name: /comments from our instagram/i });
  expect(within(chat).getAllByRole('listitem')).toHaveLength(5);
  expect(chat.classList.contains('wait')).toBe(false);
});
