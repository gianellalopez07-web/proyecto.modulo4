const CATEGORIES = ['beauty', 'fragrances', 'furniture', 'groceries']

export default function FilterOrden({ filters, setFilters }) {
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }))
  return (
    <section className="filters">
      <label>
        Ordenar por:
        <select value={filters.orden} onChange={(e) => update('orden', e.target.value)}>
          <option value="">Ninguno</option>
          <option value="nombre">Nombre</option>
          <option value="precio-asc">Precio: menor a mayor</option>
          <option value="precio-desc">Precio: mayor a menor</option>
          <option value="stock">Stock</option>
        </select>
      </label>
      <label>
        Filtrar por categoría:
        <select value={filters.categoria} onChange={(e) => update('categoria', e.target.value)}>
          <option value="">Todas</option>
          {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
      </label>
      <label>
        Filtrar por precio:
        <div className="price-inputs">
          <input aria-label="Precio mínimo" type="number" min="0" placeholder="Mín." value={filters.precioMin} onChange={(e) => update('precioMin', e.target.value)} />
          <input aria-label="Precio máximo" type="number" min="0" placeholder="Máx." value={filters.precioMax} onChange={(e) => update('precioMax', e.target.value)} />
        </div>
      </label>
      <label>
        Filtrar por stock:
        <select value={filters.stock} onChange={(e) => update('stock', e.target.value)}>
          <option value="">Todos</option>
          <option value="disponible">Disponible</option>
          <option value="sin-stock">Sin stock</option>
        </select>
      </label>
      <button className="clear-filters" onClick={() => setFilters({ orden: '', categoria: '', precioMin: '', precioMax: '', stock: '' })}>Limpiar filtros</button>
    </section>
  )
}
