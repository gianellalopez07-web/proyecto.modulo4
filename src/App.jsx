import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
function Footer(){return <footer className="footer"><div className="footer-inner"><span className="brand footer-brand">mercado<span className="brand-light">nativo</span></span><p>Una experiencia simple para encontrar lo que buscás.</p><small>© 2026 Mercado Nativo · Proyecto educativo</small></div></footer>}
export default function App(){return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/producto/:id" element={<ProductDetail/>}/><Route path="/carrito" element={<Cart/>}/><Route path="*" element={<main className="section-wrap not-found"><h2>Página no encontrada</h2><a href="/">Volver al inicio</a></main>}/></Routes><Footer/></>}
