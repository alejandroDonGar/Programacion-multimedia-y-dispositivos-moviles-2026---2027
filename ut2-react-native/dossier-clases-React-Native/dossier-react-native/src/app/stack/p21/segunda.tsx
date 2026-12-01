import { Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

export default function SegundaPantallaP21() {
    const irATercera = () => {
        router.push({
            pathname: '/stack/p21/tercera',
            params: { userName: 'Aquilino' },
        });
    };

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Segunda Pantalla</Text>
            <Text style={styles.subtitulo}>Estamos en la segunda pantalla</Text>

            <Button title="Tercera pantalla como invitado" onPress={irATercera}/>

            {/* El 'router.back()' permite volver a la pantalla anterior en la pila donde estan almacenadas las pantallas */}
            <Button title="Volver atrás" onPress={() => router.back()}/>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
        gap: 12
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold'
    },
    subtitulo: {
        fontSize: 15,
        color: '#555',
        textAlign: 'center',
        marginBottom: 10
    }
});