import { Stack } from 'expo-router';

//? Dos pantallas: la lista de noticias y la página web, que se abre encima
export default function LayoutP31() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Noticias' }} />
            <Stack.Screen name="web" options={{ title: 'Página web' }} />
        </Stack>
    );
}