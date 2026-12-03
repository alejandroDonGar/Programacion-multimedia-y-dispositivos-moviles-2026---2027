import { Drawer } from 'expo-router/drawer';
import { TareasProvider } from '../../../context/TareasContext';

export default function LayoutDrawerP24() {
  return (
    <TareasProvider>
      <Drawer>
        <Drawer.Screen
          name="tareas"
          options={{
            title: 'Mis Tareas',
            drawerLabel: 'Tareas',
            headerShown: false, // Ocultamos la cabecera del Drawer para que mande la del Stack
          }}
        />
        <Drawer.Screen
          name="about"
          options={{
            title: 'Acerca de',
            drawerLabel: 'About',
          }}
        />
      </Drawer>
    </TareasProvider>
  );
}
