import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { guardarPropietario } from '@/db/propietarios';

export default function Propietarios() {
    const [nombre, setNombre] = useState('');
    const [mensaje, setMensaje] = useState('');

    //* ------------------------ *//
    //? Guardar el propietario y mostrar su id, que se necesita en la pestaña «Asociar»
    const guardar = async () => {
        if (nombre.trim() === '') {
            setMensaje('Escribe un nombre.');
            return;
        }

        try {
            const id = await guardarPropietario(nombre.trim());
            setMensaje(nombre.trim() + ' se ha guardado con el id ' + id);
            setNombre('');
        } catch {
            setMensaje('No se pudo guardar el propietario.');
        }
    };
    //* ------------------------ *//

    return (
        <View style={styles.contenedor}>
            <TextInput style={styles.input} placeholder="Nombre" value={nombre} onChangeText={setNombre} />
            <Button title="Guardar" onPress={guardar} />
            <Text>{mensaje}</Text>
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
});