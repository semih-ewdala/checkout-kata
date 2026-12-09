import { createSelector } from 'reselect';

const EMPTY_ITEMS = [];

const selectBasketState = (state) => state.basket;

export const selectBasketStatus = (state) => selectBasketState(state).status;
export const selectBasketItems = (state) => selectBasketState(state).data?.items ?? EMPTY_ITEMS;
export const selectDeliveryFeePence = (state) => selectBasketState(state).data?.deliveryFeePence ?? 0;

/** Derives the basket totals in pence. */
export const selectTotals = createSelector(
  [selectBasketItems, selectDeliveryFeePence],
  (items, deliveryFeePence) => {
    const subtotalPence = items.reduce((sum, item) => sum + item.pricePence * item.quantity, 0);

    return {
      subtotalPence,
      deliveryFeePence,
      totalPence: subtotalPence + deliveryFeePence,
    };
  },
);
