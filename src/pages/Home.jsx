import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, ArrowDown } from 'lucide-react';
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todas');
  const [sort, setSort] = useState('destacados');
  const categories = ['Todas', ...new Set(products.map(p => p.category))];
  const filtered = useMemo(() => {
    let list = products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) && (category === 'Todas' || p.category === category));
    if (sort === 'menor') list = [...list].sort((a,b) => a.price-b.price);
    if (sort === 'mayor') list = [...list].sort((a,b) => b.price-a.price);
    return list;
  }, [search, category, sort]);
  return <><section className="hero"><div className="hero-copy"><span className="eyebrow">SELECCIÓN DE TEMPORADA</span><h1>Encontrá eso que<br/><em>estabas buscando.</em></h1><p>Productos elegidos para acompañarte todos los días. Explorá la colección y descubrí tus próximos favoritos.</p><a className="primary-button" href="#catalogo">Explorar productos <ArrowDown size={17}/></a></div><div className="hero-art"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200" alt="Colección de moda urbana"/><div className="hero-note"><span>01 / 04</span><strong>Tu estilo,<br/>a tu manera.</strong></div></div></section>
    <section className="catalog section-wrap" id="catalogo"><div className="section-heading"><div><span className="eyebrow">NUESTRA COLECCIÓN</span><h2>Productos destacados<span>.</span></h2></div><p>Elegí, combiná y encontrá lo que va con vos.</p></div>
      <div className="toolbar"><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar productos..." aria-label="Buscar productos"/></div><div className="filters"><SlidersHorizontal size={17}/><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filtrar por categoría">{categories.map(c=><option key={c}>{c}</option>)}</select><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Ordenar productos"><option value="destacados">Destacados</option><option value="menor">Menor precio</option><option value="mayor">Mayor precio</option></select></div></div>
      <div className="results-line">{filtered.length} productos encontrados</div>
      {filtered.length ? <div className="product-grid">{filtered.map(product=><ProductCard key={product.key} product={product}/>)}</div> : <div className="empty-state"><Search size={30}/><h3>No encontramos productos</h3><p>Probá con otra búsqueda o categoría.</p><button className="text-button" onClick={()=>{setSearch('');setCategory('Todas')}}>Limpiar filtros</button></div>}
    </section></>;
}
