//* ------------------------ *//
//? Pide datos a la PokeAPI. La usan las dos pantallas y solo cambia el final de la ruta:
//
//? 'respuesta.ok' es false si el servidor da un error, por ejemplo si el Pokémon no existe.
export async function pedirDatos(ruta: string) {
    const respuesta = await fetch('https://pokeapi.co/api/v2/' + ruta);
    if (!respuesta.ok) {
        throw new Error('No se pudieron obtener los datos');
    }
    return respuesta.json();
}
//* ------------------------ *//