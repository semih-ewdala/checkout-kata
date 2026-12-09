import { selectTotals } from '../../src/logic/basket/selectors';
import { loadedBasketState } from '../fixtures';

describe('selectTotals', () => {
  it('adds item prices and the delivery fee in pence', () => {
    expect(selectTotals(loadedBasketState)).toEqual({
      subtotalPence: 2426,
      deliveryFeePence: 199,
      discountPence: 0,
      totalPence: 2624,
    });
  });

  it('keeps the same totals reference while the basket is unchanged', () => {
    expect(selectTotals(loadedBasketState)).toBe(selectTotals(loadedBasketState));
  });

  it('applies the promo percentage to the subtotal', () => {
    const state = { ...loadedBasketState, promo: { status: 'applied', code: 'SAVE10', percentage: 10 } };

    expect(selectTotals(state).discountPence).toBe(242);
  });
});
