import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { guardarPersona } from '../app/db/personas';

export default function GuardarPersonasScreen() {
    const [nombre, setNombre] = useState('');
    const [mensaje, setMensaje] = useState('');

    //* ----------------------- *//
    //? Guardar en la base de datos el nombre escrito
    const guardar = async () => {
        //? 'trim' quita los espacios de los lados. Así no se guarda un nombre vacío.
        if (nombre.trim() === '') {
            setMensaje('Escribe un nombre.');
            return;
        }

        try {
            const id = await guardarPersona(nombre.trim());
            setMensaje(nombre.trim() + ' se ha guardado con el id ' + id);
            //? Se vacía el campo para poder escribir otra persona
            setNombre('');
        } catch {
            setMensaje('No se pudo guardar la persona.');
        }
    };
    //* ----------------------- *//

    return (
        <View style={styles.contenedor}>
            <TextInput
                style={styles.input}
                placeholder="Nombre"
                value={nombre}
                onChangeText={setNombre}
            />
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