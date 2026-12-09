# Team conventions

- Money is always an integer number of pence. Convert to pounds only when formatting.
- Selectors that derive objects or arrays are memoised with `reselect`.
- Every saga that calls an API handles failure by dispatching a `*_FAILED` action.
- Only track an analytics event once the server has confirmed the outcome.
- Never log personal data (names, emails, addresses).
- A feature behind a flag has no effect at all when its flag is off.
- Tests describe behaviour. Never change an expected value just to make a test pass.
