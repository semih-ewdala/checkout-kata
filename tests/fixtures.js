export const basketFixture = {
  id: 'basket-123',
  customer: { name: 'Sam Taylor', email: 'sam.taylor@example.com' },
  items: [
    { id: 'margherita', name: 'Margherita pizza', pricePence: 1199, quantity: 1 },
    { id: 'garlic-bread', name: 'Garlic bread', pricePence: 449, quantity: 2 },
    { id: 'tiramisu', name: 'Tiramisu', pricePence: 329, quantity: 1 },
  ],
  deliveryFeePence: 199,
  promo: null,
};

export const loadedBasketState = { basket: { status: 'loaded', data: basketFixture, error: null } };
