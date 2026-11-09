const http = require('http');
const { checkout } = require('./routes/checkout');
const { getCart } = require('./routes/cart');

/** A tiny router, enough for the sandbox: JSON in, JSON out. */
const server = http.createServer(async (req, res) => {
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (body) => { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(body)); };
  let raw = '';
  for await (const chunk of req) raw += chunk;
  req.body = raw ? JSON.parse(raw) : {};

  if (req.method === 'POST' && req.url === '/checkout') return checkout(req, res);
  if (req.method === 'GET' && req.url === '/cart') return getCart(req, res);
  res.status(404).json({ error: 'not found' });
});

server.listen(process.env.PORT || 8080);
