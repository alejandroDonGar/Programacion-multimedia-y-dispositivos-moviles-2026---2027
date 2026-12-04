import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { Categoria, guardarCategoria, obtenerCategorias } from '@/db/productos';

export default function Categorias() {
    const [nombre, setNombre] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    //* ------------------------ *//
    //? Lee las categorías de la base de datos y las pone en la lista
    const actualizarLista = async () => {
        try {
            setCategorias(await obtenerCategorias());
        } catch {
            setMensaje('No se pudieron leer las categorías.');
        }
    };

    //? Se ejecuta una sola vez, al entrar en la pestaña
    useEffect(() => {
        actualizarLista();
    }, []);
    //* ------------------------ *//

    //* ------------------------ *//
    //? Guardar la categoría escrita
    const guardar = async () => {
        if (nombre.trim() === '') {
            setMensaje('Escribe un nombre.');
            return;
        }

        try {
            await guardarCategoria(nombre.trim());
            setMensaje(nombre.trim() + ' se ha guardado.');
            setNombre('');
            await actualizarLista();
        } catch {
            //? Lo normal es llegar aquí porque la categoría está repetida
            setMensaje('No se pudo guardar. Comprueba que la categoría no exista ya.');
        }
    };
    //* ------------------------ *//

    return (
        <View style={styles.contenedor}>
            <TextInput style={styles.input} placeholder="Nombre de la categoría" value={nombre} onChangeText={setNombre} />
            <Button title="Guardar" onPress={guardar} />
            <Text>{mensaje}</Text>

            <FlatList
                data={categorias}
                keyExtractor={(item) => item.id.toString()}
                ListEmptyComponent={<Text>Todavía no hay categorías.</Text>}
                renderItem={({ item }) => (
                    <Text style={styles.categoria}>{item.id} - {item.nombre}</Text>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 16,
        gap: 10,
        backgroundColor: '#f5f5f5',
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
    },
    categoria: {
        backgroundColor: 'white',
        padding: 12,
        marginBottom: 8,
    },
});