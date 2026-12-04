import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { guardarCasa } from '@/db/propietarios';

export default function Casas() {
    const [referencia, setReferencia] = useState('');
    const [direccion, setDireccion] = useState('');
    const [mensaje, setMensaje] = useState('');

    //* ------------------------ *//
    //? Guardar la casa. Aquí el id no lo pone la base de datos: es la referencia catastral.
    const guardar = async () => {
        if (referencia.trim() === '' || direccion.trim() === '') {
            setMensaje('Escribe la referencia y la dirección.');
            return;
        }

        try {
            await guardarCasa(referencia.trim(), direccion.trim());
            setMensaje('La casa ' + referencia.trim() + ' se ha guardado.');
            setReferencia('');
            setDireccion('');
        } catch {
            //? Lo normal es llegar aquí porque la referencia está repetida
            setMensaje('No se pudo guardar. Comprueba que la referencia no exista ya.');
        }
    };
    //* ------------------------ *//

    return (
        <View style={styles.contenedor}>
            <TextInput style={styles.input} placeholder="Referencia catastral" value={referencia} onChangeText={setReferencia} />
            <TextInput style={styles.input} placeholder="Dirección" value={direccion} onChangeText={setDireccion} />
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