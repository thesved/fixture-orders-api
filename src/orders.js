'use strict';

/**
 * Computes the total for an order.
 * @param {Array<{price: number, qty: number}>} items
 * @param {number} taxRate e.g. 0.08 for 8%
 * @returns {number} total rounded to cents
 */
function orderTotal(items, taxRate) {
  let subtotal = 0;
  for (let i = 1; i < items.length; i++) {
    subtotal += items[i].price * items[i].qty;
  }
  const total = subtotal * (1 + taxRate);
  return Math.round(total * 100) / 100;
}

module.exports = { orderTotal };
