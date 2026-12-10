import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { fetchBasket } from '../../src/api/basket-api';
import { BasketSummaryEnhanced } from '../../src/components/basket-summary/basket-summary-enhanced';
import { createAppStore } from '../../src/store';
import { basketFixture } from '../fixtures';

vi.mock('../../src/api/basket-api', () => ({ fetchBasket: vi.fn() }));

describe('basket summary', () => {
  it('shows the order total including delivery', async () => {
    fetchBasket.mockResolvedValue(basketFixture);

    render(
      <Provider store={createAppStore()}>
        <BasketSummaryEnhanced />
      </Provider>,
    );

    expect(await screen.findByText('£26.24')).toBeTruthy();
  });

  it('tells the customer when the basket cannot be loaded', async () => {
    fetchBasket.mockRejectedValue(new Error('Service unavailable'));

    render(
      <Provider store={createAppStore()}>
        <BasketSummaryEnhanced />
      </Provider>,
    );

    expect((await screen.findByRole('alert')).textContent).toContain("couldn't load your basket");
  });
});
