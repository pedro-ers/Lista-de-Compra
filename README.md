# Lista de la compra

Aplicación web para gestionar la lista de la compra. Este repositorio contiene la versión original en JavaScript y su migración a Angular.

## Estructura

```
Lista-de-Compra/
├── javascript-original/    # Versión original (HTML, CSS y JavaScript)
└── lista-compra-angular/   # Migración a Angular 21 + TypeScript
```

La versión de `javascript-original/` se conserva como referencia y no se modifica.

## Funcionalidad

- Agregar productos con validación del nombre.
- Marcar y desmarcar productos como comprados.
- Eliminar productos.
- Contador de productos pendientes con singular y plural.
- Mensaje cuando la lista está vacía.
- Ordenar la lista alfabéticamente en ambos sentidos (A-Z / Z-A).
- Persistencia automática en `localStorage`.
- Gestión del foco después de agregar o eliminar.

## Accesibilidad

- Formulario con `label`, `required`, `maxlength` y `novalidate`.
- Mensajes de error con `role="alert"` y `aria-invalid`.
- Contador dentro de una región `role="status"` con `aria-live="polite"` y `aria-atomic="true"`.
- Checkbox con nombre accesible a través de su `label`.
- Botones de eliminar con `aria-label` que incluye el nombre del producto.
- Foco predecible al eliminar: siguiente fila, anterior o campo de texto.

## Tecnologías

- Angular 21 (standalone y zoneless)
- TypeScript
- Vitest
- CSS

## Requisitos

- Node.js 20.19+ o 22.12+
- npm 10+

## Puesta en marcha

```powershell
cd lista-compra-angular
npm install
npm start
```

La aplicación queda disponible en <http://localhost:4200>.

## Scripts

| Comando | Descripción |
|---|---|
| `npm start` | Servidor de desarrollo en el puerto 4200 |
| `npm run build` | Build de producción en `dist/` |
| `npm run watch` | Build de desarrollo en modo vigilancia |
| `npm test` | Tests con Vitest en modo vigilancia |

Para ejecutar los tests una sola vez:

```powershell
npx ng test --watch=false
```

## Arquitectura

```
App
├── formulario de alta
└── ul#lista-productos
    └── li[app-producto-item] ×N
```

- `App`: armazón, formulario, contador, orden y coordinación de la lista.
- `ProductoItem`: fila de la lista; recibe el producto y emite alternar/eliminar.
- `ProductosService`: estado con signals, valores derivados y persistencia.

Solo hay dos componentes y un servicio, sin router, backend ni librerías externas de estado o interfaz.

## Persistencia

Los productos se guardan en `localStorage` con la clave `lista-compra:productos`, en el mismo formato que la versión original:

```json
[
  { "id": "uuid", "nombre": "Leche", "completado": false }
]
```

Si el contenido guardado no es válido, la aplicación arranca con la lista vacía.

## Versión original

La carpeta `javascript-original/` puede abrirse directamente en el navegador. La versión Angular reproduce su comportamiento y su accesibilidad, con el contador adaptado a los productos pendientes.
