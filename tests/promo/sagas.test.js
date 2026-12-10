import { applyPromo } from '../../src/api/promo-api';
import { applyPromoRequested } from '../../src/logic/promo/ducks';
import { createAppStore } from '../../src/store';
import { loadedBasketState } from '../fixtures';

vi.mock('../../src/api/promo-api', () => ({ applyPromo: vi.fn() }));

describe('promo saga', () => {
  it('applies a valid promo code', async () => {
    applyPromo.mockResolvedValue({ code: 'SAVE10', percentage: 10 });
    const store = createAppStore(loadedBasketState);

    store.dispatch(applyPromoRequested(' save10 '));

    await vi.waitFor(() => expect(store.getState().promo.code).toBe('SAVE10'));
    expect(applyPromo).toHaveBeenCalledWith('basket-123', 'SAVE10');
  });
});
