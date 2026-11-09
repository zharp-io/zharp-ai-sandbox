const test = require('node:test');
const assert = require('node:assert');
const config = require('../src/config/payments');
const { chargeCard, timeoutToMilliseconds } = require('../src/payments/client');

test('the payment timeout is generous enough for the provider at peak', () => {
  assert.ok(config.timeoutSeconds >= 3);
});

test('timeoutToMilliseconds converts seconds to milliseconds', () => {
  assert.strictEqual(timeoutToMilliseconds(1), 1000);
  assert.strictEqual(timeoutToMilliseconds(5), 5000);
  assert.strictEqual(timeoutToMilliseconds(0.5), 500);
});

test('chargeCard arms its abort timer with timeoutSeconds in milliseconds', async (t) => {
  const delays = [];
  t.mock.method(global, 'setTimeout', (fn, delay) => {
    delays.push(delay);
    return 0;
  });
  t.mock.method(global, 'fetch', async () => ({ ok: true, json: async () => ({ id: 'ch_1' }) }));

  await chargeCard({ amount: 100, currency: 'usd', token: 'tok_test' });

  assert.deepStrictEqual(delays, [config.timeoutSeconds * 1000]);
});
