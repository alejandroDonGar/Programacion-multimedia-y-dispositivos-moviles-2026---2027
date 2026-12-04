import { useLocalSearchParams } from 'expo-router';
import { WebView } from 'react-native-webview';

//? 'WebView' muestra una página web dentro de la app.
//? La dirección llega como parámetro, así que esta pantalla sirve para cualquier página.
export default function PaginaWebScreen() {
    const { url } = useLocalSearchParams<{ url: string }>();

    return <WebView source={{ uri: url }} style={{ flex: 1 }} />;
}