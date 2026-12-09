import { selectTotals } from '../../src/logic/basket/selectors';
import { loadedBasketState } from '../fixtures';

describe('selectTotals', () => {
  it('adds item prices and the delivery fee in pence', () => {
    expect(selectTotals(loadedBasketState)).toEqual({
      subtotalPence: 2426,
      deliveryFeePence: 199,
      totalPence: 2625,
    });
  });

  it('keeps the same totals reference while the basket is unchanged', () => {
    expect(selectTotals(loadedBasketState)).toBe(selectTotals(loadedBasketState));
  });
});
