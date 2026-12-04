import { useState } from 'react';
import { useTareas } from './TareasContext';
import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function FormularioTareaScreen() {
    const { tareas, setTareas } = useTareas();
    const { id } = useLocalSearchParams<{ id?: string }>();

    //* ----------------------- *//
    //? Dentro del formulario -> Recibimos una peticion con 'id' x.
    //? La variable 'tareaEditar' busca la tarea relacionada con el id recien llegado
    //? El 'useState' hace que, si la tareaEditar ya existe, se le crea el campo texto.
    //? Si no existe la tareaEditar, se coge el id, y se le asigna el valor al campo ''.
    //
    //? Sirve tanto para crear como para actualizar
    const tareaEditar = tareas.find((tarea) => tarea.id === Number(id));
    const [texto, setTexto] = useState(tareaEditar ? tareaEditar.texto : '');
    //* ----------------------- *//

    //* ----------------------- *//
    //? Guardar una nueva tarea
    const guardarTarea = () => {
        //? Comprobar que el campo está vacío. 
        if (!texto.trim()) {
            Alert.alert('Error', 'Primero escribe algo porfa');
            return;
        }

        //? Si lo que estamos haciendo es editar la tarea, lo unico que hacemos es
        //? cambiar el texto con la variable 'tareaEditar' de antes.
        if (tareaEditar) {
            const nuevaLista = tareas.map((tarea) => {
                if (tarea.id === tareaEditar.id) {
                    return { ...tarea, texto: texto.trim() };
                }
                return tarea; 
            });
            setTareas(nuevaLista);
        } else {

            //? Si no estamos editando y el campo esta relleno, creamos por fin la tarea nueva.
            //? Luego guardamos la informacion en la lista de tareas.
            const tareaNueva = {
                id: Date.now(),
                texto: texto.trim(),
                completada: false
            };
            setTareas([tareaNueva, ...tareas]) //? Se copian todos los elementos de 'tareaNueva' y se
            //? añade como nuevo elemento al principio de la lista
        }

        //? Hacemos el 'router.back()' aqui para que al 
        //? terminar de guardar, la pantalla se cierre sola
        router.back();
    }
    //* ----------------------- *//

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>
                {tareaEditar ? 'Editar tarea' : 'Nueva tarea'}
            </Text>
            <TextInput style={styles.input} placeholder="Escribe una tarea..." value={texto} onChangeText={setTexto} />
            <Button title="Guardar" onPress={guardarTarea} />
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
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
    },
});