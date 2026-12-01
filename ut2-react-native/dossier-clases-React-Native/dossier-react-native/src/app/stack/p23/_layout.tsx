import { Stack } from 'expo-router';
import { TareasProvider } from './TareasContext';

export default function LayoutP23() {
    //* ------------------------ *//
    //? Se envuelve el Stack con el TareasProvider para que ambas pantallas compartan la misma lista
    return (
        <TareasProvider>
            <Stack>
                <Stack.Screen name="index" options={{ title: 'Lista de Tareas' }} />
                <Stack.Screen name="formulario" options={{ title: 'Tarea' }} />
            </Stack>
        </TareasProvider>
    )
    //* ------------------------ *//
}