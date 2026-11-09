const test = require('node:test');
const assert = require('node:assert');
const config = require('../src/config/payments');

test('the payment timeout is generous enough for the provider at peak', () => {
  assert.ok(config.timeoutSeconds >= 3);
});
