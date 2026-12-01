import { Stack } from 'expo-router';

//* ------------------- *//
//? Igual que la practica 20, hacemos el 'Stack' de cada pantalla dentro de la tarjeta
export default function LayoutP21() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: '#1976d2' },
                headerTintColor: '#fff',
                headerTitleAlign: 'center',
            }}
        >
            <Stack.Screen name="index" options={{ title: 'Primera pantalla' }}/>
            <Stack.Screen name="segunda" options={{ title: 'Segunda pantalla' }}/>
            <Stack.Screen name="tercera" options={{ title: 'Tercera pantalla' }}/>
        </Stack>
    );
}
//* ------------------- *//