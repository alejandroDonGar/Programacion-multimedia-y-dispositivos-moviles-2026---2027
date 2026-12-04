import * as SQLite from 'expo-sqlite';

export type Propietario = { 
    id: number; 
    nombre: string 
};
export type Casa = { 
    referencia_catastral: 
    string; direccion: 
    string 
};

//* ----------------------- *//
//? Abre la misma base de datos de siempre y prepara tres tablas.
//? Un propietario puede tener varias casas, y una casa puede tener varios propietarios.
//? Por eso hace falta la tercera tabla: cada fila une a un propietario con una casa.
//
//? 'PRIMARY KEY (propietario_id, casa_ref)' impide guardar dos veces la misma unión.
//? 'FOREIGN KEY' impide unir a un propietario o una casa que no existen.
const abrirBaseDatos = async () => {
    const db = await SQLite.openDatabaseAsync('dossier.db');
    await db.execAsync(`
        PRAGMA foreign_keys = ON;
        CREATE TABLE IF NOT EXISTS propietarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS casas (
            referencia_catastral TEXT PRIMARY KEY,
            direccion TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS propietarios_casas (
            propietario_id INTEGER NOT NULL,
            casa_ref TEXT NOT NULL,
            PRIMARY KEY (propietario_id, casa_ref),
            FOREIGN KEY (propietario_id) REFERENCES propietarios(id),
            FOREIGN KEY (casa_ref) REFERENCES casas(referencia_catastral)
        );
    `);
    return db;
};
//* ----------------------- *//

//* ----------------------- *//
//? Guardar en cada una de las tablas

//? Devuelve el id del propietario, porque hace falta para asociarle una casa
export const guardarPropietario = async (nombre: string) => {
    const db = await abrirBaseDatos();
    const resultado = await db.runAsync('INSERT INTO propietarios (nombre) VALUES (?)', nombre);
    return resultado.lastInsertRowId;
};

export const guardarCasa = async (referencia: string, direccion: string) => {
    const db = await abrirBaseDatos();
    await db.runAsync('INSERT INTO casas (referencia_catastral, direccion) VALUES (?, ?)', referencia, direccion);
};

export const asociarCasa = async (propietarioId: number, referencia: string) => {
    const db = await abrirBaseDatos();
    await db.runAsync('INSERT INTO propietarios_casas (propietario_id, casa_ref) VALUES (?, ?)', propietarioId, referencia);
};
//* ----------------------- *//

//* ----------------------- *//
//? Leer los datos

export const obtenerPropietarios = async () => {
    const db = await abrirBaseDatos();
    return await db.getAllAsync<Propietario>('SELECT id, nombre FROM propietarios ORDER BY id');
};

//? Las casas de un propietario. El 'JOIN' une cada casa con sus filas de la tercera tabla,
//? y el 'WHERE' se queda solo con las de ese propietario.
export const obtenerCasasDePropietario = async (id: number) => {
    const db = await abrirBaseDatos();
    return await db.getAllAsync<Casa>(
        `SELECT casas.*
         FROM casas
         JOIN propietarios_casas ON propietarios_casas.casa_ref = casas.referencia_catastral
         WHERE propietarios_casas.propietario_id = ?`,
        id
    );
};

//* ----------------------- *//

//* ----------------------- *//
//? Borra la unión entre un propietario y una casa. Solo se toca la tercera tabla,
//? así que el propietario y la casa siguen guardados.
//? El 'AND' es importante: sin él se borrarían todas las casas de ese propietario.
//
//? 'changes' es el número de filas borradas. Si es 0, es que no estaban asociados.
export const eliminarAsociacion = async (propietarioId: number, referencia: string) => {
    const db = await abrirBaseDatos();
    const resultado = await db.runAsync(
        'DELETE FROM propietarios_casas WHERE propietario_id = ? AND casa_ref = ?',
        propietarioId, referencia
    );
    return resultado.changes;
};
//* ----------------------- *//

//* ----------------------- *//
//? Devuelve todas las casas guardadas
export const obtenerCasas = async () => {
    const db = await abrirBaseDatos();
    return await db.getAllAsync<Casa>('SELECT * FROM casas ORDER BY referencia_catastral');
};

//? Guarda varias casas en una sola transacción: o se guardan todas, o no se guarda ninguna.
//? Si falla una, SQLite deshace también las que ya había guardado antes en el 'for'.
//
//? Se usa 'withTransactionAsync' porque 'withExclusiveTransactionAsync' no funciona en el navegador.
export const saveAtOnce = async (casas: Casa[]) => {
    const db = await abrirBaseDatos();
    await db.withTransactionAsync(async () => {
        for (const casa of casas) {
            await db.runAsync(
                'INSERT INTO casas (referencia_catastral, direccion) VALUES (?, ?)',
                casa.referencia_catastral, casa.direccion
            );
        }
    });
};
//* ----------------------- *//