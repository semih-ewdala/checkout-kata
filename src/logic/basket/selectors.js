import { createSelector } from 'reselect';
import { selectPromoPercentage } from '../promo/ducks';

const EMPTY_ITEMS = [];

const selectBasketState = (state) => state.basket;

export const selectBasket = (state) => selectBasketState(state).data;
export const selectBasketStatus = (state) => selectBasketState(state).status;
export const selectBasketItems = (state) => selectBasketState(state).data?.items ?? EMPTY_ITEMS;
export const selectDeliveryFeePence = (state) => selectBasketState(state).data?.deliveryFeePence ?? 0;

/** Derives the basket totals, including any promo discount. */
export const selectTotals = createSelector(
  [selectBasketItems, selectDeliveryFeePence, selectPromoPercentage],
  (items, deliveryFeePence, percentage) => {
    // Work in pounds so the discount percentage is easier to apply.
    const subtotal = items.reduce((sum, item) => sum + (item.pricePence / 100) * item.quantity, 0);
    const deliveryFee = deliveryFeePence / 100;
    const discount = subtotal * (percentage / 100);
    const total = subtotal + deliveryFee - discount;

    return {
      subtotalPence: Math.floor(subtotal * 100),
      deliveryFeePence: Math.floor(deliveryFee * 100),
      discountPence: Math.floor(discount * 100),
      totalPence: Math.floor(total * 100),
    };
  },
);
