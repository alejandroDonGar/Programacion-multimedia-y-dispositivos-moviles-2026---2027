import { Stack } from 'expo-router';

export default function LayoutInicio() {
    //* ------------------------ *//
    //? Este Stack está dentro de la pestaña Inicio: el detalle se abre encima
    //? de esta pestaña y no afecta a la de Perfil.
    //
    //? Se oculta su cabecera porque Tabs ya tiene la suya.
    return <Stack screenOptions={{ headerShown: false }} />;
    //* ------------------------ *//
}