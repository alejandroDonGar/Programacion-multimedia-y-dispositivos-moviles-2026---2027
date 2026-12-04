import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function LayoutP38() {
    return (
        <Tabs>
            <Tabs.Screen name="index" options={{ title: 'Propietarios', tabBarIcon: () => <Ionicons name="person-outline" size={24} color="gray" /> }} />
            <Tabs.Screen name="casas" options={{ title: 'Casas', tabBarIcon: () => <Ionicons name="home-outline" size={24} color="gray" /> }} />
            <Tabs.Screen name="asociar" options={{ title: 'Asociar', tabBarIcon: () => <Ionicons name="link-outline" size={24} color="gray" /> }} />
            <Tabs.Screen name="lista" options={{ title: 'Lista', tabBarIcon: () => <Ionicons name="list-outline" size={24} color="gray" /> }} />
            <Tabs.Screen name="eliminar" options={{ title: 'Eliminar', tabBarIcon: () => <Ionicons name="trash-outline" size={24} color="gray" /> }} />
        </Tabs>
    );
}