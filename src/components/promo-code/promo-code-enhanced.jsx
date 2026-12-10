import { useDispatch, useSelector } from 'react-redux';
import { applyPromoRequested, selectPromo } from '../../logic/promo/ducks';
import { PromoCode } from './promo-code';

export function PromoCodeEnhanced() {
  const dispatch = useDispatch();
  const promo = useSelector(selectPromo);

  return (
    <PromoCode
      appliedCode={promo.code}
      isPending={promo.status === 'pending'}
      onApply={(code) => dispatch(applyPromoRequested(code))}
    />
  );
}
