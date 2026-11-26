import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const money = value => `$${value.toFixed(2)}`;

export default function CartPanel({ compact = false }) {
  const { items, total, increase, decrease, removeItem } = useCart();

  return (
    <aside className={`cart-panel ${compact ? 'cart-compact' : ''}`}>
      <div className="cart-title-row">
        <h2>Your Cart</h2><span className="cart-count">{items.length} {items.length === 1 ? 'product' : 'products'}</span>
      </div>

      {items.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={25} />
          <p>Your cart is waiting for a pair.</p>
          {!compact && <Link to="/" className="subtle-link">Explore shoes</Link>}
        </div>
      ) : (
        <div className="cart-items">
          {items.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <strong>{item.name}</strong>
                <span>{money(item.price)}</span>
                <div className="quantity-control">
                  <button onClick={() => decrease(item.id)} aria-label={`Decrease ${item.name} quantity`}><Minus size={12} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increase(item.id)} aria-label={`Increase ${item.name} quantity`}><Plus size={12} /></button>
                  <button className="remove-item" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={12} /></button>
                </div>
              </div>
              <b className="line-total">{money(item.price * item.quantity)}</b>
            </div>
          ))}
        </div>
      )}

      <div className="cart-total"><span>Total</span><strong>{money(total)}</strong></div>
      {!compact && (
        <Link to="/payment" className={`checkout-button ${items.length === 0 ? 'disabled-link' : ''}`} aria-disabled={items.length === 0} onClick={e => { if (!items.length) e.preventDefault(); }}>
          Proceed to Payment <span>→</span>
        </Link>
      )}
    </aside>
  );
}
