import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useIsFocused } from 'expo-router';
import { Casa, obtenerCasasDePropietario, obtenerPropietarios, Propietario } from '@/db/propietarios';

//? Un propietario (id y nombre) y, además, la lista de sus casas
type PropietarioConCasas = Propietario & { casas: Casa[] };

export default function Lista() {
    const [propietarios, setPropietarios] = useState<PropietarioConCasas[]>([]);
    const [error, setError] = useState(false);
    const abierta = useIsFocused();

    //* ------------------------ *//
    //? Cargar los propietarios cada vez que se abre la pestaña.
    //? El 'for' los recorre uno a uno, busca las casas de cada uno y lo añade todo a la lista.
    useEffect(() => {
        const cargarLista = async () => {
            try {
                const lista: PropietarioConCasas[] = [];
                for (const propietario of await obtenerPropietarios()) {
                    const casas = await obtenerCasasDePropietario(propietario.id);
                    lista.push({ ...propietario, casas: casas });
                }
                setPropietarios(lista);
                setError(false);
            } catch {
                setError(true);
            }
        };
        if (abierta) cargarLista();
    }, [abierta]);
    //* ------------------------ *//

    return (
        <View style={styles.contenedor}>
            {error && <Text>No se pudieron leer los datos.</Text>}

            <FlatList
                data={propietarios}
                keyExtractor={(item) => item.id.toString()}
                ListEmptyComponent={<Text>Todavía no hay propietarios.</Text>}
                renderItem={({ item }) => (
                    <View style={styles.propietario}>
                        <Text style={styles.nombre}>{item.id} - {item.nombre}</Text>
                        {item.casas.map((casa) => (
                            <Text key={casa.referencia_catastral}>{casa.referencia_catastral} - {casa.direccion}</Text>
                        ))}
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
        gap: 10,
        backgroundColor: '#f5f5f5',
    },
    propietario: {
        backgroundColor: 'white',
        padding: 12,
        marginBottom: 8,
    },
    nombre: {
        fontWeight: 'bold',
    },
});