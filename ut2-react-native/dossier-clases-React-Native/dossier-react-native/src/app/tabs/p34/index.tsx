import { useEffect, useState } from 'react';
import { Button, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useIsFocused } from 'expo-router';
import { Categoria, guardarProducto, obtenerCategorias } from '@/db/productos';

export default function AnadirProducto() {
    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState('');
    const [stock, setStock] = useState('');
    const [descontinuado, setDescontinuado] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    //? El id de la categoría elegida. Es null mientras no se elija ninguna.
    const [categoriaId, setCategoriaId] = useState<number | null>(null);
    const abierta = useIsFocused();

    //* ------------------------ *//
    //? Cargar las categorías al abrir la pestaña.
    //? Así aparecen también las que se acaban de crear en la pestaña «Categorías».
    useEffect(() => {
        const cargarCategorias = async () => {
            try {
                setCategorias(await obtenerCategorias());
            } catch {
                setMensaje('No se pudieron leer las categorías.');
            }
        };
        if (abierta) cargarCategorias();
    }, [abierta]);
    //* ------------------------ *//

    //* ------------------------ *//
    //? Comprobar los datos y guardar el producto
    const guardar = async () => {
        //? Un TextInput siempre da texto, así que hay que convertirlo en número.
        //? En español los decimales van con coma, pero JavaScript los necesita con punto.
        const precioNumero = Number(precio.replace(',', '.'));
        const stockNumero = parseInt(stock); //? 'parseInt' lo convierte en un número entero

        //? Si el texto no es un número sale 'NaN', que no es mayor que nada.
        //? Por eso se pregunta con '!': así también se detectan los textos que no son números.
        if (nombre.trim() === '' || !(precioNumero > 0) || !(stockNumero >= 0)) {
            setMensaje('Escribe un nombre, un precio y un stock correctos.');
            return;
        }

        try {
            await guardarProducto(nombre.trim(), precioNumero, stockNumero, descontinuado, categoriaId);
            setMensaje(nombre.trim() + ' se ha guardado.');
            //? Se vacía el formulario para poder escribir otro producto
            setNombre('');
            setPrecio('');
            setStock('');
            setDescontinuado(false);
            setCategoriaId(null);
        } catch {
            setMensaje('No se pudo guardar el producto.');
        }
    };
    //* ------------------------ *//

    return (
        <View style={styles.contenedor}>
            <TextInput style={styles.input} placeholder="Nombre" value={nombre} onChangeText={setNombre} />
            <TextInput style={styles.input} placeholder="Precio" value={precio} onChangeText={setPrecio} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Stock" value={stock} onChangeText={setStock} keyboardType="numeric" />
            <View style={styles.fila}>
                <Text>Descontinuado</Text>
                <Switch value={descontinuado} onValueChange={setDescontinuado} />
            </View>

            {/* Un botón por cada categoría. El de la elegida sale en azul. */}
            <Text>Categoría</Text>
            <View style={styles.fila}>
                {categorias.map((categoria) => (
                    <Pressable
                        key={categoria.id}
                        style={[styles.categoria, categoria.id === categoriaId && styles.elegida]}
                        onPress={() => setCategoriaId(categoria.id)}
                    >
                        <Text>{categoria.nombre}</Text>
                    </Pressable>
                ))}
            </View>

            <Button title="Guardar" onPress={guardar} />
            <Text>{mensaje}</Text>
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
        flexWrap: 'wrap', //? Si no caben en una línea, pasan a la siguiente
        gap: 10,
    },
    categoria: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
    },
    elegida: {
        backgroundColor: '#90caf9',
    },
});