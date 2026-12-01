import { Button, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function TerceraPantallaP21() {

    const { userName } = useLocalSearchParams<{ userName?: string }>();

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Tercera Pantalla</Text>
            <Text style={styles.titulo}>Hola, {userName ?? 'invitado'}</Text>
            <Button title="Volver atras" onPress={() => router.back()}/>
        </View>
    )
};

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