import { StyleSheet, Text } from 'react-native';
import { Drawer, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from 'expo-router/drawer';

//* ------------------------ *//
//? Contenido personalizado del menú lateral.
//
//? 'props' es la información que nos da el Drawer: qué pantallas hay y cuál está abierta.
//? 'DrawerContentScrollView' es la caja del menú, que permite hacer scroll si no cabe todo.
//? 'DrawerItemList' dibuja los enlaces a las pantallas. Si se quita, los enlaces desaparecen.
function MenuPersonalizado(props: DrawerContentComponentProps) {
    return (
        <DrawerContentScrollView {...props}>
            <Text style={styles.titulo}>Menú de Alejandro</Text>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
}
//* ------------------------ *//

export default function LayoutP25() {
    //* ------------------------ *//
    //? 'screenOptions' son los estilos que comparten todas las pantallas del Drawer.
    //? 'drawerContent' cambia el menú que viene por defecto por el nuestro.
    return (
        <Drawer
            drawerContent={(props) => <MenuPersonalizado {...props} />}
            screenOptions={{
                drawerStyle: { width: 200, backgroundColor: '#d5ebff' }, //? Ancho y fondo del menú
                drawerActiveTintColor: '#1976d2',                        //? Texto de la opción abierta
                drawerInactiveTintColor: '#333',                         //? Texto de las demás opciones
                headerStyle: { backgroundColor: '#1976d2' },             //? Fondo de la cabecera
                headerTintColor: '#fff',                                 //? Texto e icono de la cabecera
            }}
        >
            <Drawer.Screen name="index" options={{ title: 'Inicio' }} />
            <Drawer.Screen name="about" options={{ title: 'About' }} />
        </Drawer>
    );
    //* ------------------------ *//
}

const styles = StyleSheet.create({
    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
});