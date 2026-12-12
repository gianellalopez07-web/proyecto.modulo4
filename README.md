# Proyecto módulo 4 — Tienda online

Aplicación web de catálogo y carrito desarrollada con React + Vite.

## Funcionalidades
- Catálogo de productos organizado por categorías.
- Búsqueda por nombre y filtros por categoría.
- Ordenamiento por precio.
- Vista individual de cada producto.
- Carrito con cantidades, eliminación de productos y cálculo del total.
- Persistencia del carrito mediante `localStorage`.
- Diseño adaptable a celular y computadora.

## Requisitos
Node.js 18 o superior y npm.

## Cómo ejecutar
1. Descomprimir el ZIP.
2. Abrir la carpeta `proyecto-modulo4` en Visual Studio Code.
3. Abrir la terminal en esa carpeta.
4. Ejecutar:

   ```bash
   npm install
   npm run dev
   ```

5. Abrir en el navegador la dirección local que muestra Vite (normalmente `http://localhost:5173`).

## Estructura
- `src/data`: datos de los productos.
- `src/context`: estado global del carrito.
- `src/components`: encabezado y tarjeta de producto.
- `src/pages`: inicio, detalle de producto y carrito.
- `src/App.jsx`: rutas principales.

## Aclaración
Los productos e imágenes son datos de demostración para que la tienda funcione al iniciar. El botón de finalizar compra es simulado: no procesa pagos reales.
