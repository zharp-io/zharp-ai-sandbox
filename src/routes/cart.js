/** GET /cart — the cart as stored for the session. */
function getCart(req, res) {
  res.json(req.session?.cart ?? { items: [], currency: 'USD' });
}

module.exports = { getCart };
