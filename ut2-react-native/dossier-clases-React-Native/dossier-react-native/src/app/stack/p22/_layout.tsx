import { Stack } from 'expo-router';

export default function LayoutP22() {
    return (
        <Stack 
            screenOptions={{
                headerStyle: { backgroundColor: '#216c76' },
                headerTintColor: '#fff',
                headerTitleAlign: 'center',
                headerBackVisible: false
            }}
        >
            <Stack.Screen name="index" options={{ title: 'Alejandro Donate García' }} />
            <Stack.Screen name="segunda" options={{ title: 'Alejandro - Segunda Pantalla' }} />
        </Stack>
    );
}