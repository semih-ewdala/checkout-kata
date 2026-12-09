import { fetchBasket } from '../../src/api/basket-api';
import { fetchBasketRequested } from '../../src/logic/basket/ducks';
import { createAppStore } from '../../src/store';
import { basketFixture } from '../fixtures';

vi.mock('../../src/api/basket-api', () => ({ fetchBasket: vi.fn() }));

describe('basket saga', () => {
  afterEach(() => {
    window.dataLayer = [];
  });

  it('loads the basket and tracks the view', async () => {
    fetchBasket.mockResolvedValue(basketFixture);
    const store = createAppStore();

    store.dispatch(fetchBasketRequested());

    await vi.waitFor(() => expect(store.getState().basket.status).toBe('loaded'));
    expect(window.dataLayer).toEqual([{ event: 'basket_viewed', itemCount: 3 }]);
  });

  it('records the failure when the basket cannot be loaded', async () => {
    fetchBasket.mockRejectedValue(Object.assign(new Error('Service unavailable'), { status: 503 }));
    const store = createAppStore();

    store.dispatch(fetchBasketRequested());

    await vi.waitFor(() => expect(store.getState().basket.status).toBe('failed'));
    expect(store.getState().basket.error).toEqual({ status: 503, message: 'Service unavailable' });
    expect(window.dataLayer).toEqual([]);
  });
});
