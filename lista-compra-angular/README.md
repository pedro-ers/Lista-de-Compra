# Lista de la compra · Angular

Migración a Angular 21 + TypeScript de la aplicación original en JavaScript.

## Ejecución

```powershell
npm install
npm start
```

La aplicación queda disponible en <http://localhost:4200>.

## Build y tests

```powershell
npm run build
npx ng test --watch=false
```

## Estructura

- `src/app/app.ts`: componente principal, formulario y lista.
- `src/app/producto-item/`: fila de cada producto.
- `src/app/productos/`: modelo y servicio con signals y `localStorage`.

La documentación completa del proyecto está en el [README raíz](../README.md).
