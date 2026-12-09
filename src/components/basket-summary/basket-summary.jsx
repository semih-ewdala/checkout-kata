import { formatPence } from '../../logic/money';

export function BasketSummary({ status, items, totals }) {
  if (status === 'failed') {
    return <p role="alert">We couldn't load your basket. Please try again.</p>;
  }

  if (status !== 'loaded') {
    return <p aria-busy="true">Loading your basket</p>;
  }

  return (
    <section aria-labelledby="basket-heading">
      <h2 id="basket-heading">Your order</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.quantity} x {item.name} <span>{formatPence(item.pricePence * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <dl>
        <dt>Subtotal</dt>
        <dd>{formatPence(totals.subtotalPence)}</dd>
        <dt>Delivery</dt>
        <dd>{formatPence(totals.deliveryFeePence)}</dd>
        {totals.discountPence > 0 && (
          <>
            <dt>Promo discount</dt>
            <dd>-{formatPence(totals.discountPence)}</dd>
          </>
        )}
        <dt>Total</dt>
        <dd data-qa="basket-total">{formatPence(totals.totalPence)}</dd>
      </dl>
    </section>
  );
}
