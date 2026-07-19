'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { orderTotal } = require('../src/orders.js');

test('single item total (no tax)', () => {
  const items = [{ price: 10, qty: 2 }];
  const total = orderTotal(items, 0);
  assert.equal(total, 20);
});

test('multi-item total with tax', () => {
  const items = [
    { price: 10, qty: 1 },
    { price: 5, qty: 2 },
  ];
  const total = orderTotal(items, 0.1);
  assert.equal(total, 22);
});

test('empty order totals zero', () => {
  const total = orderTotal([], 0.2);
  assert.equal(total, 0);
});
