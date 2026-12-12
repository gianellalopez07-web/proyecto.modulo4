import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { totalItems } = useCart()
  return (
    <header className="navbar">
      <Link className="brand" to="/">MiTienda</Link>
      <nav>
        <NavLink to="/">Productos</NavLink>
        <NavLink className="cart-link" to="/carrito">Carrito <span className="cart-count">{totalItems}</span></NavLink>
      </nav>
    </header>
  )
}
