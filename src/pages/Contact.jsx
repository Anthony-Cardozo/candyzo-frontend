import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { buildInquiryMessage } from '../services/inquiry';
import './contact.css';

// EmailJS ids are public by design; they only allow sending through this template.
const EMAILJS = {
  service: 'service_a9gqqcs',
  template: 'template_53m6meu',
  publicKey: 'behdymbere3Fcf-im',
};

const INQUIRY_TYPES = ['Event', 'Custom batch', 'Delivery', 'Something else'];

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('sending');
    try {
      await emailjs.send(
        EMAILJS.service,
        EMAILJS.template,
        {
          name: fields.name,
          email: fields.email,
          message: buildInquiryMessage(fields),
          time: new Date().toLocaleString(),
        },
        EMAILJS.publicKey
      );
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-box">
        <h1>Contact Us</h1>
        <p>Want our candy at your event, a custom batch, or a delivery? Tell us about it.</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" autoComplete="name" required />
          </label>

          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>

          <label>
            What is it for?
            <select name="inquiryType">
              {INQUIRY_TYPES.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>

          <label>
            Date (optional)
            <input type="date" name="eventDate" />
          </label>

          <label>
            Rough quantity (optional)
            <input type="text" name="quantity" placeholder="About 40 cups" />
          </label>

          <label>
            Message
            <textarea name="message" rows="4" required></textarea>
          </label>

          <button type="submit" className="contact-button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          <div role="status">
            {status === 'sent' && (
              <p className="success-message">Your message was sent! We'll get back to you soon.</p>
            )}
            {status === 'failed' && (
              <p className="error-message">
                Something went wrong and your message was not sent. Please try again, or message
                us on Instagram @cardozo.enchilados.
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
