import { Check, Plus } from 'lucide-react';
import { useState } from 'react';
import CartPanel from '../components/CartPanel';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

export default function ShopPage() {
  const { addItem } = useCart();
  const [added, setAdded] = useState('');

  const handleAdd = product => {
    addItem(product);
    setAdded(product.id);
    window.setTimeout(() => setAdded(''), 900);
  };

  return (
    <main className="shop-layout">
      <section className="catalog" id="products">
        <div className="section-heading">
          <div><span className="kicker">STEP INTO SOMETHING GOOD</span><h1>Find your <em>stride.</em></h1></div>
          <p>Everyday favourites, made for wherever<br />the day takes you.</p>
        </div>
        <div className="product-grid">
          {products.map(product => (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} />
                <span className="product-category">{product.category}</span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-bottom">
                  <strong>${product.price.toFixed(2)}</strong>
                  <button className="add-button" onClick={() => handleAdd(product)}>
                    {added === product.id ? <><Check size={14} /> Added</> : <><Plus size={14} /> Add to Cart</>}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <section className="about-strip" id="about">
          <span className="kicker">MADE TO MOVE WITH YOU</span>
          <p>Good shoes take you good places. Find the pair that feels like you.</p>
        </section>
      </section>
      <CartPanel />
    </main>
  );
}
