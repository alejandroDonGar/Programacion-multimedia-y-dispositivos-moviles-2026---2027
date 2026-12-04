import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function LayoutP27() {
    //* ------------------------ *//
    //? 'Tabs' son las pestañas de abajo. Cada 'Tabs.Screen' es una pestaña.
    //? El 'name' tiene que ser igual que el nombre del archivo o de la carpeta.
    //
    //? 'tabBarIcon' pone el icono. 'focused' es true si la pestaña está abierta:
    //? en ese caso sale el icono relleno, y si no, solo el borde ('outline').
    return (
        <Tabs>
            <Tabs.Screen name="(inicio)" options={{ title: 'Inicio', tabBarIcon: ({ focused }) => <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color="gray" /> }}/>
            <Tabs.Screen name="perfil" options={{ title: 'Perfil', tabBarIcon: ({ focused }) => <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color="gray" />,}}/>
        </Tabs>
    );
    //* ------------------------ *//
}