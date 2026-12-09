export const BASKET_FETCH_REQUESTED = 'basket/FETCH_REQUESTED';
export const BASKET_FETCH_SUCCEEDED = 'basket/FETCH_SUCCEEDED';
export const BASKET_FETCH_FAILED = 'basket/FETCH_FAILED';

export const fetchBasketRequested = () => ({ type: BASKET_FETCH_REQUESTED });
export const fetchBasketSucceeded = (basket) => ({ type: BASKET_FETCH_SUCCEEDED, payload: basket });
export const fetchBasketFailed = (error) => ({ type: BASKET_FETCH_FAILED, payload: error, error: true });

const initialState = { status: 'idle', data: null, error: null };

export default function basketReducer(state = initialState, action) {
  switch (action.type) {
    case BASKET_FETCH_REQUESTED:
      return { ...state, status: 'loading', error: null };
    case BASKET_FETCH_SUCCEEDED:
      return { status: 'loaded', data: action.payload, error: null };
    case BASKET_FETCH_FAILED:
      return { ...state, status: 'failed', error: action.payload };
    default:
      return state;
  }
}
