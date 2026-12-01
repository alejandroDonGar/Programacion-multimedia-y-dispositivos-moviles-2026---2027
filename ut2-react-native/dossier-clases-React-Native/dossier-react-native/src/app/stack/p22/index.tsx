import { Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

export default function PrimeraPantallaScreen22() {
    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Pantalla Principal</Text>
            <Text style={styles.subtitulo}>La cabecera está personalizada, ehh? ¿Mola verdad?</Text>
            <Button title="Pantalla Secundaria" onPress={() => router.push('/stack/p22/segunda')}/>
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
        textAlign: 'center',
    },
    subtitulo: {
        fontSize: 15,
        color: '#555',
        textAlign: 'center',
        marginBottom: 10,
    },
});