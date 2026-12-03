import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTareas } from '../../../../context/TareasContext';

export default function ListaTareasP24() {
    const { tareas, setTareas } = useTareas();
    const [texto, setTexto] = useState('');

    const agregarTarea = () => {
        if (!texto.trim()) {
            Alert.alert('Error', 'Escribe una tarea');
            return;
        }
        const nueva = { id: Date.now(), texto: texto.trim(), completada: false };
        setTareas([nueva, ...tareas]);
        setTexto('');
    };

    const alternarCompletada = (id: number) => {
        setTareas(tareas.map(t => (t.id === id ? { ...t, completada: !t.completada } : t)));
    };

    return (
        <View style={styles.contenedor}>
            <View style={styles.filaInput}>
                <TextInput
                    style={styles.input}
                    placeholder="Nueva tarea..."
                    value={texto}
                    onChangeText={setTexto}
                />
                <Button title="Añadir" onPress={agregarTarea} />
            </View>

            <FlatList
                data={tareas}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.tarjeta}>
                        <Pressable onPress={() => alternarCompletada(item.id)}>
                            <Ionicons name={item.completada ? 'checkbox-outline' : 'square-outline'} size={24} color="#1976d2"/>
                        </Pressable>

                        <Pressable
                            style={{ flex: 1 }}
                            onPress={() =>
                                router.push({
                                    pathname: '/drawer/p24/tareas/detalle',
                                    params: { id: item.id },
                                })
                            }
                        >
                            <Text style={[styles.texto, item.completada && styles.tachado]}>
                                {item.texto}
                            </Text>
                        </Pressable>
                        <Ionicons name="chevron-forward" size={20} color="gray" />
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 16,
        gap: 12
    },
    filaInput: {
        flexDirection: 'row',
        gap: 8
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        backgroundColor: 'white'
    },
    tarjeta: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 14,
        borderRadius: 8,
        marginBottom: 8,
        gap: 10,
    },
    texto: { fontSize: 16 },
    tachado: { textDecorationLine: 'line-through', color: 'gray' },
});
