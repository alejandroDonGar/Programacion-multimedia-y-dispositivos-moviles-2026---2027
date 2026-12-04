import ListaMascotas from '@/components/ListaMascotas';

//? Pantalla Perros: usa la lista común y solo pide los perros
export default function PerrosScreen() {
    return <ListaMascotas tipo="perro" />;
}