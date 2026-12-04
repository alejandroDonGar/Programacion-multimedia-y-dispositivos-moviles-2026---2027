import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';

export default function LocalizacionScreen() {
    //? Un solo texto para todo: el permiso, las coordenadas o el error
    const [mensaje, setMensaje] = useState('Todavía no hay ubicación');

    //* ----------------------- *//
    //? Muestra la ventana del móvil que pregunta si dejamos usar la ubicación.
    //? 'Foreground' significa que solo se usa con la app abierta.
    //? 'granted' quiere decir que el usuario ha aceptado.
    const pedirPermiso = async () => {
        const permiso = await Location.requestForegroundPermissionsAsync();
        if (permiso.status === 'granted') {
            setMensaje('Permiso concedido');
        } else {
            setMensaje('Has rechazado el permiso. Sin él no se puede leer la ubicación.');
        }
    };
    //* ----------------------- *//

    //* ----------------------- *//
    //? Lee la posición actual. Si no hay permiso o el GPS está apagado,
    //? da un error y se salta al 'catch'.
    const obtenerUbicacion = async () => {
        setMensaje('Buscando ubicación...');
        try {
            const posicion = await Location.getCurrentPositionAsync();
            //? '\n' es un salto de línea
            setMensaje('Latitud: ' + posicion.coords.latitude + '\nLongitud: ' + posicion.coords.longitude);
        } catch {
            setMensaje('No se pudo obtener la ubicación. Revisa el permiso y el GPS.');
        }
    };
    //* ----------------------- *//

    return (
        <View style={styles.contenedor}>
            <Button title="Pedir permiso" onPress={pedirPermiso} />
            <Button title="Obtener ubicación" onPress={obtenerUbicacion} />
            <Text style={styles.mensaje}>{mensaje}</Text>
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
    mensaje: {
        fontSize: 16,
    },
});