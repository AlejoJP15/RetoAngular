# Reto Técnico Angular - Productos Financieros

Aplicación para listar, buscar, crear, editar y eliminar productos financieros del Banco Pichincha.

Desarrollada con Angular 17 (componentes standalone y signals) y pruebas unitarias con Jest. La maquetación es CSS propio, sin librerías de estilos ni componentes externos.

## Funcionalidades

- **F1** Listado de productos obtenidos desde la API
- **F2** Búsqueda por nombre, descripción o ID
- **F3** Cantidad de resultados y selector de 5, 10 o 20 registros
- **F4** Formulario para agregar productos con validaciones
- **F5** Edición de productos desde el menú de cada fila (ID deshabilitado)
- **F6** Eliminación con modal de confirmación

## Requisitos

- Node.js 18 o superior
- npm

## Cómo correr el proyecto

```bash
npm install
```

La URL de la API que viene en el documento del reto ya no responde, así que armé un mock en `mock-server/server.js` que sigue el mismo contrato (mismas rutas, header `authorId`, códigos de respuesta). No necesita instalar nada extra.

Se necesitan dos terminales:

```bash
# Terminal 1 - API mock en http://localhost:3002
node mock-server/server.js

# Terminal 2 - App en http://localhost:4200
npm start
```

Angular usa un proxy (`proxy.conf.json`) para redirigir las peticiones `/bp/*` al mock. Si se quiere apuntar a otra API, basta con cambiar el `target` de ese archivo.

Los datos del mock viven en memoria: al reiniciarlo vuelven los productos iniciales.

## Pruebas

```bash
npm test                # ejecutar pruebas
npm run test:coverage   # pruebas + reporte de cobertura
```

El umbral mínimo de cobertura está configurado en 70% en `jest.config.js`.

![Cobertura](docs/coverage.png)

## Estructura

```
src/app/
├── core/             modelo, servicio, interceptor, configuración y manejo de errores
├── shared/           header, componente de logo y utilidades
└── features/products/
    ├── product-list/ listado, búsqueda, menú y modal
    ├── product-form/ formulario de creación y edición
    ├── validators/   validaciones de fechas e ID
    └── utils/        filtro de productos
```

## Algunas decisiones

- **Interceptor para `authorId`**: la API lo pide en todas las peticiones, así que se agrega en un solo lugar en vez de repetirlo en cada llamada.
- **Mapper de errores**: los códigos HTTP se traducen a mensajes para el usuario. Agregar un código nuevo es sumar una línea al mapa, sin tocar la lógica.
- **Un solo formulario para crear y editar**: comparten diseño y validaciones; el modo se detecta según la ruta.
- **Fecha de revisión calculada**: se llena sola con un año después de la fecha de liberación, así siempre cumple la regla.
- **Logo con respaldo**: si un producto no tiene logo o la imagen no carga, se muestran sus iniciales.

## Capturas

**Listado**

![Listado](docs/Listado.png)

**Formulario con validaciones**

![Formulario](docs/Formulario.png)

**Confirmación de eliminación**

![Modal](docs/ModalEliminar.png)