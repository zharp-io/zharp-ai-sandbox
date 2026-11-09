# zharp-ai-sandbox

A small checkout API used to test Zharp AI: it has a planted bug for the AI to diagnose and fix
with a pull request. Not production code.

- `POST /checkout` charges the cart through the payment provider (`src/payments/client.js`)
- `GET /cart` returns the session's cart
