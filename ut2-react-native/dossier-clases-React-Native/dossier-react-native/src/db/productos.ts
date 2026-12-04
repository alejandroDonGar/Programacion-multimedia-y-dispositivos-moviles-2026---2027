import * as SQLite from 'expo-sqlite';

//? Cómo es cada producto que devuelve la base de datos.
//? SQLite no tiene true y false: en 'descontinuado', 1 es sí y 0 es no.
export type Producto = {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    descontinuado: number;
};

//* ----------------------- *//
//? Abre la misma base de datos que las personas, pero con otra tabla.
//? REAL es un número con decimales e INTEGER un número entero.
const abrirTienda = async () => {
    const db = await SQLite.openDatabaseAsync('dossier.db');
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS productos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            precio REAL NOT NULL,
            stock INTEGER NOT NULL DEFAULT 0,
            descontinuado INTEGER NOT NULL DEFAULT 0
        );
        CREATE TABLE IF NOT EXISTS categorias (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL UNIQUE
        );
    `);
    return db;
};
//* ----------------------- *//

//* ----------------------- *//
//? Guarda un producto. Hay cuatro '?' y se rellenan en el mismo orden en que van los datos.
export const guardarProducto = async (nombre: string, precio: number, stock: number, descontinuado: boolean) => {
    const db = await abrirTienda();
    await db.runAsync(
        'INSERT INTO productos (nombre, precio, stock, descontinuado) VALUES (?, ?, ?, ?)',
        nombre, precio, stock, descontinuado ? 1 : 0
    );
};
//* ----------------------- *//

//* ----------------------- *//
//? Devuelve los productos que cumplen todos los filtros.
//? 'LIKE' con un '%' a cada lado busca el texto en cualquier parte del nombre:
//? '%an%' encuentra "Manzana". Si el texto está vacío, salen todos.
export const buscarProductos = async (texto: string, minimo: number, maximo: number, ordenar: boolean) => {
    const db = await abrirTienda();

    //? El orden no puede ir en un '?', porque es el nombre de una columna y no un dato.
    //? No es peligroso: solo puede ser uno de estos dos textos, y el usuario no los escribe.
    //? 'COLLATE NOCASE' hace que no importen las mayúsculas al ordenar.
    const orden = ordenar ? 'nombre COLLATE NOCASE ASC' : 'id';

    return await db.getAllAsync<Producto>(
        `SELECT * FROM productos WHERE nombre LIKE ? AND precio >= ? AND precio <= ? ORDER BY ${orden}`,
        '%' + texto + '%', minimo, maximo
    );
};
//* ----------------------- *//

//* ----------------------- *//
//? Cómo es cada categoría que devuelve la base de datos
export type Categoria = { id: number; nombre: string };

//? Guarda una categoría. La columna 'nombre' es UNIQUE: no puede haber dos iguales.
//? Si se repite, SQLite da un error y no guarda nada.
export const guardarCategoria = async (nombre: string) => {
    const db = await abrirTienda();
    await db.runAsync('INSERT INTO categorias (nombre) VALUES (?)', nombre);
};

//? Devuelve todas las categorías guardadas
export const obtenerCategorias = async () => {
    const db = await abrirTienda();
    return await db.getAllAsync<Categoria>('SELECT id, nombre FROM categorias ORDER BY id');
};
//* ----------------------- *//