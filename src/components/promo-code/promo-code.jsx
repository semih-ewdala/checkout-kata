import { useState } from 'react';

export function PromoCode({ appliedCode, isPending, onApply }) {
  const [code, setCode] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onApply(code);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="promo-code">Promo code</label>
      <input id="promo-code" value={code} onChange={(event) => setCode(event.target.value)} />
      <button type="submit" disabled={isPending}>
        Apply
      </button>
      {appliedCode && <p role="status">Promo {appliedCode} applied</p>}
    </form>
  );
}
