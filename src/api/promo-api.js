import { delay, httpError, server } from './mock-server';

const PROMOS = {
  SAVE10: { code: 'SAVE10', percentage: 10 },
  SLOW: { code: 'SLOW', percentage: 15 },
};

/**
 * Applies a promo code to a basket. Mocks POST /baskets/{basketId}/promo.
 * @param {string} basketId
 * @param {string} code
 * @returns {Promise<{ code: string, percentage: number }>}
 */
export async function applyPromo(basketId, code) {
  await delay(300);
  const { basket } = server;

  if (basketId !== basket.id) {
    throw httpError(404, 'Basket not found');
  }

  if (code === 'EXPIRED') {
    throw httpError(422, 'Promo code expired');
  }

  const promo = PROMOS[code];

  if (!promo) {
    throw httpError(404, 'Unknown promo code');
  }

  if (basket.promo?.code === code) {
    throw httpError(409, 'Promo code already applied');
  }

  basket.promo = { ...promo };

  if (code === 'SLOW') {
    // The promo is applied, but the gateway times out before the response arrives.
    await delay(2000);
    throw httpError(504, 'Gateway timeout');
  }

  return { ...promo };
}
