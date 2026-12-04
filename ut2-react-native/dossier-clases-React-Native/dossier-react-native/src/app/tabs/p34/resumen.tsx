import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useIsFocused } from 'expo-router';
import { buscarProductos, Categoria, obtenerCategorias, Producto } from '@/db/productos';

export default function Resumen() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [productos, setProductos] = useState<Producto[]>([]);
    const [error, setError] = useState(false);
    const abierta = useIsFocused();

    //* ------------------------ *//
    //? Cargar las categorías y los productos cada vez que se abre la pestaña.
    //? Son las mismas funciones que usan las otras pestañas. A 'buscarProductos' se le pasan
    //? los filtros vacíos para que devuelva todos los productos, ordenados por nombre.
    useEffect(() => {
        const cargarDatos = async () => {
            try {
                setCategorias(await obtenerCategorias());
                setProductos(await buscarProductos('', 0, 999999, true));
                setError(false);
            } catch {
                setError(true);
            }
        };
        if (abierta) cargarDatos();
    }, [abierta]);
    //* ------------------------ *//

    //* ------------------------ *//
    //? La FlatList recorre las categorías. Dentro de cada una, 'filter' se queda solo con
    //? sus productos y 'map' los muestra uno debajo de otro.
    return (
        <View style={styles.contenedor}>
            {error && <Text>No se pudieron leer los datos.</Text>}

            <FlatList
                data={categorias}
                keyExtractor={(item) => item.id.toString()}
                ListEmptyComponent={<Text>Todavía no hay categorías.</Text>}
                renderItem={({ item }) => (
                    <View style={styles.categoria}>
                        <Text style={styles.nombre}>{item.nombre}</Text>
                        {productos
                            .filter((producto) => producto.categoria === item.nombre)
                            .map((producto) => (
                                <Text key={producto.id}>{producto.nombre} - {producto.precio} €</Text>
                            ))}
                    </View>
                )}
            />
        </View>
    );
    //* ------------------------ *//
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 16,
        gap: 10,
        backgroundColor: '#f5f5f5',
    },
    categoria: {
        backgroundColor: 'white',
        padding: 12,
        marginBottom: 8,
    },
    nombre: {
        fontWeight: 'bold',
    },
});