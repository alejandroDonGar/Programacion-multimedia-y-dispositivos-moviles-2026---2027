import { router, useLocalSearchParams } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useTareas } from '@/app/stack/p23/TareasContext';

export default function DetalleScreen() {
    const { tareas, setTareas } = useTareas();

    //* ----------------------- *//
    //? Se recoge el 'id' que envió la lista y se busca la tarea que lo tiene.
    //? Los parámetros siempre llegan como texto, por eso se convierte con 'Number(id)'.
    const { id } = useLocalSearchParams<{ id: string }>();
    const tarea = tareas.find((item) => item.id === Number(id));
    //* ----------------------- *//

    //* ----------------------- *//
    //? Cambiar entre pendiente y completada.
    //? 'map' recorre la lista y crea otra nueva: cambia solo la tarea con este id
    //? y las demás las devuelve igual que estaban.
    const cambiarEstado = () => {
        const nuevaLista = tareas.map((item) => {
            if (item.id === Number(id)) {
                return { ...item, completada: !item.completada };
            }
            return item;
        });
        setTareas(nuevaLista);
    };
    //* ----------------------- *//

    //? El '?' de 'tarea?.texto' evita un error si no se encuentra la tarea
    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>{tarea?.texto}</Text>
            <Text>Estado: {tarea?.completada ? 'Completada' : 'Pendiente'}</Text>
            <Button title="Cambiar estado" onPress={cambiarEstado} />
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