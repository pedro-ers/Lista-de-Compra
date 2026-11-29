# Lista de Compras - Angular

## Descripción

Aplicación web para gestionar una lista de la compra. Es la migración a Angular de la versión original desarrollada con HTML, CSS y JavaScript puro. Conserva la funcionalidad de la aplicación original y está preparada para ejecutarse desde cero, sin incluir dependencias instaladas.

## Tecnologías utilizadas

- Angular 21 (componentes standalone, Formularios HTML nativos y Angular Signals)
- Angular CLI 21
- TypeScript 5.9
- CSS
- Vitest 4 (tests)
- Prettier 3 (formato de código)
- npm (gestor de paquetes; el proyecto declara `npm@10.8.2`)

## Funcionalidades

- Agregar productos con el botón **Agregar** o pulsando Enter.
- Rechazar nombres vacíos, de solo espacios o con más de 80 caracteres, mostrando un mensaje accesible.
- Limpiar el campo de texto después de agregar un producto.
- Marcar y desmarcar productos como completados; los completados se muestran tachados y en gris.
- Eliminar cualquier producto de la lista.
- Ordenar la lista alfabéticamente en ambos sentidos (A-Z / Z-A) con un único botón.
- Mostrar el número de productos pendientes y un mensaje cuando la lista está vacía.
- Guardar los productos automáticamente en `localStorage` para conservarlos al recargar.

## Requisitos previos

Tener **Node.js** y **npm** instalados en el equipo. Tras extraer el ZIP no es necesario crear `node_modules`: se genera al instalar las dependencias.

## Instalación y ejecución

Desde la carpeta del proyecto (donde están `package.json` y `src`):

```powershell
npm install
npx ng serve
```

El script `start` de `package.json` equivale a `npx ng serve`, por lo que también se puede ejecutar con `npm start`.

Para comprobar el proyecto:

```powershell
npm run build
npx ng test --watch=false
```

## Acceso a la aplicación

Abre <http://localhost:4200/> en el navegador.

## Estructura del proyecto

```
.
├── package.json
├── package-lock.json
├── angular.json
├── README.md
├── src/
│   ├── main.ts
│   ├── index.html
│   ├── styles.css
│   └── app/
│       ├── app.ts
│       ├── app.html
│       ├── app.css
│       ├── app.config.ts
│       ├── producto-item/   # fila de cada producto
│       └── productos/       # modelo, servicio y localStorage
└── public/fotos/comida.jpg
```
