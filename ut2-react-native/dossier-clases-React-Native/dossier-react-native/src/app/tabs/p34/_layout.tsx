import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function LayoutP34() {
    //* ------------------------ *//
    //? Dos pestañas: 'index' para añadir productos y 'lista' para consultarlos
    return (
        <Tabs>
            <Tabs.Screen name="index" options={{ title: 'Añadir', tabBarIcon: () => <Ionicons name="add-circle-outline" size={24} color="gray" /> }} />
            <Tabs.Screen name="lista" options={{ title: 'Productos', tabBarIcon: () => <Ionicons name="list-outline" size={24} color="gray" /> }} />
            <Tabs.Screen name="categorias" options={{ title: 'Categorías', tabBarIcon: () => <Ionicons name="pricetag-outline" size={24} color="gray" /> }} />
            <Tabs.Screen name="resumen" options={{ title: 'Resumen', tabBarIcon: () => <Ionicons name="albums-outline" size={24} color="gray" /> }} />
        </Tabs>
    );
    //* ------------------------ *//
}