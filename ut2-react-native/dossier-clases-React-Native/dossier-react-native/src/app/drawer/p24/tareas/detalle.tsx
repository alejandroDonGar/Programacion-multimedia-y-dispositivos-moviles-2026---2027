import { router, useLocalSearchParams } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useTareas } from '../../../../context/TareasContext';

export default function DetalleTareaP24() {
    const { id } = useLocalSearchParams<{ id?: string }>();
    const { tareas, setTareas } = useTareas();

    const tarea = tareas.find(t => t.id === Number(id));

    if (!tarea) {
        return (
            <View style={styles.contenedor}>
                <Text>No se encontró la tarea.</Text>
            </View>
        );
    }

    const eliminar = () => {
        setTareas(tareas.filter(t => t.id !== tarea.id));
        router.back();
    };

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>{tarea.texto}</Text>
            <Text style={styles.estado}>
                Estado: {tarea.completada ? 'Completada' : 'Pendiente'}
            </Text>

            <Button title="Eliminar tarea" color="#c62828" onPress={eliminar} />
            <Button title="Volver" onPress={() => router.back()} />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 16 },
    titulo: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
    estado: { fontSize: 16, color: '#555' },
});
