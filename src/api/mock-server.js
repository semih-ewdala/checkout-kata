/**
 * In-memory state shared by the mocked APIs, standing in for the backend.
 * It resets when the page reloads.
 */
const createBasket = () => ({
  id: 'basket-123',
  customer: { name: 'Sam Taylor', email: 'sam.taylor@example.com' },
  items: [
    { id: 'margherita', name: 'Margherita pizza', pricePence: 1199, quantity: 1 },
    { id: 'garlic-bread', name: 'Garlic bread', pricePence: 449, quantity: 2 },
    { id: 'tiramisu', name: 'Tiramisu', pricePence: 329, quantity: 1 },
  ],
  deliveryFeePence: 199,
  promo: null,
});

export const server = { basket: createBasket() };

/** Restores the backend to its initial state. */
export const resetServer = () => {
  server.basket = createBasket();
};

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const httpError = (status, message) => Object.assign(new Error(message), { status });
