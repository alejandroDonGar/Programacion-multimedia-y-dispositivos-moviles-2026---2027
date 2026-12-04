import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { guardarPersona, obtenerPersonas, Persona } from '@/db/personas';

export default function ListarPersonasScreen() {
    const [nombre, setNombre] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [personas, setPersonas] = useState<Persona[]>([]);

    //* ----------------------- *//
    //? Lee las personas de la base de datos y las pone en la lista.
    //? Se usa dos veces: al entrar en la pantalla y después de guardar.
    const actualizarLista = async () => {
        try {
            setPersonas(await obtenerPersonas());
        } catch {
            setMensaje('No se pudieron leer las personas.');
        }
    };

    //? Los corchetes vacíos hacen que se ejecute una sola vez, al entrar en la pantalla
    useEffect(() => {
        actualizarLista();
    }, []);
    //* ----------------------- *//

    //* ----------------------- *//
    //? Guardar en la base de datos el nombre escrito
    const guardar = async () => {
        if (nombre.trim() === '') {
            setMensaje('Escribe un nombre.');
            return;
        }

        try {
            await guardarPersona(nombre.trim());
            setMensaje('');
            setNombre('');
            //? La lista no cambia sola al guardar. Hay que volver a leer la base de datos.
            await actualizarLista();
        } catch {
            setMensaje('No se pudo guardar la persona.');
        }
    };
    //* ----------------------- *//

    return (
        <View style={styles.contenedor}>
            <TextInput style={styles.input} placeholder="Nombre" value={nombre} onChangeText={setNombre}/>
            <Button title="Guardar" onPress={guardar} />
            <Text>{mensaje}</Text>

            {/* El id es un número y 'keyExtractor' necesita un texto, por eso el 'toString' */}
            <FlatList
                data={personas}
                keyExtractor={(item) => item.id.toString()}
                ListEmptyComponent={<Text>Todavía no hay personas guardadas.</Text>}
                renderItem={({ item }) => (
                    <Text style={styles.persona}>{item.id} - {item.nombre}</Text>
                )}/>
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
    persona: {
        backgroundColor: 'white',
        padding: 12,
        marginBottom: 8,
    },
});