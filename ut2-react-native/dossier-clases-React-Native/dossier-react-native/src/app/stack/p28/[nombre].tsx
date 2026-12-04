import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import { pedirDatos } from '@/api/pokemon';

export default function DetallePokemonScreen() {
    const { nombre } = useLocalSearchParams<{ nombre: string }>(); //? El nombre que envió la lista

    //? 'any' significa "cualquier tipo". La API devuelve muchísimos datos de cada Pokémon
    //? y así no hay que escribir el tipo de todos.
    const [pokemon, setPokemon] = useState<any>(null);
    const [error, setError] = useState(false);

    //* ----------------------- *//
    //? Igual que en la lista, pero pidiendo un solo Pokémon.
    //? El '[nombre]' del final hace que se vuelva a pedir si cambia el nombre.
    useEffect(() => {
        const cargarPokemon = async () => {
            try {
                setPokemon(await pedirDatos('pokemon/' + nombre));
            } catch {
                setError(true);
            }
        };
        cargarPokemon();
    }, [nombre]);
    //* ----------------------- *//

    //? Si no hay error y todavía no hay Pokémon, es que sigue cargando
    if (error) return <Text style={styles.centro}>No se pudo cargar el Pokémon</Text>;
    if (!pokemon) return <ActivityIndicator size="large" style={styles.centro} />;

    return (
        <View style={styles.contenedor}>
            <Image style={styles.foto} source={{ uri: pokemon.sprites.other['official-artwork'].front_default }} />
            <Text style={styles.nombre}>{pokemon.name}</Text>
            <Text>Peso: {pokemon.weight / 10} kg</Text>
            <Text>Tipos: {pokemon.types.map((item: any) => item.type.name).join(', ')}</Text>
            <Text style={styles.subtitulo}>Sprites</Text>
            <View style={styles.sprites}>
                <Image style={styles.sprite} source={{ uri: pokemon.sprites.front_default }} />
                <Image style={styles.sprite} source={{ uri: pokemon.sprites.back_default }} />
                <Image style={styles.sprite} source={{ uri: pokemon.sprites.front_shiny }} />
            </View>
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
    foto: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'white',
        alignSelf: 'center',
    },
    nombre: {
        fontSize: 30,
        textAlign: 'center',
    },
    subtitulo: {
        fontSize: 18,
    },
    sprites: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: 'white',
    },
    sprite: {
        width: 90,
        height: 90,
    },
});