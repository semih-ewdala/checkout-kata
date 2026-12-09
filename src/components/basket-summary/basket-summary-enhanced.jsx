import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { isFeatureEnabled } from '../../flags';
import { fetchBasketRequested } from '../../logic/basket/ducks';
import { selectBasketItems, selectBasketStatus, selectTotals } from '../../logic/basket/selectors';
import { PromoCodeEnhanced } from '../promo-code/promo-code-enhanced';
import { BasketSummary } from './basket-summary';

export function BasketSummaryEnhanced() {
  const dispatch = useDispatch();
  const status = useSelector(selectBasketStatus);
  const items = useSelector(selectBasketItems);
  const totals = useSelector(selectTotals);

  useEffect(() => {
    dispatch(fetchBasketRequested());
  }, [dispatch]);

  return (
    <>
      <BasketSummary status={status} items={items} totals={totals} />
      {isFeatureEnabled('promo-codes') && status === 'loaded' && <PromoCodeEnhanced />}
    </>
  );
}
