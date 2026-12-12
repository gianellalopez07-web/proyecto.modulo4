import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Producto({ producto }) {
  const { addToCart } = useCart()
  return (
    <article className="product-card">
      <Link className="product-image" to={`/producto/${producto.id}`}>
        <img src={producto.thumbnail || producto.images?.[0]} alt={producto.title} loading="lazy" />
      </Link>
      <Link className="product-title" to={`/producto/${producto.id}`}>{producto.title}</Link>
      <p className="product-price">${producto.price.toFixed(2)}</p>
      <p className="stock">{producto.stock > 0 ? `${producto.stock} unidades disponibles` : 'Sin stock'}</p>
      <button disabled={!producto.stock} onClick={() => addToCart(producto)}>Agregar al carrito</button>
    </article>
  )
}
