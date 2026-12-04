import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { asociarCasa } from '@/db/propietarios';

export default function Asociar() {
    const [propietarioId, setPropietarioId] = useState('');
    const [referencia, setReferencia] = useState('');
    const [mensaje, setMensaje] = useState('');

    //* ------------------------ *//
    //? Unir a un propietario con una casa.
    //? No hay que comprobar aquí si existen: lo comprueba la base de datos, y si falta
    //? alguno de los dos da un error y no guarda nada.
    const asociar = async () => {
        try {
            await asociarCasa(Number(propietarioId), referencia.trim());
            setMensaje('La casa ' + referencia.trim() + ' se ha asociado al propietario ' + propietarioId);
            setPropietarioId('');
            setReferencia('');
        } catch {
            setMensaje('No se pudo asociar. Comprueba que existan los dos y que no estén ya asociados.');
        }
    };
    //* ------------------------ *//

    return (
        <View style={styles.contenedor}>
            <TextInput style={styles.input} placeholder="Id del propietario" value={propietarioId} onChangeText={setPropietarioId} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Referencia catastral" value={referencia} onChangeText={setReferencia} />
            <Button title="Asociar" onPress={asociar} />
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