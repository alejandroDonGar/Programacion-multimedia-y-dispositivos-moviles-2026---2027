import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Acerca de mí</Text>
      <Text style={styles.dato}>Nombre: Alejandro Donate García</Text>
      <Text style={styles.dato}>Curso: 2.º DAM</Text>
      <Text style={styles.dato}>Módulo: Programación Multimedia y Dispositivos Móviles</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 10,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  dato: {
    fontSize: 16,
  },
});
