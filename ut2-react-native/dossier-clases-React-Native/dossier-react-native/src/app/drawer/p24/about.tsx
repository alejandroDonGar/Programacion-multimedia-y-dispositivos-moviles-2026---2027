import { StyleSheet, Text, View } from 'react-native';

//? Pantalla con mi información personal. Solo muestra textos.
export default function AboutScreen() {
    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Sobre mi</Text>
            <Text>Nombre: Alejandro Donate Garcia</Text>
            <Text>Curso: 2ºDAM</Text>
        </View>
    )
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