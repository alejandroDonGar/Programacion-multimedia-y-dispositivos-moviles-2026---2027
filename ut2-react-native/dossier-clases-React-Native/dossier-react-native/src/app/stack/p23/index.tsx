import { Button, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTareas } from './TareasContext';

export default function ListaTareasScreen() {
    const { tareas, setTareas } = useTareas();

    const marcarTareaComoCompletada = (id: number) => {
        //* ------------------ *//
        //? Para cambiar el valor del parametro 'completada' de la tarea,
        //? la buscamos por su id, y cambiamos el valor al contrario de 
        //? lo que esté con 'completada: !tarea.completada' 
        const nuevaLista = tareas.map((tarea) => {
            if (tarea.id === id) {
                return { ...tarea, completada: !tarea.completada };
            }
            return tarea;
        });
        setTareas(nuevaLista);
    };

    const eliminarTareaPorSuId = (id: number) => {
        //* ------------------ *//
        //? En vez de buscar la tarea con su id y eliminarla, aqui se crea 
        //? un lista nueva, y se añaden todas las tareas menos la que tenga 
        //? un id igual a 'id: number', asi eliminandola de la nueva lista
        const nuevaLista = tareas.filter((tarea) => tarea.id !== id);
        setTareas(nuevaLista);
        //* ------------------ *//
    }

    return (
        <View style={styles.contenedor}>
            <Button title="Nueva tarea" onPress={() => router.push('/stack/p23/formulario')} />
            <FlatList
                style={styles.lista}
                data={tareas}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.tarjeta}>
                        <Pressable style={styles.filaTexto} onPress={() => marcarTareaComoCompletada(item.id)}>
                            <Ionicons name={item.completada ? 'checkbox-outline' : 'square-outline'} size={24} color={item.completada ? 'green' : '#333'}/>
                            <Text style={[styles.texto, item.completada && styles.tachado]}> 
                                {item.texto}
                            </Text>
                        </Pressable>
                        <Pressable onPress={() => router.push({
                                    pathname: '/stack/p23/formulario',
                                    params: { id: item.id.toString() }})}>
                            <Ionicons name="pencil-outline" size={24} color="#1976d2" />
                        </Pressable>
                        <Pressable onPress={() => eliminarTareaPorSuId(item.id)}>
                            <Ionicons name="trash-outline" size={24} color="red" />
                        </Pressable>
                    </View>
            )}/>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
        gap: 10,
    },
    lista: {
        marginTop: 10,
    },
    tarjeta: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 12,
        borderRadius: 8,
        marginBottom: 8,
        gap: 12,
    },
    filaTexto: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    texto: {
        fontSize: 16,
        flex: 1,
    },
    tachado: {
        textDecorationLine: 'line-through',
        color: 'gray',
    },
});