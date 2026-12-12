import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Store } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
export default function Header() {
  const { count } = useCart();
  return <header className="header"><div className="header-inner">
    <Link to="/" className="brand"><span className="brand-icon"><Store size={20}/></span><span>mercado<span className="brand-light">nativo</span></span></Link>
    <nav><NavLink to="/" end>Inicio</NavLink><a href="/#catalogo">Productos</a></nav>
    <Link to="/carrito" className="cart-link" aria-label="Ver carrito"><ShoppingBag size={20}/><span>Carrito</span><b>{count}</b></Link>
  </div></header>;
}
