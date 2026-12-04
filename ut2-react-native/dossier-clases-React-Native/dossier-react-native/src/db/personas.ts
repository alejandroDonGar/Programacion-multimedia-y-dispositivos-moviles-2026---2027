import * as SQLite from 'expo-sqlite';

//* ----------------------- *//
//? Abre la base de datos y prepara la tabla.
//? 'dossier.db' es el archivo donde se guarda todo. Si no existe, se crea solo.
//? 'IF NOT EXISTS' crea la tabla solo la primera vez. Las demás veces no hace nada,
//? y por eso la tabla no se duplica ni se borran las personas guardadas.
export const abrirBaseDatos = async () => {
    const db = await SQLite.openDatabaseAsync('dossier.db');
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS personas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL
        );
    `);
    return db;
};
//* ----------------------- *//

//* ----------------------- *//
//? Guarda una persona y devuelve el id que le ha puesto la base de datos.
//? El '?' es un hueco que SQLite rellena con el nombre. Así, lo que escribe el usuario
//? se trata siempre como texto y nunca como una orden SQL.
export const guardarPersona = async (nombre: string) => {
    const db = await abrirBaseDatos();
    const resultado = await db.runAsync('INSERT INTO personas (nombre) VALUES (?)', nombre);
    return resultado.lastInsertRowId;
};
//* ----------------------- *//

//* ----------------------- *//
//? Cómo es cada persona que devuelve la base de datos
export type Persona = { 
    id: number; 
    nombre: 
    string 
};

//? Devuelve todas las personas guardadas, ordenadas por id.
//? 'getAllAsync' ejecuta el SELECT y devuelve una lista. '<Persona>' le dice a TypeScript
//? qué datos trae cada elemento de esa lista.
export const obtenerPersonas = async () => {
    const db = await abrirBaseDatos();
    return await db.getAllAsync<Persona>('SELECT id, nombre FROM personas ORDER BY id');
};
//* ----------------------- *//