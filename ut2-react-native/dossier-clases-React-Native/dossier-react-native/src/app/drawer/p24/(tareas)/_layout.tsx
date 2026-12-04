import { Stack } from 'expo-router';


export default function LayoutTareas() {

    //* ------------------------ *//
    //? El 'Stack' tiene su propia cabezera pero como 'Drawer' tambien la tiene,
    //? con 'headerShown: false' se oculta la del Stack para que no salgan las dos.
    return <Stack screenOptions={{ headerShown: false }}/>
    //* ------------------------ *//
}