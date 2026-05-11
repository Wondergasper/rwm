import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { computeMoveInCosts, formatNaira, parseNairaPrice } from './financials';

describe('financials', () => {
  it('parses naira prices stored as UI strings', () => {
    assert.equal(parseNairaPrice('₦7,500,000'), 7_500_000);
    assert.equal(parseNairaPrice('₦8M+'), 8_000_000);
    assert.equal(parseNairaPrice('₦500k'), 500_000);
  });

  it('derives move-in fees from each property rent', () => {
    const costs = computeMoveInCosts('₦1,200,000');

    assert.deepEqual(
      costs.items.map((item) => [item.label, item.amount]),
      [
        ['Annual Rent', 1_200_000],
        ['Agency Fee (10%)', 120_000],
        ['Legal Fee (5%)', 60_000],
        ['Caution Deposit', 200_000],
        ['Service Charge', 150_000],
      ],
    );
    assert.equal(costs.total, 1_730_000);
  });

  it('formats amounts as Nigerian naira without decimals', () => {
    assert.equal(formatNaira(1_730_000), '₦1,730,000');
  });
});
