import { Text, View } from 'react-native';

//? Pestaña Perfil. No tiene Stack porque solo es una pantalla.
export default function PerfilScreen() {
    return (
        <View style={{ flex: 1, padding: 16, backgroundColor: '#f5f5f5' }}>
            <Text>Pantalla Perfil</Text>
        </View>
    );
}