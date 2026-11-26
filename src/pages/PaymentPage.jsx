import { useState } from 'react';
import { ArrowLeft, CreditCard, ShieldCheck, Truck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartPanel from '../components/CartPanel';

const money = value => `$${value.toFixed(2)}`;

export default function PaymentPage() {
  const { items, total, clearCart } = useCart();
  const [method, setMethod] = useState('card');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const formatCardNumber = value => value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = value => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  };

  const submitPayment = event => {
    event.preventDefault();
    setError('');
    if (!items.length) {
      setError('Your cart is empty. Add a pair before continuing.');
      return;
    }
    if (method === 'card') {
      if (!cardName.trim() || cardNumber.replace(/\s/g, '').length !== 16 || !/^\d{2}\/\d{2}$/.test(expiry) || cvv.length < 3) {
        setError('Please enter a valid name, 16-digit card number, expiry date (MM/YY), and CVV.');
        return;
      }
    }
    // Demo only: no card data is sent to a server or stored.
    setSuccess(true);
  };

  const finishOrder = () => {
    clearCart();
    navigate('/');
  };

  if (success) {
    return (
      <main className="success-page">
        <div className="success-card">
          <div className="success-icon"><ShieldCheck size={35} /></div>
          <span className="kicker">ORDER CONFIRMED</span>
          <h1>You're all set.</h1>
          <p>Your demo order for {money(total)} has been confirmed using {method === 'card' ? 'Credit Card' : 'Cash on Delivery'}.</p>
          <button className="primary-action" onClick={finishOrder}>Continue Shopping <span>→</span></button>
          <small>This is a frontend demo. No real payment was processed.</small>
        </div>
      </main>
    );
  }

  return (
    <main className="payment-layout">
      <section className="payment-main">
        <Link to="/" className="back-link"><ArrowLeft size={15} /> Back to Shopping</Link>
        <div className="payment-heading">
          <span className="kicker">ALMOST YOURS</span>
          <h1>Payment <em>details.</em></h1>
          <p>Choose how you'd like to complete your order.</p>
        </div>

        <form className="payment-form" onSubmit={submitPayment}>
          <div className="payment-methods">
            <label className={method === 'cod' ? 'method-option selected' : 'method-option'}>
              <input type="radio" name="method" value="cod" checked={method === 'cod'} onChange={() => setMethod('cod')} />
              <Truck size={18} /><span><strong>Cash on Delivery</strong><small>Pay when your shoes arrive</small></span>
            </label>
            <label className={method === 'card' ? 'method-option selected' : 'method-option'}>
              <input type="radio" name="method" value="card" checked={method === 'card'} onChange={() => setMethod('card')} />
              <CreditCard size={18} /><span><strong>Credit Card</strong><small>Secure card payment</small></span>
            </label>
          </div>

          {method === 'card' ? (
            <div className="card-form">
              <div className="card-form-heading"><div><span className="kicker">CARD PAYMENT</span><h2>Enter your card details</h2></div><CreditCard size={23} /></div>
              <label htmlFor="cardName">Name on card</label>
              <input id="cardName" autoComplete="cc-name" placeholder="Name as it appears on card" value={cardName} onChange={e => setCardName(e.target.value)} required />
              <label htmlFor="cardNumber">Card number</label>
              <input id="cardNumber" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={cardNumber} onChange={e => setCardNumber(formatCardNumber(e.target.value))} maxLength={19} required />
              <div className="card-input-row">
                <div><label htmlFor="expiry">Expiry date</label><input id="expiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} maxLength={5} required /></div>
                <div><label htmlFor="cvv">CVV</label><input id="cvv" type="password" inputMode="numeric" autoComplete="cc-csc" placeholder="•••" value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))} maxLength={4} required /></div>
              </div>
              <p className="secure-note"><ShieldCheck size={14} /> Your card details are used for this demo only and are not stored.</p>
            </div>
          ) : (
            <div className="cod-note"><Truck size={22} /><div><strong>Pay at your doorstep</strong><p>Have your order total ready when your shoes are delivered.</p></div></div>
          )}

          {error && <p className="payment-error" role="alert">{error}</p>}
          <button className="confirm-button" type="submit">Confirm Payment · {money(total)} <span>→</span></button>
          <p className="demo-disclaimer">Demo checkout only — this does not charge a card or create a real order.</p>
        </form>
      </section>

      <aside className="payment-sidebar">
        <CartPanel compact />
        <Link to="/" className="return-shopping"><ArrowLeft size={14} /> Go back to Shopping</Link>
      </aside>
    </main>
  );
}
