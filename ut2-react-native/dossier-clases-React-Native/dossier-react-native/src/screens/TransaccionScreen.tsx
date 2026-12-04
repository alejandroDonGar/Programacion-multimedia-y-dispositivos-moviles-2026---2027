import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { Casa, obtenerCasas, saveAtOnce } from '@/db/propietarios';

//* ----------------------- *//
//? Caso correcto: dos casas distintas. Se guardan las dos.
const casasCorrectas: Casa[] = [
    { referencia_catastral: 'T1', direccion: 'Calle Luna 1' },
    { referencia_catastral: 'T2', direccion: 'Calle Luna 2' },
];

//? Caso con error: la segunda casa repite la referencia de la primera, y eso no está permitido.
//? T3 se llega a guardar, pero al fallar la segunda se deshace. No debe aparecer en la lista.
const casasConError: Casa[] = [
    { referencia_catastral: 'T3', direccion: 'Calle Luna 3' },
    { referencia_catastral: 'T3', direccion: 'Calle Luna 4' },
];
//* ----------------------- *//

export default function TransaccionScreen() {
    const [casas, setCasas] = useState<Casa[]>([]);
    const [mensaje, setMensaje] = useState('');
    const [guardando, setGuardando] = useState(false);

    //* ----------------------- *//
    //? Lee las casas para comprobar qué hay de verdad en la base de datos
    const actualizarLista = async () => {
        try {
            setCasas(await obtenerCasas());
        } catch {
            setMensaje('No se pudieron leer las casas.');
        }
    };

    useEffect(() => {
        actualizarLista();
    }, []);
    //* ----------------------- *//

    //* ----------------------- *//
    //? Guardar una lista de casas. Los dos botones usan esta función, cada uno con su lista.
    //? 'guardando' desactiva los botones mientras tanto, para no empezar dos transacciones a la vez.
    const guardar = async (lista: Casa[]) => {
        setGuardando(true);
        try {
            await saveAtOnce(lista);
            setMensaje('Se han guardado todas las casas.');
        } catch {
            setMensaje('Hay una referencia repetida. No se ha guardado ninguna casa.');
        }
        await actualizarLista();
        setGuardando(false);
    };
    //* ----------------------- *//

    return (
        <View style={styles.contenedor}>
            <Button title="Guardar casas correctas" onPress={() => guardar(casasCorrectas)} disabled={guardando} />
            <Button title="Guardar casas con error" onPress={() => guardar(casasConError)} disabled={guardando} />
            <Text>{mensaje}</Text>

            <FlatList
                data={casas}
                keyExtractor={(item) => item.referencia_catastral}
                ListEmptyComponent={<Text>Todavía no hay casas.</Text>}
                renderItem={({ item }) => (
                    <Text style={styles.casa}>{item.referencia_catastral} - {item.direccion}</Text>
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
    casa: {
        backgroundColor: 'white',
        padding: 12,
        marginBottom: 8,
    },
});