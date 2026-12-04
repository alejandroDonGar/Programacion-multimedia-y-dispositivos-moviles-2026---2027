import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.lista}>
      <Text style={styles.titulo}>Prácticas de React Native con Expo</Text>
      <Link href="/practica01" style={styles.enlace}>Práctica 1 - Hola mundo</Link>
      <Link href="/practica02" style={styles.enlace}>Práctica 2 - Contador</Link>
      <Link href="/practica03" style={styles.enlace}>Práctica 3 - Pantalla y estilos separados</Link>
      <Link href="/practica04" style={styles.enlace}>Práctica 4 - Tres cajas</Link>
      <Link href="/practica05" style={styles.enlace}>Práctica 5 - Flex dinámico</Link>
      <Link href="/practica06" style={styles.enlace}>Práctica 6 - Botones táctiles</Link>
      <Link href="/practica07" style={styles.enlace}>Práctica 7 - Estilos personalizados</Link>
      <Link href="/practica08" style={styles.enlace}>Práctica 8 - Círculos dinámicos</Link>
      <Link href="/practica09" style={styles.enlace}>Práctica 9 - Alineación e imágenes</Link>
      <Link href="/practica09-1" style={styles.enlace}>Práctica 9.1 - Imagen aleatoria</Link>
      <Link href="/practica10" style={styles.enlace}>Práctica 10 - Calculadora</Link>
      <Link href="/practica11" style={styles.enlace}>Práctica 11 - Hook con Calculadora</Link>
      <Link href="/practica12" style={styles.enlace}>Práctica 12 - Color aleatorio configurable</Link>
      <Link href="/practica13" style={styles.enlace}>Práctica 13 - Introducir color</Link>
      <Link href="/practica14" style={styles.enlace}>Práctica 14 - Bordes y Formularios</Link>
      <Link href="/practica15" style={styles.enlace}>Práctica 15 - Formulario y Listas</Link>
      <Link href="/practica16" style={styles.enlace}>Práctica 16 - Formulario y Listas de productos</Link>
      <Link href="/practica17" style={styles.enlace}>Práctica 17 - Calculadora IMC</Link>
      <Link href="/practica18" style={styles.enlace}>Práctica 18 - Diario de emociones</Link>
      <Link href="/practica19" style={styles.enlace}>Práctica 19 - Diario de emociones plus</Link>
      <Link href="/stack/p20" style={styles.enlace}>Práctica 20 - Navegacion con Stack</Link>
      <Link href="/stack/p21" style={styles.enlace}>Práctica 21 - Navegacion con Stack y parametros</Link>
      <Link href="/stack/p22" style={styles.enlace}>Práctica 22 - Navegacion con Stack personalizada</Link>
      <Link href="/stack/p23" style={styles.enlace}>Práctica 23 - Formulario y lista compartida</Link>
      <Link href="/drawer/p24" style={styles.enlace}>Práctica 24 - Drawer con tareas y About</Link>
      <Link href="/drawer/p25" style={styles.enlace}>Práctica 25 - Drawer personalizado</Link>
      <Link href="/drawer/p26" style={styles.enlace}>Práctica 26 - Mascotas</Link>
      <Link href="/tabs/p27" style={styles.enlace}>Práctica 27 - Tabs con Stack</Link>
      <Link href="/stack/p28" style={styles.enlace}>Práctica 28 - Pokémon</Link>
      <Link href="/practica29" style={styles.enlace}>Práctica 29 - Localización</Link>
      <Link href="/practica30" style={styles.enlace}>Práctica 30 - Historial de ubicaciones</Link>
      <Link href="/stack/p31" style={styles.enlace}>Práctica 31 - Web y noticias</Link>
      <Link href="/practica32" style={styles.enlace}>Práctica 32 - Guardar personas</Link>
      <Link href="/practica33" style={styles.enlace}>Práctica 33 - Recuperar personas</Link>
      <Link href="/tabs/p34" style={styles.enlace}>Práctica 34 - Tienda de productos</Link>
      <Link href="/tabs/p34/categorias" style={styles.enlace}>Práctica 35 - Crear categorías</Link>
      <Link href="/tabs/p34" style={styles.enlace}>Práctica 36 - Asignar categorías</Link>
      <Link href="/tabs/p34/resumen" style={styles.enlace}>Práctica 37 - Mostrar las categorías</Link>
      <Link href="/tabs/p38" style={styles.enlace}>Práctica 38 - Propietarios y casas</Link>
      <Link href="/tabs/p38/eliminar" style={styles.enlace}>Práctica 39 - Eliminar asociaciones</Link>
      <Link href="/practica40" style={styles.enlace}>Práctica 40 - Guardado transaccional</Link>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  lista: { 
    padding: 20, 
    gap: 16 
  },
  titulo: { 
    fontSize: 20, 
    fontWeight: 'bold' 
  },
  enlace: { 
    fontSize: 16, 
    color: '#2563eb' 
  },
});