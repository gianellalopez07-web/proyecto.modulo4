import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { products } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../components/ProductCard.jsx';
export default function ProductDetail() {
 const { id } = useParams(); const product = products.find(p=>p.key === Number(id)); const { addToCart } = useCart();
 if (!product) return <main className="section-wrap not-found"><h2>Producto no encontrado</h2><Link to="/">Volver a la tienda</Link></main>;
 return <main className="section-wrap detail-page"><Link to="/" className="back-link"><ArrowLeft size={17}/> Volver a productos</Link><div className="detail-grid"><div className="detail-image"><img src={product.image} alt={product.title}/></div><div className="detail-copy"><span className="category-tag">{product.category}</span><h1>{product.title}</h1><strong className="detail-price">{money(product.price)}</strong><p>{product.description}</p><div className="stock-line"><CheckCircle2 size={17}/> {product.stock > 0 ? `Disponible · ${product.stock} unidades en stock` : 'Producto sin stock'}</div><button className="primary-button" disabled={!product.stock} onClick={()=>addToCart(product)}><ShoppingCart size={18}/> Agregar al carrito</button><small className="detail-hint">Los productos agregados se guardan en tu carrito.</small></div></div></main>;
}
