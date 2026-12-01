import { useState } from 'react';
import { Alert, Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

//* ---------------------- *//
//? Creamos la entidad con los datos del diario (añadimos un icono extra para tener "varios")
type Entrada = {
    id: string;
    texto: string;
    fecha: string;
    icono: 'happy-outline' | 'sad-outline' | 'heart-outline' | 'chatbubble-outline';
};
//* ---------------------- *//

export default function InsertarEmoticonosScreen() {
    const [texto, setTexto] = useState('');
    const [lista, setLista] = useState<Entrada[]>([]);

    //* -------------------------- *//
    //? Función para añadir el emoticono al final del texto actual
    const insertarEmoticono = (emoticono: string) => {
        setTexto((actual) => actual + emoticono);
    };
    //* -------------------------- *//

    const guardar = () => {
        if (!texto.trim()) {
            Alert.alert('Error', 'Escribe algo primero');
            return;
        }

        //* -------------------------- *//
        // Elegimos el icono según la secuencia que contenga el texto
        let iconoElegido: 'happy-outline' | 'sad-outline' | 'heart-outline' | 'chatbubble-outline' = 'chatbubble-outline';

        if (texto.includes(':-)')) {
            iconoElegido = 'happy-outline'; // Carita feliz
        } else if (texto.includes(':-(')) {
            iconoElegido = 'sad-outline'; // Carita triste
        } else if (texto.includes('<3')) {
            iconoElegido = 'heart-outline'; // Corazón
        }
        //* -------------------------- *//

        // Sacamos la fecha y la hora actual (incluidos los segundos)
        const ahora = new Date();
        const fechaConSegundos = `${ahora.toLocaleDateString()} ${ahora.toLocaleTimeString()}`;

        // Creamos el objeto con todos los datos de la nueva entrada
        const nuevaEntrada: Entrada = {
            id: Date.now().toString(),
            texto: texto.trim(),
            fecha: fechaConSegundos,
            icono: iconoElegido,
        };

        //* -------------------------- *//
        //? Guardamos y limpiamos
        setLista([nuevaEntrada, ...lista]);
        setTexto('');
        //* -------------------------- *//
    };

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Insertar emoticonos</Text>

            {/* Fila de iconos pulsables encima del TextInput */}
            <View style={styles.filaIconos}>
                <Pressable style={styles.botonIcono} onPress={() => insertarEmoticono(' :-)')}>
                    <Ionicons name="happy-outline" size={28} color="#2e7d32" />
                </Pressable>

                <Pressable style={styles.botonIcono} onPress={() => insertarEmoticono(' :-(')}>
                    <Ionicons name="sad-outline" size={28} color="#c62828" />
                </Pressable>

                <Pressable style={styles.botonIcono} onPress={() => insertarEmoticono(' <3')}>
                    <Ionicons name="heart-outline" size={28} color="#d81b60" />
                </Pressable>
            </View>

            <TextInput
                style={styles.input}
                placeholder="Escribe aquí o pulsa un icono arriba..."
                value={texto}
                onChangeText={setTexto}
            />

            <Button title="Añadir al diario" onPress={guardar} />

            <FlatList
                style={styles.lista}
                data={lista}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.tarjeta}>
                        <Ionicons name={item.icono} size={28} color="#333" />
                        <View style={styles.textos}>
                            <Text style={styles.fecha}>{item.fecha}</Text>
                            <Text style={styles.mensaje}>{item.texto}</Text>
                        </View>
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
        backgroundColor: '#f5f5f5',
        gap: 10,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    filaIconos: {
        flexDirection: 'row',
        gap: 12,
    },
    botonIcono: {
        backgroundColor: 'white',
        padding: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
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
    textos: {
        flex: 1,
    },
    fecha: {
        fontSize: 12,
        color: 'gray',
    },
    mensaje: {
        fontSize: 16,
    },
});
