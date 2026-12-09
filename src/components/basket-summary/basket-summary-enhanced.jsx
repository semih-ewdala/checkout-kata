import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBasketRequested } from '../../logic/basket/ducks';
import { selectBasketItems, selectBasketStatus, selectTotals } from '../../logic/basket/selectors';
import { BasketSummary } from './basket-summary';

export function BasketSummaryEnhanced() {
  const dispatch = useDispatch();
  const status = useSelector(selectBasketStatus);
  const items = useSelector(selectBasketItems);
  const totals = useSelector(selectTotals);

  useEffect(() => {
    dispatch(fetchBasketRequested());
  }, [dispatch]);

  return <BasketSummary status={status} items={items} totals={totals} />;
}
