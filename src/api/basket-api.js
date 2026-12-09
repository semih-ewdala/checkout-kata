import { delay, server } from './mock-server';

/**
 * Fetches the current customer's basket. Mocks GET /baskets/current.
 * `promo` is the promo the server has applied, or null.
 * @returns {Promise<object>}
 */
export async function fetchBasket() {
  await delay(300);
  return structuredClone(server.basket);
}
