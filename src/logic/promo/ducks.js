export const PROMO_APPLY_REQUESTED = 'promo/APPLY_REQUESTED';
export const PROMO_APPLY_SUCCEEDED = 'promo/APPLY_SUCCEEDED';

export const applyPromoRequested = (code) => ({ type: PROMO_APPLY_REQUESTED, payload: { code } });
export const applyPromoSucceeded = (promo) => ({ type: PROMO_APPLY_SUCCEEDED, payload: promo });

const initialState = { status: 'idle', code: null, percentage: 0 };

export default function promoReducer(state = initialState, action) {
  switch (action.type) {
    case PROMO_APPLY_REQUESTED:
      return { ...state, status: 'pending' };
    case PROMO_APPLY_SUCCEEDED:
      return { status: 'applied', code: action.payload.code, percentage: action.payload.percentage };
    default:
      return state;
  }
}

export const selectPromo = (state) => state.promo;
export const selectPromoPercentage = (state) => state.promo?.percentage ?? 0;
