import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import emailjs from '@emailjs/browser';
import Contact from './Contact';

vi.mock('@emailjs/browser', () => ({ default: { send: vi.fn() } }));

async function fillAndSend() {
  const user = userEvent.setup();
  render(<Contact />);
  await user.type(screen.getByLabelText(/^name/i), 'Ana');
  await user.type(screen.getByLabelText(/^email/i), 'ana@example.com');
  await user.type(screen.getByLabelText(/quantity/i), '40 cups');
  await user.type(screen.getByLabelText(/^message/i), 'Birthday party');
  await user.click(screen.getByRole('button', { name: /send/i }));
}

test('sends the details inside the message and clears the form', async () => {
  emailjs.send.mockResolvedValueOnce({});
  await fillAndSend();
  expect(await screen.findByText(/your message was sent/i)).toBeTruthy();
  expect(emailjs.send.mock.lastCall[2]).toMatchObject({
    name: 'Ana',
    email: 'ana@example.com',
    message: 'Inquiry: Event\nQuantity: 40 cups\n\nBirthday party',
  });
  expect(screen.getByLabelText(/^message/i).value).toBe('');
});

test('keeps what the visitor typed when sending fails', async () => {
  emailjs.send.mockRejectedValueOnce(new Error('down'));
  await fillAndSend();
  expect(await screen.findByText(/something went wrong/i)).toBeTruthy();
  expect(screen.getByLabelText(/^message/i).value).toBe('Birthday party');
});
