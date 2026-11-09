const { chargeCard } = require('../payments/client');

/** POST /checkout — charge the cart total and confirm the order. */
async function checkout(req, res) {
  const { cart, paymentToken } = req.body;
  if (!cart || !Array.isArray(cart.items) || cart.items.length === 0) {
    return res.status(400).json({ error: 'empty cart' });
  }
  const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  try {
    const charge = await chargeCard({ amount: total, currency: cart.currency || 'USD', token: paymentToken });
    return res.status(201).json({ orderId: charge.id, total });
  } catch (error) {
    return res.status(error.status || 500).json({ error: error.message });
  }
}

module.exports = { checkout };
