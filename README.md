# Pre-Entrega NodeJS - Cliente Fake Store API

Una aplicación de línea de comandos en Node.js que interactúa con la Fake Store API para realizar operaciones CRUD en productos.


## Características

Obtener todos los productos
Obtener producto por ID
Agregar nuevos productos
Eliminar productos
Actualizar productos

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/aniball/pre-entrega-nodejs.git
```

2. Instalar dependencias
```bash
cd pre-entrega-nodejs
npm install
```
## Uso
La aplicación utiliza argumentos de línea de comandos para realizar diferentes operaciones:

### Obtener Todos los Productos
```
npm run start GET products
```

### Obtener Producto por ID
```
npm run start GET products/1
```

### Agregar Nuevo Producto
```
npm run start POST products "Nombre Producto" 100 "Categoría"
```
#### Parámetros:

Nombre Producto: String

Precio: Número

Categoría: String


### Eliminar Producto
```
npm run start DELETE products/1
```

## Funciones de la API
La aplicación implementa las siguientes funciones de API:

* obtenerProductos(id): Obtener todos los productos o un producto por ID
* agregarProducto(producto): Agregar un nuevo producto
* eliminarProducto(id): Eliminar un producto por ID

#### Nota: Este proyecto es una pre-entrega para el curso de Node.js y utiliza la API pública Fake Store para simular operaciones CRUD en una tienda en línea.