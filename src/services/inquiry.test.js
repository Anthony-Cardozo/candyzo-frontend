import { buildInquiryMessage } from './inquiry';

test('puts the inquiry details above the message', () => {
  expect(
    buildInquiryMessage({ inquiryType: 'Event', eventDate: '2027-03-14', quantity: '40 cups', message: ' Hi! ' })
  ).toBe('Inquiry: Event\nDate: 2027-03-14\nQuantity: 40 cups\n\nHi!');
});

test('leaves out optional details that are blank', () => {
  expect(buildInquiryMessage({ inquiryType: 'Delivery', eventDate: '', quantity: '  ', message: 'Hi!' })).toBe(
    'Inquiry: Delivery\n\nHi!'
  );
});
