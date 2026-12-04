import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

//? Primera pantalla de la pestaña Inicio. El botón abre el detalle.
export default function InicioScreen() {
    return (
        <View style={{ flex: 1, padding: 16, gap: 10, backgroundColor: '#f5f5f5' }}>
            <Text>Pantalla Inicio</Text>
            <Button title="Ver detalle" onPress={() => router.push('/tabs/p27/detalle')} />
        </View>
    );
}