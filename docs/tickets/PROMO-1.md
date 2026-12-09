# PROMO-1: apply a promo code at checkout

## Story

As a customer, I want to apply a promo code at checkout so that I pay the discounted price.

## Acceptance criteria

- The customer can enter a promo code and apply it.
- A valid code shows the discount and reduces the total.
- Invalid, expired or already used codes show a clear message, and the customer can try another code.
- The feature is behind the `promo-codes` flag.
- Track `promo_applied` with the code when a promo is applied.

## API

The promo API is already live (mocked in `src/api/promo-api.js`).

`POST /baskets/{basketId}/promo` with `{ code }`

| Response | Meaning |
|---|---|
| 200 `{ code, percentage }` | Applied |
| 404 | Unknown code |
| 409 | Code already applied to this basket |
| 422 | Code expired |
| 504 | Gateway timeout. The promo may or may not have been applied |

`GET /baskets/current` returns the basket with the promo the server has applied:
`promo: { code, percentage }`, or `promo: null` when there is none.
