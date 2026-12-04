import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { XMLParser } from 'fast-xml-parser';

//? De cada noticia solo usamos el título y el enlace
type Noticia = { title: string; link: string };

export default function NoticiasScreen() {
    const [noticias, setNoticias] = useState<Noticia[]>([]);
    const [mensaje, setMensaje] = useState('Cargando noticias...');

    //* ----------------------- *//
    //? Al abrir la pantalla se piden las noticias, igual que los Pokémon de la práctica 28.
    //? La diferencia es que un RSS no es JSON, es XML (etiquetas parecidas a las de HTML).
    useEffect(() => {
        const cargarNoticias = async () => {
            try {
                const respuesta = await fetch('https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/tecnologia/portada');
                const xml = await respuesta.text(); //? 'text()' en vez de 'json()' porque llega como texto

                //? 'XMLParser' convierte el XML en un objeto de JavaScript.
                //? En un RSS las noticias están siempre en rss > channel > item.
                const datos = new XMLParser().parse(xml);
                setNoticias(datos.rss.channel.item);
            } catch {
                setMensaje('No se pudieron cargar las noticias');
            }
        };
        cargarNoticias();
    }, []);
    //* ----------------------- *//

    //* ----------------------- *//
    //? Abre la pantalla 'web' y le envía la dirección que tiene que mostrar
    const abrirWeb = (url: string) => {
        router.push({ pathname: '/stack/p31/web', params: { url: url } });
    };
    //* ----------------------- *//

    //? Mientras la lista está vacía se ve el mensaje: primero "Cargando" y, si falla, el error
    return (
        <View style={styles.contenedor}>
            <Button title="Abrir React Native" onPress={() => abrirWeb('https://reactnative.dev/')} />
            <FlatList
                data={noticias}
                keyExtractor={(item) => item.link}
                ListEmptyComponent={<Text>{mensaje}</Text>}
                renderItem={({ item }) => (
                    <View style={styles.noticia}>
                        <Text style={styles.titulo} onPress={() => abrirWeb(item.link)}>{item.title}</Text>
                        <Text style={styles.enlace} numberOfLines={1}>{item.link}</Text>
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
    noticia: {
        backgroundColor: 'white',
        padding: 12,
        marginBottom: 8,
    },
    titulo: {
        fontWeight: 'bold',
    },
    enlace: {
        color: '#1976d2',
    },
});