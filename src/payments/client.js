const config = require('../config/payments');

class PaymentTimeoutError extends Error {
  constructor() {
    super('payment provider timeout');
    this.status = 504;
  }
}

/** Charge a card through the payment provider, giving up after the configured timeout. */
async function chargeCard({ amount, currency, token }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeoutSeconds * 1000);
  try {
    const response = await fetch(`${config.baseUrl}/v1/charges`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ amount, currency, token }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`payment provider returned ${response.status}`);
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') throw new PaymentTimeoutError();
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { chargeCard, PaymentTimeoutError };
