const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { items } = req.body || {}; // Vercel parses JSON bodies automatically

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty.' });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      line_items: items.map(item => ({
        price: item.price, // Stripe Price ID
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: `${process.env.SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.SITE_URL}/cancel`,
      automatic_tax: { enabled: true },

      shipping_address_collection: {
        allowed_countries: ['US', 'CA'], // Add country codes you want to allow
      },

      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: {
              amount: 500, // $5.00 shipping
              currency: 'usd',
            },
            display_name: 'Standard Shipping',
            delivery_estimate: {
              minimum: { unit: 'business_day', value: 3 },
              maximum: { unit: 'business_day', value: 5 },
            },
          },
        }
      ]
    });

    return res.json({ sessionID: session.id });
  } catch (error) {
    console.error('Error creating checkout session:', error.message);
    return res.status(500).json({ error: 'Failed to create checkout session.' });
  }
};
