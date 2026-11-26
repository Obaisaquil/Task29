import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { itemCount } = useCart();
  return (
    <header className="header">
      <Link to="/" className="logo" aria-label="Stride home">
        <span className="logo-mark">S</span><span>stride<span className="logo-dot">.</span></span>
      </Link>
      <nav className="main-nav">
        <NavLink to="/" end>Home</NavLink>
        <a href="/#products">Categories</a>
        <a href="/#about">About Us</a>
      </nav>
      <Link to="/" className="header-cart" aria-label={`Shopping cart, ${itemCount} items`}>
        <ShoppingBag size={19} /><span>Cart</span>
        <b>{itemCount}</b>
      </Link>
    </header>
  );
}
