import { useEffect, useMemo, useState } from 'react'
import Producto from '../components/Producto.jsx'
import FilterOrden from '../components/FilterOrden.jsx'

const INITIAL_FILTERS = { orden: '', categoria: '', precioMin: '', precioMax: '', stock: '' }

export default function ListProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState(INITIAL_FILTERS)

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=100')
        if (!response.ok) throw new Error('No se pudieron cargar los productos')
        const result = await response.json()
        setProducts(result.products || [])
      } catch (err) {
        setError(err.message || 'Ocurrió un error al cargar los productos')
      } finally {
        setLoading(false)
      }
    }
    getProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    let result = [...products]
    if (filters.categoria) result = result.filter((product) => product.category === filters.categoria)
    if (filters.precioMin !== '') result = result.filter((product) => product.price >= Number(filters.precioMin))
    if (filters.precioMax !== '') result = result.filter((product) => product.price <= Number(filters.precioMax))
    if (filters.stock === 'disponible') result = result.filter((product) => product.stock > 0)
    if (filters.stock === 'sin-stock') result = result.filter((product) => product.stock <= 0)
    if (filters.orden === 'nombre') result.sort((a, b) => a.title.localeCompare(b.title))
    if (filters.orden === 'precio-asc') result.sort((a, b) => a.price - b.price)
    if (filters.orden === 'precio-desc') result.sort((a, b) => b.price - a.price)
    if (filters.orden === 'stock') result.sort((a, b) => b.stock - a.stock)
    return result
  }, [products, filters])

  if (loading) return <p className="status-message">Cargando productos...</p>
  if (error) return <p className="status-message error">{error}. Revisá tu conexión e intentá nuevamente.</p>

  return (
    <main className="page-container">
      <h1>Productos</h1>
      <FilterOrden filters={filters} setFilters={setFilters} />
      <p className="results-count">{filteredProducts.length} productos encontrados</p>
      {filteredProducts.length ? (
        <section className="products-grid">
          {filteredProducts.map((product) => <Producto key={product.id} producto={product} />)}
        </section>
      ) : <p className="empty-state">No se encontraron productos con esos filtros.</p>}
    </main>
  )
}
