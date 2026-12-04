import { Image, StyleSheet, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Drawer, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from 'expo-router/drawer';

//* ------------------------ *//
//? Menú personalizado, igual que en la práctica 25, pero con una foto encima del título.
function MenuMascotas(props: DrawerContentComponentProps) {
    return (
        <DrawerContentScrollView {...props}>
            <Image style={styles.foto} source={{ uri: 'https://images.dog.ceo/breeds/samoyed/n02111889_1363.jpg' }} />
            <Text style={styles.titulo}>Mascotas</Text>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
}
//* ------------------------ *//

export default function LayoutP26() {
    //* ------------------------ *//
    //? 'drawerIcon' pone un icono al lado de cada opción del menú.
    //
    //? La pantalla '[id]' es la ficha de una mascota. No queremos que salga en el menú,
    //? por eso se oculta con 'display: none'.
    //
    //? 'backBehavior="history"' hace que al volver se abra la última pantalla visitada.
    //? Sin esto, al volver desde un perro se abriría siempre la lista de gatos.
    return (
        <Drawer backBehavior="history" drawerContent={(props) => <MenuMascotas {...props} />}>
            <Drawer.Screen name="index" options={{ title: 'Gatos', drawerIcon: () => <MaterialCommunityIcons name="cat" size={24} color="gray" /> }}/>
            <Drawer.Screen name="perros" options={{ title: 'Perros', drawerIcon: () => <MaterialCommunityIcons name="dog" size={24} color="gray" /> }}/>
            <Drawer.Screen name="[id]" options={{ title: 'Ficha', drawerItemStyle: { display: 'none' } }} />
        </Drawer>
    );
    //* ------------------------ *//
}

const styles = StyleSheet.create({
    foto: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignSelf: 'center',
    },
    titulo: {
        textAlign: 'center',
        color: 'gray',
        marginVertical: 10,
    },
});