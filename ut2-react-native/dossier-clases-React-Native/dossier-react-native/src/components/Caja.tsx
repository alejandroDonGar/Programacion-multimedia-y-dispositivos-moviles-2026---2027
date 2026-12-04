import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

type Props = {
  nombre: string;
  bg?: string;
  style?: StyleProp<ViewStyle>;
};

export default function CajaTactil({ nombre, bg, style }: Props) {
  //? Guarda el flex de esta caja. Cada caja tiene el suyo
  const [valorFlex, setValorFlex] = useState(0);

  //? Muestra la alerta y suma 1 al flex
  const sumar = () => {
    Alert.alert(nombre, 'Se ha sumado 1 al flex');
    setValorFlex(n => n + 1);
  };

  return (
    <View style={[styles.caja, { backgroundColor: bg, flex: valorFlex }, style]}>
      <Text>{nombre} (Flex: {valorFlex})</Text>

      {/* TouchableHighlight: al pulsarlo cambia al color de underlayColor */}
      <TouchableHighlight style={styles.sumar} underlayColor="orange" onPress={sumar}>
        <Text>Sumar</Text>
      </TouchableHighlight>

      {/* TouchableOpacity: al pulsarlo se vuelve transparente. Math.max evita bajar de 0 */}
      <TouchableOpacity style={styles.restar} onPress={() => setValorFlex(n => Math.max(0, n - 1))}>
        <Text>Restar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: {
    flexDirection: 'column',
    minHeight: 100,
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    borderRadius: 6,
    borderWidth: 3,
    borderColor: 'black',
  },
  sumar: {
    backgroundColor: 'gold',
    padding: 5,
    borderRadius: 6,
  },
  restar: {
    backgroundColor: 'lightblue',
    padding: 5,
    borderRadius: 6,
    marginTop: 5,
  },
});