import { call, put, takeLatest } from 'redux-saga/effects';
import { fetchBasket } from '../../api/basket-api';
import { track } from '../../tracking';
import { BASKET_FETCH_REQUESTED, fetchBasketFailed, fetchBasketSucceeded } from './ducks';

export function* fetchBasketSaga() {
  try {
    const basket = yield call(fetchBasket);
    yield put(fetchBasketSucceeded(basket));
    yield call(track, 'basket_viewed', { itemCount: basket.items.length });
  } catch (error) {
    yield put(fetchBasketFailed({ status: error.status, message: error.message }));
  }
}

export default function* basketSaga() {
  yield takeLatest(BASKET_FETCH_REQUESTED, fetchBasketSaga);
}
