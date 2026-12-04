import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

//? Se abre encima de Inicio. 'router.back()' la cierra y vuelve a la pantalla anterior.
export default function DetalleScreen() {
    return (
        <View style={{ flex: 1, padding: 16, gap: 10, backgroundColor: '#f5f5f5' }}>
            <Text>Pantalla Detalle</Text>
            <Button title="Volver" onPress={() => router.back()} />
        </View>
    );
}