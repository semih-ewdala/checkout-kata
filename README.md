# Checkout kata

A small checkout page: React, Redux (ducks), redux-saga and reselect, tested with Vitest.
The API is mocked in memory, so no backend is needed.

## Setup

```sh
npm install
npm test        # run the tests
npm run dev     # run the app at http://localhost:5173
```

## Structure

```text
src/
├── api/                  # mocked HTTP APIs
├── components/           # presentational and enhanced (connected) components
├── logic/<domain>/       # ducks, sagas and selectors per domain
├── flags.js              # feature flags
├── tracking.js           # analytics events
└── store.js
docs/
├── conventions.md        # team conventions
└── tickets/              # tickets
tests/
```

Your interviewer will explain the task. You are welcome to use any AI tools you normally use.
