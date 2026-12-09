import { applyMiddleware, combineReducers, createStore } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { all } from 'redux-saga/effects';
import basketReducer from './logic/basket/ducks';
import basketSaga from './logic/basket/sagas';
import promoReducer from './logic/promo/ducks';
import promoSaga from './logic/promo/sagas';

const rootReducer = combineReducers({ basket: basketReducer, promo: promoReducer });

function* rootSaga() {
  yield all([basketSaga(), promoSaga()]);
}

/**
 * Creates the application store and starts the sagas.
 * @param {object} [preloadedState]
 */
export function createAppStore(preloadedState) {
  const sagaMiddleware = createSagaMiddleware();
  const store = createStore(rootReducer, preloadedState, applyMiddleware(sagaMiddleware));
  sagaMiddleware.run(rootSaga);
  return store;
}
