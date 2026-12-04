import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { eliminarAsociacion } from '@/db/propietarios';

export default function Eliminar() {
    const [propietarioId, setPropietarioId] = useState('');
    const [referencia, setReferencia] = useState('');
    const [mensaje, setMensaje] = useState('');

    //* ------------------------ *//
    //? Borrar la asociación.
    //? Si no existe, SQLite no da ningún error: simplemente no borra nada.
    //? Por eso se mira cuántas filas se han borrado para saber qué mensaje mostrar.
    const eliminar = async () => {
        try {
            const borradas = await eliminarAsociacion(Number(propietarioId), referencia.trim());
            if (borradas === 0) {
                setMensaje('Ese propietario y esa casa no están asociados.');
                return;
            }
            setMensaje('La asociación se ha eliminado.');
            setPropietarioId('');
            setReferencia('');
        } catch {
            setMensaje('No se pudo eliminar la asociación.');
        }
    };
    //* ------------------------ *//

    return (
        <View style={styles.contenedor}>
            <TextInput style={styles.input} placeholder="Id del propietario" value={propietarioId} onChangeText={setPropietarioId} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Referencia catastral" value={referencia} onChangeText={setReferencia} />
            <Button title="Eliminar" onPress={eliminar} />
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