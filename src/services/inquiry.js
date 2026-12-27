// The EmailJS template may only print the fields it knows (name, email, message),
// so event details go inside the message text instead of separate fields.
export function buildInquiryMessage({ inquiryType, eventDate, quantity, message }) {
  const details = [
    ['Inquiry', inquiryType],
    ['Date', eventDate],
    ['Quantity', quantity],
  ]
    .map(([label, value]) => [label, (value ?? '').trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);

  return [details.join('\n'), message.trim()].filter(Boolean).join('\n\n');
}
