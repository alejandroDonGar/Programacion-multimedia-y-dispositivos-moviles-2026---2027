import { Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

export default function PrimeraPantallaP21() {
    //* ------------------- *//
    //? Navegación entre pantallas
    //
    //? A diferencia de la practica 20, aqui no usamos 'Link' dentro del boton sino una funcion
    //? externa para navegar entre pantalla. Función que viene dentro del mismo import 'expo-router'
    const irATercera = () => {
        router.push({
            pathname: '/stack/p21/tercera',
            params: { userName: 'Alejandro' },
        });
    };

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Pantalla Inicio</Text>
            <Text style={styles.subtitulo}>Elige la pantalla a la que ir</Text>

            {/* Para la segunta pantalla no hace falta funcion externa porque aqui no usamos ningun parametro */}
            {/* Para no tener tantas lineas de codigo dentro del return y no ensuciar el codigo, se saca cuando tengamos parametros */}
            <Button title="Segunda Pantalla" onPress={() => router.push('/stack/p21/segunda')}/>

            {/* Aqui como tenemos la variable del nombre, mejor la sacamos fuera y aqui solo la llamamos */}
            <Button title="Tercera Pantalla" onPress={irATercera}/>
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