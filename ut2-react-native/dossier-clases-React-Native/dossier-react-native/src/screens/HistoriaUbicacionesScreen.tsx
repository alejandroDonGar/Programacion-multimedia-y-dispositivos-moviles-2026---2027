import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

//? Lo que se guarda de cada posición. 'timestamp' es la fecha y hora en milisegundos.
type Posicion = { latitud: number; longitud: number; timestamp: number };

//* ----------------------- *//
//? Lee todas las posiciones guardadas en el móvil.
//? AsyncStorage solo guarda texto, y 'JSON.parse' convierte ese texto otra vez en una lista.
//? La primera vez no hay nada guardado, y entonces se devuelve una lista vacía.
const leerPosiciones = async (): Promise<Posicion[]> => {
    const texto = await AsyncStorage.getItem('posiciones');
    return texto ? JSON.parse(texto) : [];
};
//* ----------------------- *//

export default function HistorialUbicacionesScreen() {
    const [mensaje, setMensaje] = useState('');
    const [historial, setHistorial] = useState<Posicion[]>([]);

    //* ----------------------- *//
    //? Obtener la ubicación y guardarla
    const guardarUbicacion = async () => {
        //? Si el permiso ya está concedido, el móvil no vuelve a preguntar
        const permiso = await Location.requestForegroundPermissionsAsync();
        if (permiso.status !== 'granted') {
            setMensaje('Has rechazado el permiso. Sin él no se puede leer la ubicación.');
            return;
        }

        setMensaje('Buscando ubicación...');
        try {
            const actual = await Location.getCurrentPositionAsync();
            const nueva = {
                latitud: actual.coords.latitude,
                longitud: actual.coords.longitude,
                timestamp: actual.timestamp,
            };

            //? Primero se leen las posiciones antiguas y luego se guardan junto con la nueva.
            //? Si se guardara solo la nueva, se borraría todo el historial.
            const posiciones = await leerPosiciones();
            await AsyncStorage.setItem('posiciones', JSON.stringify([...posiciones, nueva]));

            setMensaje('Posición guardada: ' + nueva.latitud + ', ' + nueva.longitud);
        } catch {
            setMensaje('No se pudo guardar la ubicación. Revisa que el GPS esté encendido.');
        }
    };
    //* ----------------------- *//

    //* ----------------------- *//
    //? Leer las posiciones guardadas y mostrarlas en la lista
    const verHistorial = async () => {
        setHistorial(await leerPosiciones());
    };
    //* ----------------------- *//

    return (
        <View style={styles.contenedor}>
            <Button title="Obtener ubicación" onPress={guardarUbicacion} />
            <Text>{mensaje}</Text>

            <Button title="Historial" onPress={verHistorial} />
            <FlatList
                data={historial}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <View style={styles.posicion}>
                        <Text>Latitud: {item.latitud}</Text>
                        <Text>Longitud: {item.longitud}</Text>
                        <Text>Fecha: {new Date(item.timestamp).toLocaleString()}</Text>
                    </View>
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
    posicion: {
        backgroundColor: 'white',
        padding: 12,
        marginBottom: 8,
    },
});