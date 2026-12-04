import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';

//* ------------------------ *//
//? Datos de las mascotas. Cada una tiene un 'id' distinto para poder encontrarla después.
//? Se exporta porque la pantalla de detalle también la necesita.
export const mascotas = [
    { id: 1, tipo: 'gato', nombre: 'Destructor de galaxias', raza: 'Naranja', edad: 3 },
    { id: 2, tipo: 'gato', nombre: 'Tornilla', raza: 'Persa', edad: 5 },
    { id: 3, tipo: 'perro', nombre: 'Firulais', raza: 'Samoyedo', edad: 2 },
    { id: 4, tipo: 'perro', nombre: 'Rocky', raza: 'Bóxer', edad: 7 },
];
//* ------------------------ *//

//* ------------------------ *//
//? Lista que usan las dos pantallas: Gatos y Perros.
//? Recibe el 'tipo' y con 'filter' se queda solo con las mascotas de ese tipo.
//? Así no hay que escribir la misma lista dos veces.
export default function ListaMascotas({ tipo }: { tipo: string }) {
    const lista = mascotas.filter((mascota) => mascota.tipo === tipo);

    //? Abre la ficha. El '[id]' de la ruta se cambia por el id de la mascota pulsada.
    const verDetalle = (id: number) => {
        router.push({ 
            pathname: '/drawer/p26/[id]', 
            params: { id: id } 
        });
    };

    return (
        <View style={styles.contenedor}>
            <FlatList
                data={lista}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Text style={styles.mascota} onPress={() => verDetalle(item.id)}>
                        {item.nombre}
                    </Text>
                )}
            />
        </View>
    );
}
//* ------------------------ *//

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    mascota: {
        backgroundColor: 'white',
        padding: 12,
        marginBottom: 8,
    },
});