import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { pedirDatos } from '@/api/pokemon';

//? De cada Pokémon de la lista, la API solo da el nombre y la url
type Pokemon = { name: string; url: string };

export default function ListaPokemonScreen() {
    const [pokemons, setPokemons] = useState<Pokemon[]>([]);
    const [busqueda, setBusqueda] = useState('');
    const [cargando, setCargando] = useState(true); //? Empieza en true porque al abrir aún no hay datos
    const [error, setError] = useState(false);

    //* ----------------------- *//
    //? 'useEffect' ejecuta el código al abrir la pantalla.
    //? El '[]' del final significa que solo lo hace una vez.
    useEffect(() => {
        const cargarLista = async () => {
            //? Si algo falla dentro del 'try' (por ejemplo, no hay internet), se salta al 'catch'
            try {
                const datos = await pedirDatos('pokemon?limit=151');
                setPokemons(datos.results);
            } catch {
                setError(true);
            }
            setCargando(false); //? Haya ido bien o mal, ya ha terminado de cargar
        };
        cargarLista();
    }, []);
    //* ----------------------- *//

    //* ----------------------- *//
    //? La url acaba en el número del Pokémon: 'https://pokeapi.co/api/v2/pokemon/25/'
    //? 'split' corta el texto por cada '/' y el número queda en la posición 6.
    //? Con ese número se forma la dirección de su imagen.
    const imagen = (url: string) => {
        const numero = url.split('/')[6];
        return 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/' + numero + '.png';
    };
    //* ----------------------- *//

    //? Estados de carga y de error: se muestran en lugar de la lista
    if (cargando) return <ActivityIndicator size="large" style={styles.centro} />;
    if (error) return <Text style={styles.centro}>Error de conexión</Text>;

    //? Solo los Pokémon que contienen el texto buscado
    const filtrados = pokemons.filter((pokemon) => pokemon.name.includes(busqueda.toLowerCase()));

    //? 'ListEmptyComponent' es lo que muestra la FlatList cuando no hay resultados
    return (
        <View style={styles.contenedor}>
            <TextInput style={styles.input} placeholder="Buscar..." value={busqueda} onChangeText={setBusqueda} />
            <FlatList
                data={filtrados}
                keyExtractor={(item) => item.name}
                ListEmptyComponent={<Text>No hay resultados</Text>}
                renderItem={({ item }) => (
                    <Pressable style={styles.tarjeta} onPress={() => router.push({ pathname: '/stack/p28/[nombre]', params: { nombre: item.name } })}>
                        <Image style={styles.imagen} source={{ uri: imagen(item.url) }} />
                        <Text>{item.name}</Text>
                    </Pressable>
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
    centro: {
        margin: 40,
        textAlign: 'center',
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
    },
    tarjeta: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        marginBottom: 8,
    },
    imagen: {
        width: 70,
        height: 70,
    },
});