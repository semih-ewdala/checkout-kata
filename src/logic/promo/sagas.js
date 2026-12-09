import { call, put, retry, select, takeEvery } from 'redux-saga/effects';
import { applyPromo } from '../../api/promo-api';
import { track } from '../../tracking';
import { selectBasket } from '../basket/selectors';
import { PROMO_APPLY_REQUESTED, applyPromoSucceeded } from './ducks';

const MAX_ATTEMPTS = 3;
const RETRY_DELAY_MS = 1000;

export function* applyPromoSaga(action) {
  const code = action.payload.code.trim().toUpperCase();
  const basket = yield select(selectBasket);

  yield call(track, 'promo_applied', { code });

  try {
    // Retry to make the promo flow resilient to flaky networks.
    const promo = yield retry(MAX_ATTEMPTS, RETRY_DELAY_MS, applyPromo, basket.id, code);
    yield put(applyPromoSucceeded(promo));
  } catch (error) {
    console.error('Failed to apply promo code', { basket, code, error });
  }
}

export default function* promoSaga() {
  yield takeEvery(PROMO_APPLY_REQUESTED, applyPromoSaga);
}
