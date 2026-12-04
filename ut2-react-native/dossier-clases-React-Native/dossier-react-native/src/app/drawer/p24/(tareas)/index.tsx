import { useState } from 'react';
import { router } from 'expo-router';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTareas } from '@/app/stack/p23/TareasContext';

export default function TareasScreen() {
    //? La lista compartida del Context
    const { tareas, setTareas } = useTareas(); 

    //? Lo que se va escribiendo en el campo
    const [texto, setTexto] = useState('');    

    //* ----------------------- *//
    //? Funcion para añadir una nueva tarea a la lista
    const agregarTarea = () => {
        if (!texto.trim()) return;
        
        const tareaNueva = {
            id: Date.now(),
            texto: texto,
            completada: false,
        };

        setTareas([...tareas, tareaNueva]);
        setTexto(''); //? Deja el campo vacío para escribir otra
    };
    //* ----------------------- *//

    //* ----------------------- *//
    //? Abrir el detalle. Solo se envía el 'id', y la otra pantalla busca la tarea con él.
    const verDetalle = (id: number) => {
        router.push({ 
            pathname: '/drawer/p24/detalle',
            params: { id: id } 
        });
    };
    //* ----------------------- *//

    return (
        <View style={styles.contenedor}>
            <TextInput style={styles.input} placeholder="Escribe una tarea..." value={texto} onChangeText={setTexto} />
            <Button title="Añadir" onPress={agregarTarea} />
            <FlatList
                data={tareas}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Text style={styles.tarea} onPress={() => verDetalle(item.id)}>
                        {item.texto}
                    </Text>
                )}
            />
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
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
    },
    tarea: {
        backgroundColor: 'white',
        padding: 12,
        marginBottom: 8,
    },
});