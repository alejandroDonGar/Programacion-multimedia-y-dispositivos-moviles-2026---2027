import { Stack } from 'expo-router';
import { DrawerToggleButton } from '@react-navigation/drawer';

export default function LayoutStackTareas() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Lista de Tareas',
          headerLeft: () => <DrawerToggleButton />,
        }}
      />
      <Stack.Screen
        name="detalle"
        options={{
          title: 'Detalle de Tarea',
        }}
      />
    </Stack>
  );
}
