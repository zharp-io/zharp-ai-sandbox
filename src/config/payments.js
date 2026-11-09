// How the checkout talks to the payment provider.
module.exports = {
  baseUrl: process.env.PAYMENT_PROVIDER_URL || 'https://payments.example.com',
  // The provider answers within 1–3 s at peak; give it 5 s before giving up.
  timeoutSeconds: 5,
  retries: 0,
};
