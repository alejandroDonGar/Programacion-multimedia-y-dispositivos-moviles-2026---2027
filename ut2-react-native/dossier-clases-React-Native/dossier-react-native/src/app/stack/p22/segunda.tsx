import { Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

export default function SegundaPantallaScreen22() {
    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Pantalla Segundaria</Text>
            <Text style={styles.subtitulo}>Aquí también cambia jeje</Text>
            <Button title="Volver atrás" onPress={() => router.back()} />
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
        gap: 12,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    subtitulo: {
        fontSize: 15,
        color: '#555',
        textAlign: 'center',
        marginBottom: 10,
    },
});