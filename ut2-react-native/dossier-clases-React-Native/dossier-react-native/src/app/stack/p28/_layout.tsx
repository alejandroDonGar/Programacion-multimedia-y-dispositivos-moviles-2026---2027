import { Stack } from 'expo-router';

//? Dos pantallas: la lista y el detalle, que se abre encima
export default function LayoutP28() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Lista de Pokémon' }} />
            <Stack.Screen name="[nombre]" options={{ title: 'Detalle' }} />
        </Stack>
    );
}