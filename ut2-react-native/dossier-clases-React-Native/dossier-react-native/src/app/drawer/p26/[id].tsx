import { router, useLocalSearchParams } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';
import { mascotas } from '@/components/ListaMascotas';

export default function FichaScreen() {
    //* ------------------------ *//
    //? El archivo se llama '[id]' porque esa parte de la ruta cambia:
    //? '/drawer/p26/1' abre la mascota 1, '/drawer/p26/2' abre la 2...
    //? Así un solo archivo sirve para todas las mascotas.
    const { id } = useLocalSearchParams<{ id: string }>();
    const mascota = mascotas.find((item) => item.id === Number(id));
    //* ------------------------ *//

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>{mascota?.nombre}</Text>
            <Text>Raza: {mascota?.raza}</Text>
            <Text>Edad: {mascota?.edad} años</Text>
            <Button title="Volver" onPress={() => router.back()} />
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
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});