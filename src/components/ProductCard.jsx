import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
export const money = value => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value);
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return <article className="product-card"><Link to={`/producto/${product.key}`} className="product-image"><img src={product.image} alt={product.title} loading="lazy"/><span className="image-arrow"><ArrowUpRight size={17}/></span></Link>
    <div className="product-info"><span className="category-tag">{product.category}</span><Link to={`/producto/${product.key}`} className="product-title">{product.title}</Link><div className="product-bottom"><strong>{money(product.price)}</strong><button className="add-button" onClick={() => addToCart(product)} disabled={product.stock === 0} aria-label={`Agregar ${product.title}`}><ShoppingCart size={17}/></button></div><small>{product.stock > 0 ? `${product.stock} disponibles` : 'Sin stock'}</small></div>
  </article>;
}
