import { Drawer } from 'expo-router/drawer';
import { TareasProvider } from '@/app/stack/p23/TareasContext';

export default function LayoutP24() {

    //* ------------------------ *//
    //? El 'Drawer' es el menú lateral. Cada 'Drawer.Screen' es una opción de ese menú.
    //? El 'name' tiene que ser igual que el nombre del archivo o de la carpeta.
    //
    //? El 'TareasProvider' es el de la práctica 23. Envuelve todo el menú para que
    //? la lista y el detalle compartan las mismas tareas.
    return (
        <TareasProvider>
            <Drawer>
                <Drawer.Screen name="(tareas)" options={{ title: 'Tareas' }} />
                <Drawer.Screen name="about" options={{ title: 'About' }} />
            </Drawer>
        </TareasProvider>
    )
    //* ------------------------ *//
}