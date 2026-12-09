import { BasketSummaryEnhanced } from './components/basket-summary/basket-summary-enhanced';

export function App() {
  return (
    <>
      <header className="top-bar">
        <span className="brand">checkout kata</span>
        <span className="delivery-pill">Delivery</span>
      </header>
      <main className="page">
        <h1>Checkout</h1>
        <BasketSummaryEnhanced />
      </main>
    </>
  );
}
