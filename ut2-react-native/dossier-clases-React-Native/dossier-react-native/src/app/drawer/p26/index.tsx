import ListaMascotas from '@/components/ListaMascotas';

//? Pantalla Gatos: usa la lista común y solo pide los gatos
export default function GatosScreen() {
    return <ListaMascotas tipo="gato" />;
}