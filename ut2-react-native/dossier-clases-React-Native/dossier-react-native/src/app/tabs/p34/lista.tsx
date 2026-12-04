import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useIsFocused } from 'expo-router';
import { buscarProductos, Producto } from '@/db/productos';

export default function ListaProductos() {
    const [texto, setTexto] = useState('');
    const [minimo, setMinimo] = useState('');
    const [maximo, setMaximo] = useState('');
    const [ordenar, setOrdenar] = useState(false);
    const [productos, setProductos] = useState<Producto[]>([]);
    const [error, setError] = useState(false);

    //? Es true cuando esta pestaña está abierta, y false cuando se está en la otra
    const abierta = useIsFocused();

    //* ------------------------ *//
    //? Buscar los productos en la base de datos.
    //? Se repite cada vez que cambia algo de los corchetes del final: un filtro o la pestaña.
    //? 'abierta' hace falta porque las pestañas no se cierran al cambiar de una a otra.
    //? Sin ella, un producto recién añadido no aparecería al volver aquí.
    useEffect(() => {
        const cargarProductos = async () => {
            try {
                //? Si no hay precio mínimo se usa 0, y si no hay máximo, un número muy alto
                const precioMinimo = minimo === '' ? 0 : Number(minimo.replace(',', '.'));
                const precioMaximo = maximo === '' ? 999999 : Number(maximo.replace(',', '.'));
                setProductos(await buscarProductos(texto, precioMinimo, precioMaximo, ordenar));
                setError(false);
            } catch {
                setError(true);
            }
        };
        if (abierta) cargarProductos();
    }, [texto, minimo, maximo, ordenar, abierta]);
    //* ------------------------ *//

    return (
        <View style={styles.contenedor}>
            <TextInput style={styles.input} placeholder="Buscar por nombre" value={texto} onChangeText={setTexto} />
            <TextInput style={styles.input} placeholder="Precio mínimo" value={minimo} onChangeText={setMinimo} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Precio máximo" value={maximo} onChangeText={setMaximo} keyboardType="numeric" />
            <View style={styles.fila}>
                <Text>Ordenar por nombre</Text>
                <Switch value={ordenar} onValueChange={setOrdenar} />
            </View>
            {error && <Text>No se pudieron leer los productos.</Text>}

            <FlatList
                data={productos}
                keyExtractor={(item) => item.id.toString()}
                ListEmptyComponent={<Text>No hay productos.</Text>}
                renderItem={({ item }) => (
                    <View style={styles.producto}>
                        <Text style={styles.nombre}>{item.nombre}</Text>
                        <Text>{item.precio} € - Stock: {item.stock}</Text>
                        <Text>Categoría: {item.categoria ?? 'ninguna'}</Text>
                        {item.descontinuado === 1 && <Text>Descontinuado</Text>}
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
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
    },
    fila: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    producto: {
        backgroundColor: 'white',
        padding: 12,
        marginBottom: 8,
    },
    nombre: {
        fontWeight: 'bold',
    },
});