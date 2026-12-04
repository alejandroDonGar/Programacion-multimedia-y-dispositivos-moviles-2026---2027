# Dossier React Native
* **Autor:** Alejandro Donate García
* **Curso:** 2º DAM

<!-- {% raw %} -->

## 12-11-2026 Doble hora
### Configuracion del IDE

Seleccion del dispositivo virtual

* Pixel 8 

Preparacion de las herramientas

añadimos las variables en bashrc

* export ANDROID_HOME="$HOME/Android/Sdk"

* export PATH="$ANDROID_HOME/platform-tools:$PATH"

Esto para que el emulador nos reconozca el movil virtual.

Despues desplegamos con **npx expo start** desde la carpeta del proyecto

![Hola mundo desplegado](imagenesREADME/npx_expo_start_desplegado_en_dispositivo.png)

## Paso 2: Contador con dos botones

Para el paso 2 lo que tenemos es que expandir la constante styles y hacer que el contenedor del contador se desplace hacia abajo. Que tenga una mejor separación de los bordes tanto inferior y superior como a ambos lados derecho e izquierdo.

Tenemos que además, añadir un nuevo boton para separar las acciones de sumar y restar del contador.

Este seria el codigo de **styles**:
![Styles modificado](imagenesREADME/codigo_styles_contador_punto2.png)

Lo que conseguimos con esto es separar el contenedor de los bordes además de darle un mejor look, dandole un borde negro con las esquinas redondeadas.

![Interfaz contador](imagenesREADME/contador_interfaz.png)

## Paso 3: `inicioScreen` y estilos separados

Ahora lo que hacemos es dividir las pantallas en sus respectivas carpetas, haciendo que el index.tsx solo las llame.

Clase InicioScreen.tsx:
```tsx
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function ContadorScreen() {
  const [contador, setContador] = useState(0);
  return (
    <View style={styles.contenedorCircular}>
      <Text>Contador: {contador}</Text>
      <Button title="Sumar" onPress={() => setContador(n => n + 1)}/>
      <Text></Text>
      <Button title="Restar" onPress={() => setContador(n => n - 1)} />
    </View>
  );
}
const styles = StyleSheet.create({
  contenedorCircular: {
    borderRadius: 10,
    marginLeft: 20,
    marginRight: 20,
    marginBottom: 20,
    marginTop: 50,
    padding: 20,
    borderWidth: 3,
    borderColor: "black",
    backgroundColor: "lightgray"
  },
});
```
Index.tsx:
```tsx
// src/app/index.tsx (hasta crear el menú general)
import InicioScreen from '../screens/InicioScreen';
export default function Index() {
  return <InicioScreen />;
}
```

El resultado sigue siendo exactamente el mismo aunque los componentes vivan separados. 

**Layout con Flexbox**
Por ultimo, creamos una clase nueva components/Caja.tsx donde introduciremos el codigo base para usar flex con nuestros contenedores.

## Paso 4: Tres cajas
Creo una pantalla `PrincipalScreen` con el texto «Contenedor Principal» y un `View` para el escenario. Dentro coloco tres componentes `Caja` de 100 × 100 y les enviamos colores diferentes mediante propiedades. El escenario ahora tiene `flex: 1`.

PantallaPrincipal quedaria de esta manera.
```tsx
import { StyleSheet, View, Text } from 'react-native';
import Caja from '../components/Caja';

export default function PantallaPrincipal() {
  return (
    <View style={contendorFondo.contenedor}>
      <Text style={contenedorPrincipal.pantallaPrincipal}>Contenedor Principal</Text>
      <View style={contenedorInterior.contenedor}>
        <Caja nombre={''} bg={'red'}></Caja>
        <Caja nombre={''} bg={'blue'}></Caja>
        <Caja nombre={''} bg={'green'}></Caja>
      </View>
    </View>
  );
}

const contendorFondo = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: 'gray',
  },
});

const contenedorPrincipal = StyleSheet.create({
  pantallaPrincipal: {
    textAlign: 'center',
    color: 'yellow',
    fontSize: 30,
    marginLeft: 20,
    marginRight: 20,
    marginTop: 40,
    padding: 20,
  },
});

const contenedorInterior = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: 'lightgray',
    margin: 15,
    padding: 10,
  },
});
```
Este codigo, tras importar las tres cajas quedaria así en el emulador:
![Interfaz con tres cajas y flex](imagenesREADME/interfaz_cajas_flex.png)

## Paso 5: Modificar `flex` dinámicamente
Ahora hay que añadir a cada caja dos botones:

**Primero:** 

Incrementará su valor de flex.

**Segundo:**

Lo disminuirá. 

Ambos tienen que mostrar el valor actual de cada caja y comprobar cómo se reorganiza el espacio.

La funcion `Caja` quedaría de la siguiente manera:
```tsx
export default function Caja({ nombre, bg }: Props) {
  const [valorFlex, setValorFlex] = useState(0);

  return (
    <View style={[styles.caja, { backgroundColor: bg, flex: valorFlex }]}>
      <Text>{nombre} (Flex: {valorFlex})</Text>
      <Button title="Sumar" onPress={() => setValorFlex(n => n + 1)} />
      <Button title="Restar" onPress={() => setValorFlex(n => Math.max(0, n - 1))} />
    </View>
  );
}
```
Ahora los botones permiten agrandar y reducir el tamaño de los contenedores. Estos se reparten la pantalla sin salirse de ella.

![Cajas con flex flexible](imagenesREADME/cajas_flexibles.png)

# Paso 6: Sustituir los botones

Ahora lo que tenemos que hacer es sustituir los botones del paso 5: `para flex + 1`, utilizando un `TouchableHighlight` que muestre una alerta y aumente el valor; para `flex - 1`, utilizando `TouchableOpacity` y reduciendo el valor. Tenemos que personalizar el aspecto de ambos.

**Propiedades de estilo recibidas por un componente**

Para personalizar una caja desde la pantalla que la utiliza, declaramos una propiedad `style` del tipo `StyleProp<ViewStyle>` y combinamos el estilo por defecto con el recibido.

El codigo ahora lo que haria seria sobreescribir las propiedades repeditas del primero. De esta manera se puede reutilizar el mismo componente sin duplicar el codigo.

# Paso 7: Nombre y estilos personalizados

Ahora lo que tenemos que hacer es adaptar la pantalla para que cada caja muestre su nombre, **Caja A**, **B** y **C** y que acepte los estilos enviado mediante pripiedades. Al menos una caja tiene que tener las esquinas redondeadas y un borde diferente.

El codigo que tendríamos que adaptar esta en `PantallaPrincipal`.
```tsx
<Caja nombre="Caja A" bg="red"/>
<Caja nombre="Caja B" bg="blue" style={{ borderRadius: 20, borderWidth: 7, borderColor: 'white' }} />
<Caja nombre="Caja C" bg="green" style={{ borderRadius: 50, borderStyle: 'dashed' }} />
```
La pantalla del teléfono con los conetendores personalizados quedaría así:

![Interfaz con los estilos heredables](imagenesREADME/Interfaz_estilos_constante_colores.png)

# Paso 8: Círculos dinámicos
Ahora lo que haremos empezar en una plantilla desde cero donde añadiremos diferentes circulos con colores variables, tambien que alternarán entre `wrap/nowrap` y `row/column`. 

Tendremos que mostrar los controles como botones personalizados `TouchableOpacity`. Tendremos que evitar que los valores RGB superen **255** pudiendo limitarlo con `Math.min(255, valor)`.

**Nueva pantalla -> `PantallaCirculos`**

Creamos una nueva pantalla dentro de `screens` para el nuevo contenido.

**Estados**

Primero lo que hacemos es inicializar las tres variabls de estado que controlan la pantalla.

* La **Lista de colores**
* La propiedad de distribucion de **FlexWrap**
* La propiedad de distribucion de **FlexDirection**

```tsx
const [colores, setColores] = useState<string[]>([]);
const [wrap, setWrap] = useState<'wrap' | 'nowrap'>('nowrap');
const [direccion, setDireccion] = useState<'row' | 'column'>('row');
```

**Logica de generación de colores RGB**

Aquí lo que tenemos que hacer es definir las funciones que reponden a las pulsaciones que hará el usuario en la pantalla.

* `gregarCirculo`
  * Esta calcula los palores para los colores **rojo**, **verde** y **azul** segun el numero de elementos actuales usando `Math.min(255, valor)` para asegurar que nunca se supere el limite mazimo del formato RGB.
* `alternarWrap` y `alternarDireccion`
  * Estos cambian el estado actual entre los dos valores posibles usando el estado previo `prev`.

```tsx
const agregarCirculo = () => {
  const i = colores.length;
  const r = Math.min(255, (i * 50) % 260);
  const g = Math.min(255, (i * 85 + 60) % 260);
  const b = Math.min(255, (i * 120 + 120) % 260);

  const nuevoColor = `rgb(${r}, ${g}, ${b})`;
  setColores([...colores, nuevoColor]);
};

const alternarWrap = () => {
  setWrap(prev => (prev === 'nowrap' ? 'wrap' : 'nowrap'));
};

const alternarDireccion = () => {
  setDireccion(prev => (prev === 'row' ? 'column' : 'row'));
};
```

**Botones personalizados**

En vez de usar el componente `<button>` usamos `TouchableOpacity` para añadir y diseñar los botones personalizados que muestren en tiempo real  el estado actual de cada propiedad.

```tsx
<View style={styles.controles}>
  <TouchableOpacity style={styles.boton} onPress={agregarCirculo}>
    <Text style={styles.textoBoton}>+ Círculo</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.boton} onPress={alternarWrap}>
    <Text style={styles.textoBoton}>Wrap: {wrap}</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.boton} onPress={alternarDireccion}>
    <Text style={styles.textoBoton}>Dir: {direccion}</Text>
  </TouchableOpacity>
</View>
```

**Escenario dinamico y renderizado con `.map()`**

El contenedore principal de forma dinámica las propiedades `flexWrap` y `flexDireccion` desde el estado. Dentro lo que haremos es recorrere el array de los colores con `.map()` para ir poco a poco dibujando cada circulo mientras que se le asigna una `key` única con su folore de fondo coreespondiente.

```tsx
<View style={[styles.escenario, { flexWrap: wrap, flexDirection: direccion }]}>
  {colores.map((color, index) => (
    <View
      key={index}
      style={[styles.circulo, { backgroundColor: color }]}
    />
  ))}
</View>
```

**Personalizacion con los `StyleSheet`**

Aqui lo que hacemos es como en las demás prácticas, simplemente diseñar la parte de la interfaz. Aquí separamos cada componentes por sus etiquetas.

```tsx
const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingTop: 50,
    paddingHorizontal: 15
  },
  controles: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    gap: 8
  },
  boton: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  textoBoton: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13
  },
  escenario: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ccc',
    padding: 10,
    gap: 8
  },
  circulo: {
    width: 60,
    height: 60,
    borderRadius: 30
  },
});
```

Así es como se veria la aplicación con las diferentes opciones seleccionadas.
* **Circulos + `nowrap` y `row`:**

![Interfaz con nowrap y row](imagenesREADME/unwrap_row.png)

* **Circulos + `nowrap` y `column`:**

![Interfaz con nowrap y column](imagenesREADME/nowrap_column.png)

* **Circulos + `wrap` y `row`:**
  
![Interfaz con wrap y column](imagenesREADME/wrap_row.png)


* **Circulos + `wrap` y `column`:**

![Interfaz con wrap y column](imagenesREADME/wrap_column.png)

# Paso 9: Distribución, alineación e imágenes

En esta práctica lo que haremos sera crear una nueva pantalla con un campo de texto que permita elegir un valor válido de `justifyContent`, botones para modificar `alignItems` y tres imágenes. Al menos una de las imágenes se tendrá que cargar desde los archivos del proyecto mediante `require`. Las otras podrán ser remotas o locales. 

Utilizaremos `flexWrap: 'nowrap'` para observar el efecto de las alineaciones respecto al contenedor.

**Nueva pantalla -> `AlineacionScreen`**

Creamos una nueva pantalla dentro de `screens` llamada `Practica9.tsx` y la llamamos desde `index.tsx` igual que en las prácticas anteriores.

**Valores permitidos**

Antes del componente definimos dos listas con los valores que vamos a aceptar. Con `as const` TypeScript sabe que solo pueden ser esos textos, y con ellas sacamos los tipos `Justify` y `Align`.

* La lista **`JUSTIFY`** sirve para validar lo que se escribe en el campo de texto.
* La lista **`ALIGN`** sirve para generar un botón por cada valor de `alignItems`.

```tsx
const JUSTIFY = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'] as const;
type Justify = (typeof JUSTIFY)[number];

const ALIGN = ['flex-start', 'center', 'flex-end', 'stretch'] as const;
type Align = (typeof ALIGN)[number];
```

**Estados**

Inicializamos las tres variables de estado que controlan la pantalla.

* El **texto** que se escribe en el campo.
* El valor de **justifyContent** que se aplica de verdad.
* El valor de **alignItems** activo.

Separamos el texto del valor aplicado para que, mientras se escribe algo a medias, el contenedor no reciba un valor que no existe.

```tsx
const [texto, setTexto] = useState('flex-start');
const [justify, setJustify] = useState<Justify>('flex-start');
const [align, setAlign] = useState<Align>('flex-start');
```

**Validación del campo de texto**

* `cambiarTexto`
  * Guarda siempre lo que se escribe, pero solo cambia `justify` si el texto, sin espacios y en minúsculas, está dentro de la lista `JUSTIFY`. Si no es válido, se mantiene el último valor correcto.
* `esValido`
  * Lo usamos para pintar el borde del campo en rojo y mostrar los valores permitidos cuando lo escrito no sirve.

```tsx
const cambiarTexto = (valor: string) => {
    setTexto(valor);
    const limpio = valor.trim().toLocaleLowerCase();
    if ((JUSTIFY as readonly string[]).includes(limpio)) {
        setJustify(limpio as Justify);
    }
}
const esValido = (JUSTIFY as readonly string[]).includes(texto.trim().toLocaleLowerCase());
```

**Campo de texto y botones de `alignItems`**

Para el campo usamos `TextInput` con `autoCapitalize="none"` y `autoCorrect={false}`, porque si no el teclado de Android pone la primera letra en mayúscula y el valor deja de ser válido.

Los botones no los escribimos uno a uno: recorremos `ALIGN` con `.map()` y creamos un `TouchableOpacity` por cada valor. El que está activo cambia de color con `styles.botonActivo`.

```tsx
<TextInput
  style={[styles.input, !esValido && styles.inputError]}
  value={texto}
  onChangeText={cambiarTexto}
  autoCapitalize="none"
  autoCorrect={false}
  placeholder="justifyContent"
/>
{!esValido && <Text style={styles.error}>Valores: {JUSTIFY.join(', ')}</Text>}

<View style={styles.controles}>
  {ALIGN.map(valor => (
    <TouchableOpacity
      key={valor}
      style={[styles.boton, align === valor && styles.botonActivo]}
      onPress={() => setAlign(valor)}>
      <Text style={styles.textoBoton}>{valor}</Text>
    </TouchableOpacity>
  ))}
</View>
```

**Alineación activa en pantalla**

Para comprobar que funciona mostramos encima del escenario los dos valores que se están aplicando en ese momento.

```tsx
<Text style={styles.estado}>justifyContent: {justify}{'\n'}alignItems: {align}</Text>
```

**Escenario con las tres imágenes**

El contenedor recibe `justifyContent` y `alignItems` desde el estado. En los estilos le ponemos `flexDirection: 'row'` y `flexWrap: 'nowrap'`, así las imágenes nunca saltan de línea y se ve bien cómo se mueven respecto al contenedor.

* Las dos primeras imágenes son **locales** y se cargan con `require`, que necesita la ruta escrita tal cual (no se puede montar con variables).
* La tercera es **remota** y se carga con `{ uri: ... }`. Las imágenes remotas necesitan un `width` y `height` explícitos porque React Native no sabe su tamaño hasta descargarlas.

```tsx
<View style={[styles.escenario, { justifyContent: justify, alignItems: align }]}>
  <Image source={require('../../assets/images/react-logo.png')} style={styles.imagen} />
  <Image source={require('../../assets/images/expo-logo.png')} style={styles.imagen} />
  <Image source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} style={styles.imagen} />
</View>
```

**Áreas seguras con `SafeAreaView`**

En la práctica 8 usábamos `paddingTop: 50` para que el contenido no quedara debajo de la barra de estado. Ahora lo sustituimos por `SafeAreaView` importado desde `react-native-safe-area-context` (no el antiguo de `react-native`), que calcula solo el espacio que reserva cada móvil. Con Expo Router no hace falta añadir `SafeAreaProvider` porque ya viene incluido.

```tsx
import { SafeAreaView } from 'react-native-safe-area-context';

<SafeAreaView style={styles.pantalla}>
  {/* resto de la pantalla */}
</SafeAreaView>
```

**Personalización con los `StyleSheet`**

Como en las demás prácticas, diseñamos la interfaz separando los estilos por cada parte de la pantalla. Lo importante está en `escenario`, donde fijamos la dirección y el `nowrap`.

```tsx
const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 15
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 2,
        borderColor: '#2563eb',
        borderRadius: 8,
        padding: 10,
        marginTop: 10
    },
    inputError: {
        borderColor: '#dc2626'
    },
    error: {
        color: '#dc2626',
        fontSize: 12,
        marginTop: 4
    },
    controles: {
        flexDirection: 'row',
        gap: 6,
        marginVertical: 10
    },
    boton: {
        flex: 1,
        backgroundColor: '#93c5fd',
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center'
    },
    botonActivo: {
        backgroundColor: '#2563eb'
    },
    textoBoton: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 11
    },
    estado: {
        fontWeight: 'bold',
        marginBottom: 10
    },
    escenario: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'nowrap',
        backgroundColor: 'white',
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#ccc',
        padding: 10
    },
    imagen: {
        width: 80,
        height: 80
    },
});
```

# Paso 9.1: Imagen aleatoria

Partiendo de una colección de imágenes locales, añadimos un botón que elija una imagen al azar y la muestre.

**Nueva pantalla -> `ImagenAleatoriaScreen`**

Creamos `Practica9_1.tsx` dentro de `screens`.

**Colección de imágenes**

Como `require` tiene que ser estático, no podemos construir la ruta con el nombre de la imagen. Lo que hacemos es definir antes una lista donde cada elemento ya tiene su `require` escrito, y luego elegimos por posición.

```tsx
const imagenes = [
  { nombre: 'react', source: require('../../assets/images/react-logo.png') },
  { nombre: 'expo', source: require('../../assets/images/expo-logo.png') },
  { nombre: 'icono', source: require('../../assets/images/icon.png') },
];
```

**Estado y elección aleatoria**

* Guardamos en un estado el **índice** de la imagen elegida y sacamos la imagen con `imagenes[indice]`.
* `elegirAleatoria`
  * Calcula una posición con `Math.floor(Math.random() * imagenes.length)`. `Math.random()` da un número entre 0 y 1 (sin llegar a 1), al multiplicarlo por la longitud queda entre 0 y 3, y `Math.floor` lo redondea hacia abajo para que salga 0, 1 o 2.

```tsx
const [indice, setIndice] = useState(0);
const elegida = imagenes[indice];

const elegirAleatoria = () => {
  setIndice(Math.floor(Math.random() * imagenes.length));
};
```

**Vista**

Mostramos la imagen elegida, su nombre y el botón. Con solo tres imágenes es normal que a veces se repita la misma.

```tsx
<SafeAreaView style={styles.pantalla}>
  <Image source={elegida.source} style={styles.imagen} />
  <Text style={styles.nombre}>{elegida.nombre}</Text>
  <TouchableOpacity style={styles.boton} onPress={elegirAleatoria}>
    <Text style={styles.textoBoton}>Imagen aleatoria</Text>
  </TouchableOpacity>
</SafeAreaView>
```

# Paso 10: Calculadora

En esta práctica lo que haremos será reproducir una calculadora con una pantalla de resultado y filas de teclas numéricas y de operaciones. Los botones tienen que ser componentes reutilizables hechos con `TouchableOpacity`, las filas se colocan con Flexbox y el resultado se guarda en un estado. Las operaciones no se pueden resolver con `eval`, que evalúa directamente cualquier cadena de texto.

Antes de empezar con la calculadora, el enunciado también nos pide reorganizar el proyecto para que no se pierdan las prácticas anteriores.

**Organización de las prácticas con Expo Router**

Hasta ahora `index.tsx` solo mostraba la última práctica, así que cada vez que empezábamos una nueva dejábamos de ver la anterior. Para arreglarlo hacemos tres cambios:

* En `_layout.tsx` sustituimos las pestañas de la plantilla por un `Stack`. Así cada práctica se abre encima del índice y arriba aparece una flecha para volver.
* Cada práctica tiene su propia ruta dentro de `src/app/` (`practica01.tsx`, `practica02.tsx`…). Estos archivos solo tienen una línea que exporta la pantalla de `src/screens/`, que es donde está el código de verdad.
* `index.tsx` pasa a ser un índice con un `Link` por cada práctica.

```tsx
// src/app/_layout.tsx
<ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
  <AnimatedSplashOverlay />
  <Stack />
</ThemeProvider>
```

```tsx
// src/app/practica10.tsx
export { default } from '@/screens/CalculadoraScreen';
```

```tsx
// src/app/index.tsx
<ScrollView contentContainerStyle={styles.lista}>
  <Text style={styles.titulo}>Prácticas de React Native con Expo</Text>
  <Link href="/practica01" style={styles.enlace}>Práctica 1 - Hola mundo</Link>
  {/* ... una línea por práctica ... */}
  <Link href="/practica10" style={styles.enlace}>Práctica 10 - Calculadora</Link>
</ScrollView>
```

También renombramos las pantallas de `screens` para que tengan un nombre que diga lo que hacen, siguiendo el estilo del repositorio del profesor (`HolaMundoScreen`, `InicioScreen`, `PrincipalScreen`, `CirculosDinamicosScreen`…).

En `src/app/` no hay que dejar componentes sueltos, porque Expo Router trata cada archivo de esa carpeta como una ruta.

**Componente reutilizable -> `TeclaCalculadora`**

Creamos `TeclaCalculadora.tsx` dentro de `components`. Es el aspecto de una tecla, y la pantalla lo reutiliza 16 veces cambiando solo las propiedades.

* `texto`: lo que pone la tecla.
* `onPress`: la función que se ejecuta al pulsarla.
* `color`: el color de fondo. Es opcional (`?`) y, si no se pasa, la tecla sale gris (`#333`).

Con `flex: 1` todas las teclas de una misma fila se reparten el ancho por igual, sin tener que darles un tamaño fijo.

```tsx
type Props = {
  texto: string;
  onPress: () => void;
  color?: string;
};

export default function TeclaCalculadora({ texto, onPress, color = '#333' }: Props) {
  return (
    <TouchableOpacity style={[styles.tecla, { backgroundColor: color }]} onPress={onPress}>
      <Text style={styles.texto}>{texto}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tecla: {
    flex: 1,
    height: 75,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  texto: { color: 'white', fontSize: 28 },
});
```

**Nueva pantalla -> `CalculadoraScreen`**

Creamos `CalculadoraScreen.tsx` dentro de `screens` con la interfaz y la lógica de la calculadora.

**Estados**

Inicializamos las tres variables de estado que controlan la calculadora.

* La **pantalla**, que es el número que se está escribiendo. La guardamos como texto para poder ir añadiendo dígitos al final.
* El **primer número**, que es el que se guarda al pulsar una operación. Empieza en `null` porque al principio no hay ninguno.
* La **operación** pendiente: `+`, `-`, `×` o `÷`.

```tsx
const [pantalla, setPantalla] = useState('0');
const [primerNumero, setPrimerNumero] = useState<number | null>(null);
const [operacion, setOperacion] = useState<string | null>(null);
```

**Lógica de las teclas**

Aquí definimos las funciones que responden a las pulsaciones.

* `pulsarNumero`
  * Si la pantalla está a `0`, sustituye el cero por el dígito pulsado para que no salga `07`. Si no, añade el dígito al final del texto.
* `pulsarOperacion`
  * Pasa a número lo que hay en pantalla con `Number()`, lo guarda como primer número junto con la operación y pone la pantalla a `0` para escribir el segundo número.
* `pulsarIgual`
  * Si falta el primer número o la operación, no hace nada. Si están los dos, hace la cuenta con un `switch` según la operación guardada, enseña el resultado y vacía los estados. Así resolvemos las operaciones sin usar `eval`.
* `borrar`
  * Devuelve los tres estados a su valor inicial.

```tsx
const pulsarNumero = (numero: string) => {
  if (pantalla === '0') {
    setPantalla(numero);
  } else {
    setPantalla(pantalla + numero);
  }
}

const pulsarOperacion = (op: string) => {
  setPrimerNumero(Number(pantalla));
  setOperacion(op);
  setPantalla('0');
};

const pulsarIgual = () => {
  if (primerNumero === null || operacion === null) return;
  const segundoNumero = Number(pantalla);
  let resultado = 0;
  switch (operacion) {
    case '+': resultado = primerNumero + segundoNumero; break;
    case '-': resultado = primerNumero - segundoNumero; break;
    case '×': resultado = primerNumero * segundoNumero; break;
    case '÷': resultado = primerNumero / segundoNumero; break;
  }
  setPantalla(String(resultado));
  setPrimerNumero(null);
  setOperacion(null);
};

const borrar = () => {
  setPantalla('0');
  setPrimerNumero(null);
  setOperacion(null);
};
```

**Pantalla de resultado**

Encima del resultado mostramos una línea más pequeña con la operación pendiente (por ejemplo, `12 +`), para no perder de vista el primer número cuando la pantalla vuelve a `0`. Si todavía no hay primer número, se muestra un texto vacío.

```tsx
<Text style={styles.operacion}>
  {primerNumero !== null ? `${primerNumero} ${operacion}` : ''}
</Text>
<Text style={styles.resultado}>{pantalla}</Text>
```

**Filas de teclas con Flexbox**

Cada fila es un `View` con `flexDirection: 'row'` y dentro van cuatro `TeclaCalculadora`. Los números usan el color por defecto; las operaciones y el igual, el naranja de la constante `NARANJA`; y la tecla `C`, un gris más claro. En `onPress` usamos una función flecha (`() => pulsarNumero('7')`) para que la función se ejecute al pulsar la tecla y no al dibujar la pantalla.

```tsx
<View style={styles.fila}>
  <TeclaCalculadora texto="7" onPress={() => pulsarNumero('7')} />
  <TeclaCalculadora texto="8" onPress={() => pulsarNumero('8')} />
  <TeclaCalculadora texto="9" onPress={() => pulsarNumero('9')} />
  <TeclaCalculadora texto="÷" color={NARANJA} onPress={() => pulsarOperacion('÷')} />
</View>
{/* ... filas 4 5 6 × y 1 2 3 - ... */}
<View style={styles.fila}>
  <TeclaCalculadora texto="C" color="#a5a5a5" onPress={borrar} />
  <TeclaCalculadora texto="0" onPress={() => pulsarNumero('0')} />
  <TeclaCalculadora texto="=" color={NARANJA} onPress={pulsarIgual} />
  <TeclaCalculadora texto="+" color={NARANJA} onPress={() => pulsarOperacion('+')} />
</View>
```

**Personalización con los `StyleSheet`**

El contenedor tiene `justifyContent: 'flex-end'` para que las teclas queden abajo, como en la calculadora del móvil, y `gap` para separar las filas. Dentro de cada fila, `gap` separa las teclas.

```tsx
const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'flex-end',
    padding: 15,
    gap: 12,
  },
  operacion: {
    color: '#888',
    fontSize: 24,
    textAlign: 'right'
  },
  resultado: {
    color: 'white',
    fontSize: 64,
    textAlign: 'right',
    marginBottom: 10
  },
  fila: {
    flexDirection: 'row',
    gap: 12,
  },
});
```

**Limitaciones**

* La calculadora hace una operación cada vez (`2 + 3 =`). Si se pulsa otra operación sin el `=`, se queda con el último número.
* Después del `=`, si se escribe otro número se añade al resultado (`5` y luego `4` da `54`). Para empezar de cero hay que pulsar `C`.
* Dividir entre `0` da `Infinity`, que es lo que devuelve JavaScript.

# Paso 11: Hook personalizado para la calculadora

En esta práctica refactorizamos la calculadora del paso anterior para separar la lógica de negocio de la interfaz visual. Para ello extraemos todas las variables de estado y las funciones de cálculo a un hook personalizado llamado `useCalculadora`, dejando la pantalla centrada únicamente en pintar el JSX y los estilos.

**Nuevo hook -> `useCalculadora`**

Creamos la carpeta `hooks` dentro de `src` y añadimos el archivo `useCalculadora.ts`. Usamos la extensión `.ts` en lugar de `.tsx` porque este archivo no contiene etiquetas visuales, solo lógica en TypeScript. Por convención en React, el nombre del hook tiene que empezar por `use`.

* **Qué se mueve al hook:** Los tres estados (`pantalla`, `primerNumero` y `operacion`) y las cuatro funciones que responden a las teclas (`pulsarNumero`, `pulsarOperacion`, `pulsarIgual` y `borrar`).
* **Qué devuelve el hook:** Un objeto con los valores necesarios para mostrar en pantalla y las acciones que se conectan a los eventos `onPress`. No exponemos los *setters* (`setPantalla`, `setOperacion`, etc.) para que la vista no pueda modificar el estado saltándose las reglas del cálculo.

```ts
// src/hooks/useCalculadora.ts
import { useState } from 'react';

export function useCalculadora() {
  const [pantalla, setPantalla] = useState('0');
  const [primerNumero, setPrimerNumero] = useState<number | null>(null);
  const [operacion, setOperacion] = useState<string | null>(null);

  const pulsarNumero = (numero: string) => {
    if (pantalla === '0') {
      setPantalla(numero);
    } else {
      setPantalla(pantalla + numero);
    }
  };

  const pulsarOperacion = (op: string) => {
    setPrimerNumero(Number(pantalla));
    setOperacion(op);
    setPantalla('0');
  };

  const pulsarIgual = () => {
    if (primerNumero === null || operacion === null) return;
    const segundoNumero = Number(pantalla);
    let resultado = 0;

    switch (operacion) {
      case '+': resultado = primerNumero + segundoNumero; break;
      case '-': resultado = primerNumero - segundoNumero; break;
      case '×': resultado = primerNumero * segundoNumero; break;
      case '÷': resultado = primerNumero / segundoNumero; break;
    }

    setPantalla(String(resultado));
    setPrimerNumero(null);
    setOperacion(null);
  };

  const borrar = () => {
    setPantalla('0');
    setPrimerNumero(null);
    setOperacion(null);
  };

  return {
    pantalla,
    primerNumero,
    operacion,
    pulsarNumero,
    pulsarOperacion,
    pulsarIgual,
    borrar,
  };
}
```

**Adaptación de la pantalla -> `CalculadoraScreen`**

En `CalculadoraScreen.tsx` eliminamos la importación de `useState`, los estados y las funciones matemáticas. En su lugar importamos `useCalculadora` y desestructuramos los valores y funciones que necesitamos para conectarlos con `Text` y `TeclaCalculadora`. Tanto la constante `NARANJA` como el bloque `StyleSheet` permanecen en la pantalla porque pertenecen exclusivamente al diseño.

```tsx
// src/screens/CalculadoraScreen.tsx
import { StyleSheet, Text, View } from 'react-native';

import TeclaCalculadora from '@/components/TeclaCalculadora';
import { useCalculadora } from '@/hooks/useCalculadora';

const NARANJA = '#ff9f0a';

export default function CalculadoraScreen() {
  const {
    pantalla,
    primerNumero,
    operacion,
    pulsarNumero,
    pulsarOperacion,
    pulsarIgual,
    borrar,
  } = useCalculadora();

  return (
    <View style={styles.contenedor}>
      <Text style={styles.operacion}>
        {primerNumero !== null ? `${primerNumero} ${operacion}` : ''}
      </Text>
      <Text style={styles.resultado}>{pantalla}</Text>
      {/* Filas de TeclaCalculadora conectadas a las funciones del hook */}
    </View>
  );
}
```

![Estructura del hook personalizado](imagenesREADME/calculadora_hook.png)

**Comprobación del funcionamiento**

Tras conectar el hook, comprobamos en el emulador que la calculadora mantiene exactamente el mismo comportamiento que en el paso 10: al introducir una operación se muestra arriba el primer operando junto al signo, y al pulsar `=` se resuelve el cálculo correctamente.

* **Operación en curso:**

![Operación sencilla en pantalla](imagenesREADME/operacion_sencilla.png)

* **Resultado tras pulsar igual:**

![Resultado del cálculo](imagenesREADME/resultado_calculo.png)

# Paso 12: Color aleatorio con confirmación

En esta práctica creamos una pantalla que permite cambiar su color de fondo de forma aleatoria, pero pidiendo confirmación al usuario antes de aplicar el cambio mediante un diálogo nativo (`Alert.alert`).

**Pantalla principal -> `ColorAleatorioScreen`**

Creamos el componente en `src/screens/ColorAleatorioScreen.tsx` y su correspondiente ruta en `src/app/practica12.tsx` (enlazándola también desde el menú de `src/app/index.tsx`).

* **Lista de colores:** Definimos un array sencillo `COLORES` con nombres de colores válidos en CSS (`lightblue`, `lightgreen`, `salmon`, `gold`, `plum`, `lightgray`).
* **Estado del fondo:** Usamos `useState('white')` para guardar el color actual de la pantalla, que empieza en blanco.
* **Selección aleatoria y alerta:** Al pulsar el botón **«Cambiar de color»**, calculamos un índice al azar con `Math.floor(Math.random() * COLORES.length)` y lanzamos `Alert.alert()` mostrando el color propuesto. Si el usuario pulsa **«Aceptar»**, actualizamos el estado con `setFondo(colorElegido)`; si pulsa **«Cancelar»**, el estado no cambia y se mantiene el fondo anterior.

```tsx
// src/screens/ColorAleatorioScreen.tsx
import { useState } from 'react';
import { Alert, Button, StyleSheet, View } from 'react-native';

const COLORES = ['lightblue', 'lightgreen', 'salmon', 'gold', 'plum', 'lightgray'];

export default function ColorAleatorioScreen() {
  const [fondo, setFondo] = useState('white');

  const cambiarColor = () => {
    const indice = Math.floor(Math.random() * COLORES.length);
    const colorElegido = COLORES[indice];

    Alert.alert(
      'Cambiar color',
      `¿Quieres cambiar el fondo a ${colorElegido}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Aceptar', onPress: () => setFondo(colorElegido) },
      ]
    );
  };

  return (
    <View style={[styles.contenedor, { backgroundColor: fondo }]}>
      <Button title="Cambiar de color" onPress={cambiarColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
```

**Comprobación del funcionamiento**

Probamos la pantalla en el emulador verificando los tres estados principales:

* **Pantalla recién abierta con el fondo blanco inicial:**

![Pantalla recién abierta con fondo blanco](imagenesREADME/pantalla_recien_iniciada.png)

* **Diálogo de confirmación mostrando el color aleatorio propuesto:**

![Alerta de confirmación de color](imagenesREADME/alerta_de_cambio_de_color.png)

* **Fondo actualizado tras pulsar en «Aceptar»:**

![Pantalla con el color cambiado](imagenesREADME/color_aleatorio.png)

# Paso 13: Introducir color mediante diálogo modal

En esta práctica crearemos una pantalla con un botón central que abre un cuadro de diálogo (`Modal`) para que el usuario escriba un color. Si el color introducido es válido, el fondo de la pantalla cambiará a ese tono; de lo contrario, se mostrará una alerta de error.

**Nueva pantalla -> `IntroducirColorScreen`**

Creamos `IntroducirColorScreen.tsx` dentro de `screens` y la enlazamos desde `src/app/` (por ejemplo, `practica13.tsx`) siguiendo la organización con Expo Router de las prácticas anteriores.

**Estados**

Inicializamos tres variables de estado para controlar la pantalla y el diálogo:

* **`fondo`**: guarda el color actual de la pantalla principal (empieza en `'white'`).
* **`visible`**: booleano que controla si el diálogo modal está abierto o cerrado.
* **`colorEscrito`**: almacena el texto que el usuario va tecleando en el `TextInput`.

```tsx
const [fondo, setFondo] = useState('white');
const [visible, setVisible] = useState(false);
const [colorEscrito, setColorEscrito] = useState('');
```

**Validación de colores (`esColorValido`)**

Para evitar pasar un texto cualquiera al estilo `backgroundColor` de React Native, validamos la entrada antes de aplicarla. Primero limpiamos espacios con `.trim()` y pasamos todo a minúsculas con `.toLowerCase()`.

La función devuelve `true` si cumple alguna de estas dos condiciones:
* **Formato hexadecimal**: comprobamos mediante la expresión regular `/^#([0-9a-f]{3}|[0-9a-f]{6})$/` que empiece por `#` y tenga 3 o 6 caracteres hexadecimales.
* **Nombres CSS**: comprobamos con `.includes()` si el texto está dentro de una lista predefinida de colores válidos (`white`, `black`, `lightblue`, `salmon`, etc.).

```tsx
const esColorValido = (texto: string) => {
    const limpio = texto.trim().toLowerCase();
    if (!limpio) return false;

    const esHex = /^#([0-9a-f]{3}|[0-9a-f]{6})\$/.test(limpio);

    const nombresCSS = [
        'white', 'black', 'red', 'green', 'blue', 'yellow', 'orange',
        'purple', 'pink', 'gray', 'grey', 'brown', 'cyan', 'magenta',
        'lightblue', 'lightgreen', 'salmon', 'gold', 'plum', 'lightgray',
    ];

    return esHex || nombresCSS.includes(limpio);
};
```

**Lógica de los botones del diálogo**

* `aceptarColor`
  * Si `esColorValido` devuelve `true`, actualiza el estado `fondo`, limpia el campo de texto y cierra el modal. Si no es válido, lanza un aviso nativo con `Alert.alert`.
* `cancelar`
  * Limpia el texto escrito y cierra el modal sin modificar el color de fondo actual.

```tsx
const aceptarColor = () => {
    const limpio = colorEscrito.trim().toLowerCase();

    if (esColorValido(limpio)) {
        setFondo(limpio);
        setColorEscrito('');
        setVisible(false);
    } else {
        Alert.alert('Color no válido', 'Escribe un color CSS válido (ej. lightblue) o hexadecimal (ej. #ff0000).');
    }
};

const cancelar = () => {
    setColorEscrito('');
    setVisible(false);
};
```

**Diálogo con `Modal` y `TextInput`**

Para que el cuadro de diálogo funcione de igual forma tanto en Android como en iOS, utilizamos el componente `Modal` con las propiedades `transparent` (para ver la pantalla detrás oscurecida con `#0008`) y `animationType="fade"`. Además, `onRequestClose={cancelar}` permite cerrarlo pulsando el botón físico o gesto de retroceso en Android.

Dentro del `TextInput` añadimos `autoCapitalize="none"` para que el teclado no ponga la primera letra en mayúscula automáticamente.

```tsx
<View style={[styles.contenedor, { backgroundColor: fondo }]}>
    <Button title="Cambiar de color" onPress={() => setVisible(true)} />

    <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={cancelar}
    >
        <View style={styles.fondoOscuro}>
            <View style={styles.cajaDialogo}>
                <Text style={styles.titulo}>Introduce un color</Text>

                <TextInput
                    style={styles.input}
                    value={colorEscrito}
                    onChangeText={setColorEscrito}
                    placeholder="Ej: lightblue o #ff9f0a"
                    autoCapitalize="none"
                />

                <View style={styles.botones}>
                    <Button title="Cancelar" color="gray" onPress={cancelar} />
                    <Button title="Aceptar" onPress={aceptarColor} />
                </View>
            </View>
        </View>
    </Modal>
</View>
```

**Personalización con los `StyleSheet`**

El contenedor principal ocupa toda la pantalla (`flex: 1`) y centra el botón inicial. Para el modal, `fondoOscuro` aplica un negro semitransparente (`#0008`) que centra `cajaDialogo`, donde usamos `gap: 12` para separar el título, el campo de texto y la fila de botones alineados a la derecha (`justifyContent: 'flex-end'`).

```tsx
const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fondoOscuro: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#0008',
    },
    cajaDialogo: {
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 12,
        gap: 12,
    },
    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
    },
    botones: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
    },
});
```

**Resultado en el emulador**

* **Diálogo modal abierto introduciendo el color:**

![Diálogo modal introduciendo color](imagenesREADME/buscador_color_personalizado.png)

* **Pantalla principal con el fondo actualizado (`teal`):**

![Pantalla coloreada con teal](imagenesREADME/lightblue_color_fondo.png)

# Paso 14: Borde activado por Switch y Formulario controlado

En esta práctica trabajaremos el componente `Switch` para cambiar estilos dinámicamente en toda la pantalla y construiremos un formulario controlado combinando `TextInput`, `Switch` y `Button` con un único estado tipado en TypeScript.

**Nueva pantalla -> `BordeYFormularioScreen`**

Creamos `BordeYFormularioScreen.tsx` dentro de `screens` y la enlazamos desde `src/app/` (por ejemplo, `practica14.tsx`) siguiendo la estructura de Expo Router del proyecto.

**Tipado y Estados**

Definimos primero el tipo `DatosPersona` para estructurar los campos del formulario. La `edad` se guarda inicialmente como `string` porque el componente `TextInput` siempre devuelve texto; de este modo evitamos errores mientras el usuario escribe o borra dígitos, y la convertimos a número únicamente al validar.

* **`bordeActivo`**: booleano que controla si se aplica o no el borde rojo alrededor de la vista principal.
* **`datos`**: objeto de tipo `DatosPersona` que agrupa todos los valores del formulario (`nombre`, `edad`, `casado` y `jubilado`).

```tsx
type DatosPersona = {
    nombre: string;
    edad: string;
    casado: boolean;
    jubilado: boolean;
};

const [bordeActivo, setBordeActivo] = useState(false);
const [datos, setDatos] = useState<DatosPersona>({
    nombre: '',
    edad: '',
    casado: false,
    jubilado: false,
});
```

**Actualización genérica del formulario (`cambiarCampo`)**

Para no escribir una función distinta por cada campo, utilizamos una función reutilizable con genéricos de TypeScript (`<K extends keyof DatosPersona>`), lo que garantiza que solo podamos pasar claves válidas del objeto. Mediante el operador *spread* (`...actual`) conservamos los datos previos y sobrescribimos únicamente el campo modificado.

```tsx
function cambiarCampo<K extends keyof DatosPersona>(campo: K, valor: DatosPersona[K]) {
    setDatos((actual) => ({
        ...actual,
        [campo]: valor,
    }));
}
```

**Validación y envío (`enviarFormulario`)**

Al pulsar el botón de envío realizamos dos comprobaciones antes de mostrar el resumen final:

* **Nombre no vacío**: limpiamos los espacios con `.trim()` y comprobamos que haya contenido; si está vacío, lanzamos una alerta de error y cortamos la ejecución con `return`.
* **Edad numérica válida**: convertimos el texto mediante `Number(datos.edad)` y verificamos que no esté vacío, que sea un número real (`!isNaN(edadNumero)`) y que sea mayor que `0`.
* **Resumen final**: si ambas validaciones pasan, mostramos todos los datos formateados mediante `Alert.alert`.

```tsx
const enviarFormulario = () => {
    const nombreLimpio = datos.nombre.trim();

    if (!nombreLimpio) {
        Alert.alert('Error', 'El valor no puede ser vacio. Escribe un nombre');
        return;
    }

    const edadNumero = Number(datos.edad);

    if (!datos.edad.trim() || isNaN(edadNumero) || edadNumero <= 0) {
        Alert.alert('Error', 'Introduce una edad valida. Tiene que ser un numero y mayor a 0');
        return;
    }

    Alert.alert(
        'Datos guardados',
        `Nombre: ${nombreLimpio}\n` +
        `Edad: ${edadNumero}\n` +
        `Casado/a: ${datos.casado ? 'Si' : 'No'}\n` +
        `Jubilado/a: ${datos.jubilado ? 'Si' : 'No'}`
    );
};
```

**Interfaz: `Switch` del borde y Formulario**

* **Estilo condicional**: en el `ScrollView` pasamos un array de estilos `[styles.contenedor, bordeActivo && styles.conBordeRojo]`, de manera que el borde rojo de `6px` solo se añade cuando `bordeActivo` es `true`.
* **Personalización del `Switch`**: usamos `thumbColor={bordeActivo ? 'orange' : 'brown'}` para que el indicador sea marrón al estar desactivado y naranja al activarse.
* **Campos del formulario**: cada `TextInput` y `Switch` llama a `cambiarCampo` pasando el nombre de su propiedad y el nuevo valor.

```tsx
<ScrollView contentContainerStyle={[styles.contenedor, bordeActivo && styles.conBordeRojo]}>
    <View style={styles.caja}>
        <Text style={styles.titulo}>1. Control de borde</Text>

        <View style={styles.filaSwitch}>
            <Text style={styles.etiqueta}>Activar borde rojo:</Text>
            <Switch
                value={bordeActivo}
                onValueChange={setBordeActivo}
                thumbColor={bordeActivo ? 'orange' : 'brown'}
                trackColor={{ false: '#d7ccc8', true: '#ffe0b2' }}
            />
        </View>
    </View>

    <View style={styles.caja}>
        <Text style={styles.titulo}>2. Formulario de persona</Text>

        <Text style={styles.etiqueta}>Nombre:</Text>
        <TextInput
            style={styles.input}
            placeholder="Ej: Alejandro"
            value={datos.nombre}
            onChangeText={(texto) => cambiarCampo('nombre', texto)}
        />

        <Text style={styles.etiqueta}>Edad:</Text>
        <TextInput
            style={styles.input}
            placeholder="Ej: 25"
            value={datos.edad}
            onChangeText={(texto) => cambiarCampo('edad', texto)}
            keyboardType="numeric"
        />

        <View style={styles.filaSwitch}>
            <Text style={styles.etiqueta}>¿Está casado/a?</Text>
            <Switch
                value={datos.casado}
                onValueChange={(valor) => cambiarCampo('casado', valor)}
            />
        </View>

        <View style={styles.filaSwitch}>
            <Text style={styles.etiqueta}>¿Está jubilado/a?</Text>
            <Switch
                value={datos.jubilado}
                onValueChange={(valor) => cambiarCampo('jubilado', valor)}
            />
        </View>

        <Button title="Enviar datos" onPress={enviarFormulario} />
    </View>
</ScrollView>
```

**Personalización con los `StyleSheet`**

Utilizamos `flexGrow: 1` en el contenedor del `ScrollView` para que ocupe toda la pantalla y centre las tarjetas (`caja`), mientras que `filaSwitch` alinea en horizontal (`flexDirection: 'row'`) cada etiqueta con su interruptor mediante `justifyContent: 'space-between'`.

```tsx
const styles = StyleSheet.create({
    contenedor: {
        flexGrow: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        gap: 20,
    },
    conBordeRojo: {
        borderWidth: 6,
        borderColor: 'red',
    },
    caja: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        gap: 12,
    },
    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    etiqueta: {
        fontSize: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        fontSize: 16,
    },
    filaSwitch: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 4,
    },
});
```

**Resultado en el emulador**

* **Switch desactivado (indicador marrón y pantalla sin borde):**

![Pantalla sin borde](imagenesREADME/pantalla_sin_borde.png)

* **Switch activado (indicador naranja y borde rojo alrededor de la pantalla):**

![Pantalla con borde rojo](imagenesREADME/pantalla_con_borde.png)

* **Validación de error con el campo nombre vacío:**

![Alerta nombre vacío](imagenesREADME/alerta_nombre_vacio.png)

* **Validación de error al introducir texto en la edad:**

![Alerta edad no válida](imagenesREADME/alerta_edad_incorrecta.png)

* **Formulario validado y resumen de datos enviados:**

![Alerta datos enviados correctamente](imagenesREADME/alert_con_datos_correctos.png)

# Paso 15: Completar formulario y uso de `FlatList`

En esta práctica completamos el formulario de persona incorporando los cuatro campos (`nombre`, `edad`, `casado` y `jubilado`) para mostrar un resumen final en pantalla tras validar los datos. Además, introducimos el componente `FlatList` para renderizar listas dinámicas de forma eficiente frente a `ScrollView`.

**Nueva pantalla -> `FormularioListaScreen`**

Creamos `FormularioListaScreen.tsx` dentro de `screens` y la enlazamos desde `src/app/` (por ejemplo, `practica15.tsx`) siguiendo la organización con Expo Router de las prácticas anteriores.

**Tipado y Estados**

Definimos dos tipos en TypeScript: `DatosPersona` para controlar las entradas del formulario (manteniendo `edad` como `string` mientras el usuario escribe) y `PersonaGuardada` para los registros ya validados que se almacenan en la lista con un identificador único (`id`).

* **`datos`**: estado con los cuatro campos del formulario (`nombre`, `edad`, `casado` y `jubilado`).
* **`resumen`**: almacena el último objeto `PersonaGuardada` enviado para mostrar la tarjeta de resumen en pantalla (empieza en `null`).
* **`listaPersonas`**: array de objetos `PersonaGuardada` inicializado con dos personas de ejemplo (`Ana` y `Luis`) que alimenta el `FlatList`.

```tsx
type DatosPersona = {
    nombre: string;
    edad: string;
    casado: boolean;
    jubilado: boolean;
};

type PersonaGuardada = {
    id: string;
    nombre: string;
    edad: number;
    casado: boolean;
    jubilado: boolean;
};

const [datos, setDatos] = useState<DatosPersona>({
    nombre: '',
    edad: '',
    casado: false,
    jubilado: false,
});

const [resumen, setResumen] = useState<PersonaGuardada | null>(null);

const [listaPersonas, setListaPersonas] = useState<PersonaGuardada[]>([
    { id: '1', nombre: 'Ana', edad: 32, casado: true, jubilado: false },
    { id: '2', nombre: 'Luis', edad: 68, casado: false, jubilado: true },
]);
```

**Actualización y envío del formulario (`cambiarCampo` y `enviarFormulario`)**

Reutilizamos la función tipada `cambiarCampo` para actualizar cualquiera de los cuatro campos en una sola línea. Al pulsar el botón de envío:

1. Validamos que el nombre no esté vacío y que la edad pueda convertirse a un número mayor que `0` mediante `Number(datos.edad)`.
2. Creamos el objeto `nuevaPersona` generando un `id` único con `Date.now().toString()`.
3. Actualizamos `resumen` para mostrar la caja verde de confirmación, insertamos el registro al inicio de `listaPersonas` y reiniciamos el formulario a sus valores iniciales.

```tsx
function cambiarCampo<K extends keyof DatosPersona>(campo: K, valor: DatosPersona[K]) {
    setDatos((actual) => ({
        ...actual,
        [campo]: valor,
    }));
}

const enviarFormulario = () => {
    const nombreLimpio = datos.nombre.trim();

    if (!nombreLimpio) {
        Alert.alert('Error', 'El nombre no puede estar vacío.');
        return;
    }

    const edadNumero = Number(datos.edad);

    if (!datos.edad.trim() || isNaN(edadNumero) || edadNumero <= 0) {
        Alert.alert('Error', 'Introduce una edad válida (número mayor que 0).');
        return;
    }

    const nuevaPersona: PersonaGuardada = {
        id: Date.now().toString(),
        nombre: nombreLimpio,
        edad: edadNumero,
        casado: datos.casado,
        jubilado: datos.jubilado,
    };

    setResumen(nuevaPersona);
    setListaPersonas((actual) => [nuevaPersona, ...actual]);
    setDatos({
        nombre: '',
        edad: '',
        casado: false,
        jubilado: false,
    });
};
```

**Resumen condicional y estructura de `FlatList`**

A diferencia de `ScrollView` (que renderiza todos los elementos de golpe), `FlatList` virtualiza el contenido y solo dibuja los elementos cercanos a la zona visible. Por este motivo, usamos un `View` principal en lugar de envolver el `FlatList` dentro de un `ScrollView`.

* **`{resumen && (...)}`**: renderizado condicional que dibuja el cuadro de resumen únicamente cuando ya se ha enviado al menos un formulario válido.
* **`data` y `keyExtractor`**: conectan el array `listaPersonas` con el listado y extraen el `id` único de cada fila.
* **`renderItem`**: dibuja cada persona alternando el color de fondo según si el índice es par o impar (`index % 2 === 0`).
* **Componentes auxiliares**: añadimos `ListHeaderComponent` para el título con el contador, `ItemSeparatorComponent` para la línea divisoria y `ListEmptyComponent` por si la lista estuviera vacía.

```tsx
<View style={styles.contenedor}>
    <View style={styles.caja}>
        <Text style={styles.titulo}>Formulario de Persona</Text>

        <TextInput
            style={styles.input}
            placeholder="Nombre"
            value={datos.nombre}
            onChangeText={(texto) => cambiarCampo('nombre', texto)}
        />

        <TextInput
            style={styles.input}
            placeholder="Edad"
            value={datos.edad}
            onChangeText={(texto) => cambiarCampo('edad', texto)}
            keyboardType="numeric"
        />

        <View style={styles.filaSwitch}>
            <Text style={styles.etiqueta}>Casado/a:</Text>
            <Switch
                value={datos.casado}
                onValueChange={(valor) => cambiarCampo('casado', valor)}
            />
        </View>

        <View style={styles.filaSwitch}>
            <Text style={styles.etiqueta}>Jubilado/a:</Text>
            <Switch
                value={datos.jubilado}
                onValueChange={(valor) => cambiarCampo('jubilado', valor)}
            />
        </View>

        <Button title="Guardar y mostrar resumen" onPress={enviarFormulario} />

        {resumen && (
            <View style={styles.cajaResumen}>
                <Text style={styles.tituloResumen}>Último registro enviado:</Text>
                <Text>Nombre: {resumen.nombre}</Text>
                <Text>Edad: {resumen.edad} años</Text>
                <Text>Casado/a: {resumen.casado ? 'Sí' : 'No'}</Text>
                <Text>Jubilado/a: {resumen.jubilado ? 'Sí' : 'No'}</Text>
            </View>
        )}
    </View>

    <FlatList
        style={styles.lista}
        data={listaPersonas}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
            <Text style={styles.tituloLista}>Lista de personas ({listaPersonas.length})</Text>
        }
        ListEmptyComponent={
            <Text style={styles.vacio}>No hay personas registradas todavía.</Text>
        }
        ItemSeparatorComponent={() => <View style={styles.separador} />}
        renderItem={({ item, index }) => (
            <View style={[styles.filaLista, { backgroundColor: index % 2 === 0 ? '#ffffff' : '#eef2f5' }]}>
                <Text style={styles.nombreLista}>{item.nombre} ({item.edad} años)</Text>
                <Text style={styles.detalleLista}>
                    {item.casado ? 'Casado/a' : 'Soltero/a'} · {item.jubilado ? 'Jubilado/a' : 'En activo'}
                </Text>
            </View>
        )}
    />
</View>
```

**Personalización con los `StyleSheet`**

Organizamos la pantalla en dos bloques principales dentro de `contenedor` (`flex: 1`): la tarjeta superior del formulario (`caja`) con su bloque destacado para el resumen (`cajaResumen`), y el listado inferior (`lista`) ocupando el espacio restante.

```tsx
const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
        gap: 16,
    },
    caja: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        gap: 10,
    },
    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
    },
    filaSwitch: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    etiqueta: {
        fontSize: 16,
    },
    cajaResumen: {
        marginTop: 8,
        padding: 12,
        backgroundColor: '#e8f5e9',
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: 'green',
    },
    tituloResumen: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    lista: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 12,
    },
    tituloLista: {
        fontSize: 16,
        fontWeight: 'bold',
        paddingVertical: 12,
    },
    filaLista: {
        padding: 12,
        borderRadius: 6,
    },
    nombreLista: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    detalleLista: {
        color: '#555',
        marginTop: 2,
    },
    separador: {
        height: 1,
        backgroundColor: '#e0e0e0',
    },
    vacio: {
        textAlign: 'center',
        color: '#888',
        padding: 20,
    },
});
```

**Resultado en el emulador**

* **Pantalla inicial con el formulario vacío y la lista precargada con dos personas:**

![Pantalla inicial con lista de dos personas](imagenesREADME/pantalla_vacia_con_lista_defecto_2_personas.png)

* **Campos del formulario rellenos antes de pulsar el botón:**

![Campos rellenos en el formulario](imagenesREADME/campos_rellenos_del_formulario.png)

* **Pantalla tras guardar: resumen visible y nuevo registro añadido al `FlatList`:**

![Resumen final y lista actualizada](imagenesREADME/datos_enviado_y_guardados_mostrados.png)

# Paso 16: Lista de productos con `FlatList`

En esta práctica adaptamos el formulario y el listado de la práctica anterior para gestionar una **lista de productos** en lugar de personas. Cada elemento muestra su `nombre`, `precio` y `stock`, eliminando los separadores entre filas, alternando el color de fondo según su posición en la lista y personalizando la cabecera del `FlatList`.

**Nueva pantalla -> `FormularioListaScreen` (o `ListaProductosScreen`)**

Creamos la pantalla dentro de `src/screens/` y su correspondiente ruta en `src/app/practica16.tsx` siguiendo la estructura con Expo Router del proyecto.

**Tipado y Estados**

Sustituimos las entidades anteriores por `DatosProducto` (guardando `precio` y `stock` como `string` mientras se escriben en los `TextInput`) y `ProductoGuardado` para los objetos validados que se almacenan en el estado.

* **`datos`**: estado con los tres campos del formulario (`nombre`, `precio` y `stock`).
* **`resumen`**: guarda el último producto añadido para mostrar la tarjeta de confirmación en pantalla.
* **`listaProductos`**: array inicializado con dos productos por defecto (`Teclado` y `Ratón`) que alimenta el `FlatList`.

```tsx
type DatosProducto = {
    nombre: string;
    precio: string;
    stock: string;
};

type ProductoGuardado = {
    id: string;
    nombre: string;
    precio: number;
    stock: number;
};

const [datos, setDatos] = useState<DatosProducto>({
    nombre: '',
    precio: '',
    stock: '',
});

const [resumen, setResumen] = useState<ProductoGuardado | null>(null);

const [listaProductos, setListaProductos] = useState<ProductoGuardado[]>([
    { id: '1', nombre: 'Teclado', precio: 45.5, stock: 12 },
    { id: '2', nombre: 'Ratón', precio: 20, stock: 25 },
]);
```

**Validación y envío del formulario (`enviarFormulario`)**

Mantenemos la función genérica `cambiarCampo` para actualizar los campos del formulario. Al pulsar el botón de guardar:

1. Comprobamos que el **nombre** no esté vacío tras aplicar `.trim()`.
2. Convertimos el **precio** con `Number(datos.precio)` y verificamos que sea un número válido mayor que `0`.
3. Validamos que el **stock** sea un número entero igual o mayor que `0` (`Number.isInteger(stockNumero)`).
4. Creamos el objeto `nuevoProducto` con un `id` único (`Date.now().toString()`), actualizamos `resumen`, lo insertamos al principio de `listaProductos` y vaciamos los campos del formulario.

```tsx
const enviarFormulario = () => {
    const nombreLimpio = datos.nombre.trim();

    if (!nombreLimpio) {
        Alert.alert('Error', 'El nombre no puede estar vacío.');
        return;
    }

    const precioNumero = Number(datos.precio);

    if (!datos.precio.trim() || isNaN(precioNumero) || precioNumero <= 0) {
        Alert.alert('Error', 'Introduce un precio válido (número mayor que 0).');
        return;
    }

    const stockNumero = Number(datos.stock);

    if (!datos.stock.trim() || isNaN(stockNumero) || stockNumero < 0 || !Number.isInteger(stockNumero)) {
        Alert.alert('Error', 'Introduce un stock válido (número entero igual o mayor que 0).');
        return;
    }

    const nuevoProducto: ProductoGuardado = {
        id: Date.now().toString(),
        nombre: nombreLimpio,
        precio: precioNumero,
        stock: stockNumero,
    };

    setResumen(nuevoProducto);
    setListaProductos((actual) => [nuevoProducto, ...actual]);
    setDatos({
        nombre: '',
        precio: '',
        stock: '',
    });
};
```

**Personalización del `FlatList` en la vista**

Para cumplir con los requisitos de diseño del listado aplicamos tres ajustes clave respecto a la práctica 15:

* **Sin separadores**: eliminamos la propiedad `ItemSeparatorComponent` del `FlatList` para que las filas queden juntas.
* **Colores alternos con `index`**: dentro de `renderItem`, evaluamos `index % 2 === 0` para aplicar fondo blanco (`#ffffff`) a las posiciones pares y gris azulado (`#eef2f5`) a las impares.
* **Cabecera personalizada**: en `ListHeaderComponent` mostramos el texto `«Lista Productos»` aplicando `textAlign: 'center'` y aumentando `fontSize` a `22`.

```tsx
<FlatList
    style={styles.lista}
    data={listaProductos}
    keyExtractor={(item) => item.id}
    ListHeaderComponent={
        <Text style={styles.tituloLista}>Lista Productos</Text>
    }
    ListEmptyComponent={
        <Text style={styles.vacio}>No hay productos registrados todavía.</Text>
    }
    renderItem={({ item, index }) => (
        <View style={[styles.filaLista, { backgroundColor: index % 2 === 0 ? '#ffffff' : '#eef2f5' }]}>
            <Text style={styles.nombreLista}>{item.nombre}</Text>
            <Text style={styles.detalleLista}>
                Precio: {item.precio} € · Stock: {item.stock} uds.
            </Text>
        </View>
    )}
/>
```

**Personalización con los `StyleSheet`**

Conservamos la estructura general de estilos de la práctica anterior, eliminando `filaSwitch`, `etiqueta` y `separador` (que ya no se utilizan) y modificando `tituloLista` para centrar la cabecera y darle un mayor tamaño.

```tsx
const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
        gap: 16,
    },
    caja: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        gap: 10,
    },
    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
    },
    cajaResumen: {
        marginTop: 8,
        padding: 12,
        backgroundColor: '#e8f5e9',
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: 'green',
    },
    tituloResumen: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    lista: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 12,
    },
    tituloLista: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        paddingVertical: 12,
    },
    filaLista: {
        padding: 12,
        borderRadius: 6,
    },
    nombreLista: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    detalleLista: {
        color: '#555',
        marginTop: 2,
    },
    vacio: {
        textAlign: 'center',
        color: '#888',
        padding: 20,
    },
});
```

**Resultado en el emulador**

* **Pantalla recién abierta con el formulario vacío y la lista inicial de productos:**

![Pantalla inicial con lista de productos](imagenesREADME/formulario_vacio_productos.png)

* **Pantalla tras guardar el producto (resumen visible y lista actualizada sin separadores):**

![Pantalla tras guardar producto](imagenesREADME/nuevo_producto_guardado.png)

# Paso 17: Tarjetas para calcular el IMC (`CardPersona`)

En esta práctica creamos un componente reutilizable `CardPersona.tsx` con los campos `id`, `nombre`, `altura` y `peso` que calcula automáticamente el **Índice de Masa Corporal (IMC)** mediante la fórmula `peso / (altura * altura)`. La pantalla contenedora mantiene un listado dinámico de identificadores estables que permite añadir tarjetas mediante un botón `+` y eliminarlas individualmente usando iconos de la librería `@expo/vector-icons` (`Ionicons`).

**Nuevo componente -> `CardPersona.tsx`**

Creamos el componente reutilizable en `src/components/CardPersona.tsx`, la pantalla contenedora en `src/screens/CalculadoraIMCScreen.tsx` y su ruta correspondiente en `src/app/practica17.tsx`.

**Comunicación Padre-Hijo y cálculo del IMC (`CardPersona.tsx`)**

Cada tarjeta recibe por *props* su identificador único `id` y la función `onEliminar` para notificar su borrado al componente padre al pulsar el icono de la papelera (`trash-outline`). Internamente gestiona sus estados locales con `useState` y valida los valores numéricos antes de operar para evitar divisiones entre cero o entradas no válidas.

```tsx
type CardPersonaProps = {
    id: string;
    onEliminar: (id: string) => void;
};

export default function CardPersona({ id, onEliminar }: CardPersonaProps) {
    const [nombre, setNombre] = useState('');
    const [altura, setAltura] = useState('');
    const [peso, setPeso] = useState('');

    const calcularIMC = () => {
        const pesoNum = Number(peso.replace(',', '.'));
        const alturaNum = Number(altura.replace(',', '.'));

        if (!peso.trim() || !altura.trim() || isNaN(pesoNum) || isNaN(alturaNum) || pesoNum <= 0 || alturaNum <= 0) {
            return null;
        }

        const imc = pesoNum / (alturaNum * alturaNum);
        return imc.toFixed(2);
    };

    const imcResultado = calcularIMC();
    // ...
}
```

**Gestión de claves estables e iconos en el contenedor (`CalculadoraIMCScreen.tsx`)**

La pantalla contenedora almacena únicamente un array de identificadores únicos (`string[]`) generados mediante `Date.now().toString()`. Al pasar cada identificador como `keyExtractor` en el `FlatList`, cada tarjeta conserva su estado local independiente aunque se añadan o eliminen otras tarjetas de la lista. Para el botón de añadir empleamos el icono `add` de `Ionicons`.

```tsx
const [idsTarjetas, setIdsTarjetas] = useState<string[]>(['1']);

const anadirTarjeta = () => {
    const nuevoId = Date.now().toString();
    setIdsTarjetas((actual) => [...actual, nuevoId]);
};

const eliminarTarjeta = (idAEliminar: string) => {
    setIdsTarjetas((actual) => actual.filter((id) => id !== idAEliminar));
};
```

```tsx
<FlatList
    data={idsTarjetas}
    keyExtractor={(item) => item}
    contentContainerStyle={styles.listaContenido}
    ListEmptyComponent={
        <Text style={styles.vacio}>Pulsa el botón «+» para añadir una tarjeta.</Text>
    }
    renderItem={({ item }) => (
        <CardPersona id={item} onEliminar={eliminarTarjeta} />
    )}
/>
```

**Resultado en el emulador**

* **Pantalla recién abierta con una tarjeta inicial vacía:**

![Pantalla inicial calculadora IMC](imagenesREADME/calculadora_recien_abierta.png)

* **Pantalla con los datos introducidos y el resultado del IMC calculado:**

![Pantalla con datos y resultado IMC](imagenesREADME/calculadora_funcional_imc.png)

# Paso 18: Diario de emociones

En esta práctica creamos una pantalla que permite escribir entradas en un diario personal mediante un `TextInput` y guardarlas en una lista para que no desaparezcan al añadir nuevas. Cada entrada muestra el texto escrito, la fecha y hora exacta (incluidos los segundos) y un icono dinámico de `@expo/vector-icons` (`Ionicons`) según la emoción detectada en el mensaje (`:-)` o `:-(`).

**Nueva pantalla -> `DiarioEmocionesScreen`**

Creamos la pantalla dentro de `src/screens/DiarioEmocionesScreen.tsx` y su ruta en `src/app/practica18.tsx` para enlazarla desde el menú principal.

**Tipado y Estados**

Definimos el tipo `Entrada` para estructurar cada registro del diario y dos estados principales: `texto` para controlar lo que se escribe en el input y `lista` para almacenar el historial completo de mensajes.

```tsx
type Entrada = {
    id: string;
    texto: string;
    fecha: string;
    icono: 'happy-outline' | 'sad-outline' | 'chatbubble-outline';
};

const [texto, setTexto] = useState('');
const [lista, setLista] = useState<Entrada[]>([]);
```

**Detección de emoción, fecha con segundos y guardado (`guardar`)**

Al pulsar el botón de añadir:

1. Validamos con `.trim()` que el texto no esté vacío.
2. Comprobamos con `.includes()` si el mensaje contiene `:-)` (asignando el icono `happy-outline`) o `:-(` (asignando `sad-outline`).
3. Obtenemos la fecha y la hora con segundos mediante `new Date()` (`toLocaleDateString()` y `toLocaleTimeString()`).
4. Añadimos la nueva entrada al inicio del array `lista` sin borrar las anteriores y vaciamos el `TextInput`.

```tsx
const guardar = () => {
    if (!texto.trim()) {
        Alert.alert('Error', 'Escribe algo primero');
        return;
    }

    let iconoElegido: 'happy-outline' | 'sad-outline' | 'chatbubble-outline' = 'chatbubble-outline';

    if (texto.includes(':-)')) {
        iconoElegido = 'happy-outline';
    } else if (texto.includes(':-(')) {
        iconoElegido = 'sad-outline';
    }

    const ahora = new Date();
    const fechaConSegundos = `${ahora.toLocaleDateString()} ${ahora.toLocaleTimeString()}`;

    const nuevaEntrada: Entrada = {
        id: Date.now().toString(),
        texto: texto.trim(),
        fecha: fechaConSegundos,
        icono: iconoElegido,
    };

    setLista([nuevaEntrada, ...lista]);
    setTexto('');
};
```

**Renderizado del listado (`FlatList`)**

Mostramos las entradas acumuladas renderizando en cada tarjeta el componente `<Ionicons>` con el icono correspondiente, la marca temporal y el texto del usuario.

```tsx
<FlatList
    style={styles.lista}
    data={lista}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
        <View style={styles.tarjeta}>
            <Ionicons name={item.icono} size={28} color="#333" />
            <View style={styles.textos}>
                <Text style={styles.fecha}>{item.fecha}</Text>
                <Text style={styles.mensaje}>{item.texto}</Text>
            </View>
        </View>
    )}
/>
```

**Resultado en el emulador**

* **Pantalla del diario con varias entradas guardadas, fecha con segundos e iconos según la emoción:**

![Diario de emociones con mensajes añadidos](imagenesREADME/diario_de_emociones.png)

# Paso 19: Insertar emoticonos en el texto

En esta práctica ampliamos la funcionalidad del diario de emociones creando una nueva pantalla con una fila de iconos pulsables encima del `TextInput`. Al tocar cada icono de `@expo/vector-icons` (`Ionicons`), se concatena automáticamente su secuencia de texto correspondiente (`:-)`, `:-(` o `<3`) al final del mensaje sin perder lo que ya estaba escrito y manteniendo el campo controlado.

**Nueva pantalla -> `InsertarEmoticonosScreen`**

Creamos la pantalla dentro de `src/screens/InsertarEmoticonosScreen.tsx` y su ruta en `src/app/practica19.tsx` para enlazarla desde el menú principal.

**Tipado y Estados**

Ampliamos el tipo `Entrada` respecto a la práctica anterior incorporando el icono `heart-outline` para reconocer también el corazón (`<3`), además de mantener los estados `texto` y `lista`.

```tsx
type Entrada = {
    id: string;
    texto: string;
    fecha: string;
    icono: 'happy-outline' | 'sad-outline' | 'heart-outline' | 'chatbubble-outline';
};

const [texto, setTexto] = useState('');
const [lista, setLista] = useState<Entrada[]>([]);
```

**Inserción de emoticonos con actualización funcional (`insertarEmoticono`)**

Para añadir la secuencia al final del texto sin sobrescribir el estado anterior, utilizamos la forma funcional de `setTexto` pasando el parámetro `actual`. De este modo garantizamos que el nuevo emoticono se concatena siempre sobre el contenido más reciente del campo.

```tsx
const insertarEmoticono = (emoticono: string) => {
    setTexto((actual) => actual + emoticono);
};
```

**Botonera superior y campo controlado**

Encima del `TextInput` colocamos un contenedor horizontal (`flexDirection: 'row'`) con componentes `Pressable` que envuelven cada icono. El campo de texto permanece vinculado al estado mediante `value={texto}` y `onChangeText={setTexto}`, actualizándose tanto al escribir manualmente como al pulsar los botones.

```tsx
<View style={styles.filaIconos}>
    <Pressable style={styles.botonIcono} onPress={() => insertarEmoticono(' :-)')}>
        <Ionicons name="happy-outline" size={28} color="#2e7d32" />
    </Pressable>

    <Pressable style={styles.botonIcono} onPress={() => insertarEmoticono(' :-(')}>
        <Ionicons name="sad-outline" size={28} color="#c62828" />
    </Pressable>

    <Pressable style={styles.botonIcono} onPress={() => insertarEmoticono(' <3')}>
        <Ionicons name="heart-outline" size={28} color="#d81b60" />
    </Pressable>
</View>

<TextInput
    style={styles.input}
    placeholder="Escribe aquí o pulsa un icono arriba..."
    value={texto}
    onChangeText={setTexto}
/>
```

**Personalización con los `StyleSheet`**

Añadimos `filaIconos` y `botonIcono` al bloque de estilos para alinear los botones en fila y darles aspecto de tarjeta pulsable con borde redondeado, manteniendo el mismo diseño de tarjetas y listado de la práctica anterior.

```tsx
filaIconos: {
    flexDirection: 'row',
    gap: 12,
},
botonIcono: {
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
},
```

**Resultado en el emulador**

* **Pantalla con la botonera de emociones encima del `TextInput` e inserción automática en el texto:**

![Insertar emoticonos en el texto](imagenesREADME/pantalla_emojis.png)

# Paso 20: Primer Stack

En esta práctica introducimos la navegación basada en archivos de **Expo Router** implementando un navegador de tipo **Stack** (pila de pantallas). Para no alterar el índice principal de ejercicios (`src/app/index.tsx`), organizamos la práctica dentro de su propio directorio (`src/app/stack/p20/`), permitiendo navegar desde una pantalla inicial hasta una segunda pantalla apilada encima y regresar al origen.

**Estructura de rutas -> `src/app/stack/p20/`**

Creamos una carpeta dedicada con el archivo de configuración del navegador y las dos pantallas del ejercicio, enlazando `/stack/p20` desde el menú general:

```text
src/app/stack/p20/
├── _layout.tsx
├── index.tsx
└── detalle.tsx
```

**Configuración del navegador Stack (`_layout.tsx`)**

Mediante el componente `<Stack>` de `expo-router` definimos la pila de navegación que comparten las pantallas de la carpeta y personalizamos el título visible en la cabecera superior (`options={{ title: '...' }}`) para cada ruta.

```tsx
export default function LayoutP20() {
    return (
        <Stack>
            {/* Pantalla principal de esta carpeta */}
            <Stack.Screen name="index" options={{ title: 'Inicio P20' }} />

            {/* Segunda pantalla que se abrira encima */}
            <Stack.Screen name="detalle" options={{ title: 'Detalle' }} />
        </Stack>
    );
}
```

**Navegación hacia adelante con `<Link>` (`index.tsx`)**

En la pantalla inicial (`InicioP20Screen`) utilizamos el componente `<Link>` apuntando a la ruta `/stack/p20/detalle` para apilar la segunda pantalla encima de la actual.

```tsx
export default function InicioP20Screen() {
    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Pantalla de Incio</Text>
            <Text style={styles.subtitulo}>Pulsa el enlace para abrir otra pantalla</Text>
            <Link href="/stack/p20/detalle" style={styles.botonEnlace}>Ir a detalle</Link>
        </View>
    )
}
```

**Regreso en la pila con `router.back()` (`detalle.tsx`)**

En la pantalla secundaria (`DetalleP20Screen`) incorporamos un botón que invoca `router.back()` para desapilar la vista actual y volver automáticamente a la pantalla de inicio, además de contar con la flecha nativa en la cabecera.

```tsx
export default function DetalleP20Screen() {
    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Detalles</Text>
            <Text style={styles.subtitulo}>La pantalla está encima de la anterior dentro de la pila</Text>
            <Button title="Volver atrás" onPress={() => router.back()}/>
        </View>
    )
}
```

**Personalización con los `StyleSheet`**

Centramos el contenido vertical y horizontalmente (`justifyContent: 'center'`, `alignItems: 'center'`) y damos apariencia de botón al componente `<Link>` mediante `botonEnlace`, aplicando `overflow: 'hidden'` para respetar los bordes redondeados.

```tsx
botonEnlace: {
    marginTop: 10,
    backgroundColor: '#1976d2',
    color: 'white',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    fontWeight: 'bold',
    overflow: 'hidden'
}
```

**Resultado en el emulador**

* **Pantalla de inicio del Stack (`Inicio P20`) con el enlace hacia detalle:**

![Inicio Stack P20](imagenesREADME/pantalla_inicio_stack.png)

* **Pantalla secundaria (`Detalle`) apilada con botón de regreso:**

![Detalle Stack P20](imagenesREADME/pantalla_detalle_stack.png)

# Paso 21: Stack con tres pantallas y paso de parámetros

En esta práctica ampliamos la navegación **Stack** creando una pila de tres pantallas independientes dentro de `src/app/stack/p21/`. Además de personalizar la cabecera del navegador, utilizamos la navegación imperativa con `router.push()` para pasar un parámetro (`userName`) hasta la tercera pantalla y recogerlo en destino mediante `useLocalSearchParams()`.

**Estructura de rutas -> `src/app/stack/p21/`**

Mantenemos intacto el ejercicio anterior en `p20/` y organizamos las nuevas pantallas en su propio directorio, enlazando `/stack/p21` desde el menú general:

```text
src/app/stack/p21/
├── _layout.tsx
├── index.tsx
├── segunda.tsx
└── tercera.tsx
```

**Configuración y estilos de cabecera (`_layout.tsx`)**

En el layout del Stack registramos las tres pantallas y aplicamos `screenOptions` para personalizar el color de fondo de la barra superior (`headerStyle`), el color del texto e iconos (`headerTintColor`) y centrar el título (`headerTitleAlign`).

```tsx
export default function LayoutP21() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: '#1976d2' },
                headerTintColor: '#fff',
                headerTitleAlign: 'center',
            }}
        >
            <Stack.Screen name="index" options={{ title: 'Primera Pantalla' }} />
            <Stack.Screen name="segunda" options={{ title: 'Segunda Pantalla' }} />
            <Stack.Screen name="tercera" options={{ title: 'Tercera Pantalla' }} />
        </Stack>
    );
}
```

**Envío de parámetros desde la pantalla inicial (`index.tsx`)**

Desde `PrimeraP21Screen` permitimos navegar directamente a la segunda pantalla o saltar a la tercera enviando un objeto con `pathname` y `params` mediante `router.push()`.

```tsx
const irATercera = () => {
    router.push({
        pathname: '/stack/p21/tercera',
        params: { userName: 'Alejandro' },
    });
};

// En los botones de la vista:
<Button title="Ir a la Segunda" onPress={() => router.push('/stack/p21/segunda')} />
<Button title="Ir a la Tercera (con nombre)" onPress={irATercera} />
```

**Navegación intermedia (`segunda.tsx`)**

En `SegundaP21Screen` ofrecemos tanto la opción de regresar en la pila con `router.back()` como la posibilidad de avanzar hacia la tercera pantalla enviando un valor distinto en `userName` (`Aquilino`).

```tsx
<Button
    title="Ir a Tercera como Invitado"
    onPress={() =>
        router.push({
            pathname: '/stack/p21/tercera',
            params: { userName: 'Aquilino' },
        })
    }
/>
<Button title="Volver atrás" onPress={() => router.back()} />
```

**Recepción del parámetro con `useLocalSearchParams()` (`tercera.tsx`)**

En `TerceraP21Screen` extraemos el parámetro recibido desde la ruta tipándolo con TypeScript (`<{ userName?: string }>`) y lo mostramos en pantalla junto con un valor por defecto (`'invitado'`) en caso de no recibir ninguno.

```tsx
export default function TerceraP21Screen() {
    const { userName } = useLocalSearchParams<{ userName?: string }>();

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Pantalla 3</Text>
            <Text style={styles.saludo}>Hola, {userName ?? 'invitado'}</Text>

            <Button title="Volver atrás" onPress={() => router.back()} />
        </View>
    );
}
```

**Resultado en el emulador**

* **Primera pantalla (`Inicio`) con las opciones de navegación hacia la segunda y tercera vista:**

![Primera pantalla Stack P21](imagenesREADME/pantalla_stack_inicio_p21.png)

* **Segunda pantalla intermedia con salto a la tercera y botón de retroceso:**

![Segunda pantalla Stack P21](imagenesREADME/segunda_pantalla_desde_inicio.png)

* **Tercera pantalla abierta directamente desde inicio mostrando el parámetro recibido (`Alejandro`):**

![Tercera pantalla desde inicio P21](imagenesREADME/tercera_pantalla_desde_inicio.png)

* **Tercera pantalla abierta desde la segunda mostrando el parámetro correspondiente (`Aquilino`):**

![Tercera pantalla desde segunda P21](imagenesREADME/tercera_pantalla_desde_segunda.png)

# Paso 22: Personalizar la cabecera del Stack

En esta práctica creamos un navegador **Stack** de dos pantallas dentro de `src/app/stack/p22/` centrado en la personalización visual de la barra superior (`headerStyle`, `headerTintColor`, `headerTitleAlign` y `headerBackVisible`), además de comprobar la diferencia entre ocultar el icono visual de retroceso y el comportamiento nativo de navegación en Android.

**Estructura de rutas -> `src/app/stack/p22/`**

Organizamos el ejercicio en su propia carpeta para mantener separado cada apartado del temario y enlazamos `/stack/p22` desde el índice general:

```text
src/app/stack/p22/
├── _layout.tsx
├── index.tsx
└── segunda.tsx
```

**Configuración de la cabecera personalizada (`_layout.tsx`)**

Mediante `screenOptions` aplicamos un color de fondo personalizado (`#216c76`), texto en blanco (`#fff`), alineación centrada del título (`center`) y ocultamos la flecha visual de regreso (`headerBackVisible: false`), estableciendo mi nombre como título principal.

```tsx
export default function LayoutP22() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: '#216c76' },
                headerTintColor: '#fff',
                headerTitleAlign: 'center',
                headerBackVisible: false,
            }}
        >
            <Stack.Screen name="index" options={{ title: 'Alejandro Donate' }} />
            <Stack.Screen name="segunda" options={{ title: 'Alejandro - Pantalla 2' }} />
        </Stack>
    );
}
```

**Pantallas y comprobación del retroceso (`index.tsx` y `segunda.tsx`)**

Desde `PrimeraP22Screen` navegamos hacia `SegundaP22Screen` mediante `router.push('/stack/p22/segunda')`. En la segunda vista comprobamos que, aunque desaparece el botón visual de la esquina superior izquierda, tanto el gesto lateral como el botón de atrás del sistema en Android siguen desapilando la pantalla y regresando al inicio sin problemas (además de contar con un botón explícito con `router.back()`).

```tsx
// En index.tsx:
<Button
    title="Ir a la segunda pantalla"
    onPress={() => router.push('/stack/p22/segunda')}
/>

// En segunda.tsx:
<Button title="Volver con router.back()" onPress={() => router.back()} />
```

**Resultado en el emulador**

* **Primera pantalla con la cabecera personalizada (título centrado en blanco sobre fondo `#216c76` y sin flecha atrás):**

![Primera pantalla cabecera personalizada P22](imagenesREADME/pantalla_inicial_stack_personalizado.png)

* **Segunda pantalla mostrando la ausencia del botón visual de retroceso en la cabecera:**

![Segunda pantalla sin botón visual atrás P22](imagenesREADME/pantalla_secundaria_stack_personalizada.png)

# Paso 23: Lista de tareas con Context compartido

En esta práctica desarrollamos una aplicación de gestión de tareas dividida en dos pantallas dentro de `src/app/stack/p23/` (listado principal y formulario de creación/edición). Para evitar que los datos se pierdan al navegar entre ambas vistas, implementamos un **Context** propio (`TareasContext.tsx`) que envuelve el navegador `Stack` y comparte el estado global de la lista.

**Estructura de rutas -> `src/app/stack/p23/`**

Creamos el archivo del proveedor de contexto junto con el layout del Stack y las dos pantallas del ejercicio, enlazando `/stack/p23` desde el menú principal:

```text
src/app/stack/p23/
├── TareasContext.tsx
├── _layout.tsx
├── index.tsx
└── formulario.tsx
```

**Creación del Context y proveedor (`TareasContext.tsx`)**

Definimos la estructura de cada `Tarea` (`id`, `texto` y `completada`), el componente `TareasProvider` que contiene el `useState` compartido y el hook personalizado `useTareas()` para leer o modificar el listado desde cualquier pantalla hija.

```tsx
export type Tarea = {
    id: number;
    texto: string;
    completada: boolean;
};

type TareasContexto = {
    tareas: Tarea[];
    setTareas: React.Dispatch<React.SetStateAction<Tarea[]>>;
};

export function TareasProvider({ children }: { children: React.ReactNode }) {
    const [tareas, setTareas] = useState<Tarea[]>([]);

    return (
        <TareasContext.Provider value={{ tareas, setTareas }}>
            {children}
        </TareasContext.Provider>
    );
}
```

**Envolver el navegador Stack (`_layout.tsx`)**

En el layout de la carpeta envolvemos `<Stack>` con `<TareasProvider>` para que tanto el listado (`index`) como el formulario (`formulario`) accedan a la misma fuente de datos.

```tsx
export default function LayoutP23() {
    return (
        <TareasProvider>
            <Stack>
                <Stack.Screen name="index" options={{ title: 'Lista de Tareas' }} />
                <Stack.Screen name="formulario" options={{ title: 'Tarea' }} />
            </Stack>
        </TareasProvider>
    );
}
```

**Listado interactivo con `FlatList` (`index.tsx`)**

En `ListaTareasScreen` mostramos las tareas almacenadas en el contexto. Cada tarjeta permite alternar el estado `completada` (cambiando el icono entre `square-outline` y `checkbox-outline` y aplicando texto tachado), abrir la pantalla de edición enviando el `id` por parámetro o eliminar la tarea mediante `.filter()`.

```tsx
const marcarCompletada = (id: number) => {
    const nuevaLista = tareas.map((item) => {
        if (item.id === id) {
            return { ...item, completada: !item.completada };
        }
        return item;
    });
    setTareas(nuevaLista);
};

const eliminar = (id: number) => {
    const nuevaLista = tareas.filter((item) => item.id !== id);
    setTareas(nuevaLista);
};
```

**Creación y edición en el formulario (`formulario.tsx`)**

En `FormularioTareaScreen` recogemos el parámetro opcional `id` mediante `useLocalSearchParams()`. Si existe, cargamos el texto de esa tarea para editarla; si no, generamos un identificador único con `Date.now()` y añadimos la nueva tarea al principio de la lista, cerrando automáticamente la pantalla con `router.back()` tras guardar.

```tsx
const tareaEditar = tareas.find((item) => item.id === Number(id));
const [texto, setTexto] = useState(tareaEditar ? tareaEditar.texto : '');

const guardar = () => {
    if (!texto.trim()) {
        Alert.alert('Error', 'Escribe algo primero');
        return;
    }

    if (tareaEditar) {
        const nuevaLista = tareas.map((item) =>
            item.id === tareaEditar.id ? { ...item, texto: texto.trim() } : item
        );
        setTareas(nuevaLista); 
    } else {
        const nuevaTarea = {
            id: Date.now(),
            texto: texto.trim(),
            completada: false,
        };
        setTareas([nuevaTarea, ...tareas]);
    }

    router.back();
};
```

**Personalización con los `StyleSheet`**

Para diferenciar visualmente las tareas finalizadas, combinamos de forma condicional el estilo `tachado` en el componente `<Text>` cuando `item.completada` es verdadero:

```tsx
texto: {
    fontSize: 16,
    flex: 1,
},
tachado: {
    textDecorationLine: 'line-through',
    color: 'gray',
},
```

**Resultado en el emulador**

* **Pantalla inicial del listado de tareas:**

![Pantalla inicial lista de tareas P23](imagenesREADME/pantalla_formulario_tareas.png)

* **Pantalla de formulario rellenando una nueva tarea:**

![Rellenando formulario de tarea P23](imagenesREADME/rellenando_el_formulario.png)

* **Listado actualizado tras crear tareas nuevas:**

![Lista de tareas creada P23](imagenesREADME/lista_creada.png)

* **Tarea marcada como completada (icono marcado y texto tachado):**

![Tarea marcada como hecha P23](imagenesREADME/marcada_como_hecha.png)

# Paso 24: Drawer con tareas y About

En esta práctica creamos un menú lateral (`Drawer`) con dos opciones: **Tareas**, que abre un `Stack` con la lista y el detalle de cada tarea, y **About**, con mi información personal. Reutilizamos el Context de la práctica 23 para compartir las tareas entre pantallas.

**Estructura de rutas -> `src/app/drawer/p24/`**

```text
src/app/drawer/p24/
├── _layout.tsx
├── about.tsx
└── (tareas)/
    ├── _layout.tsx
    ├── index.tsx
    └── detalle.tsx
```

Los paréntesis de `(tareas)` hacen que la carpeta no aparezca en la ruta. Por eso la lista se abre en `/drawer/p24`.

**Menú lateral (`_layout.tsx`)**

Cada `Drawer.Screen` es una opción del menú. `TareasProvider` envuelve el `Drawer` para que la lista y el detalle usen las mismas tareas.

```tsx
<TareasProvider>
    <Drawer>
        <Drawer.Screen name="(tareas)" options={{ title: 'Tareas' }} />
        <Drawer.Screen name="about" options={{ title: 'About' }} />
    </Drawer>
</TareasProvider>
```

**Stack dentro del Drawer (`(tareas)/_layout.tsx`)**

El `Stack` abre el detalle encima de la lista. Ocultamos su cabecera porque el `Drawer` ya tiene la suya, con el botón del menú.

```tsx
return <Stack screenOptions={{ headerShown: false }}/>
```

**De la lista al detalle**

Al pulsar una tarea, la lista envía su `id` como parámetro:

```tsx
router.push({
    pathname: '/drawer/p24/detalle',
    params: { id: id }
});
```

El detalle recoge ese `id` y busca la tarea. Usamos `Number(id)` porque los parámetros llegan como texto.

```tsx
const { id } = useLocalSearchParams<{ id: string }>();
const tarea = tareas.find((item) => item.id === Number(id));
```

Desde esta pantalla también se puede cambiar la tarea entre pendiente y completada.

**Resultado**

* **Menú lateral con las dos opciones:**

![Menú lateral P24](imagenesREADME/menu_lateral.png)

* **Lista de tareas:**

![Lista de tareas P24](imagenesREADME/lista_tareas.png)

* **Detalle de una tarea:**

![Detalle de una tarea P24](imagenesREADME/detalle_tarea.png)

* **Pantalla About:**

![Pantalla About P24](imagenesREADME/pantalla_about.png)

# Paso 25: Personalización y orientación del Drawer

En esta práctica personalizamos el menú lateral: cambiamos su ancho, sus colores y su contenido. También comprobamos qué pasa con el menú al girar el dispositivo.

**Estructura de rutas -> `src/app/drawer/p25/`**

```text
src/app/drawer/p25/
├── _layout.tsx
├── index.tsx
└── about.tsx
```

**Permitir el giro de pantalla (`app.json`)**

La orientación estaba fijada en vertical (`portrait`). La cambiamos para que la app pueda girar:

```json
"orientation": "default",
```

**Estilos del menú (`_layout.tsx`)**

Con `screenOptions` ponemos el menú a 200 de ancho y cambiamos los colores del menú y de la cabecera.

```tsx
screenOptions={{
    drawerStyle: { width: 200, backgroundColor: '#d5ebff' },
    drawerActiveTintColor: '#1976d2',
    drawerInactiveTintColor: '#333',
    headerStyle: { backgroundColor: '#1976d2' },
    headerTintColor: '#fff',
}}
```

**Contenido personalizado con `drawerContent`**

`drawerContent` cambia el menú que viene por defecto por el nuestro. Añadimos un título y usamos `DrawerItemList` para mostrar los enlaces a las pantallas.

```tsx
function MenuPersonalizado(props: DrawerContentComponentProps) {
    return (
        <DrawerContentScrollView {...props}>
            <Text style={styles.titulo}>Menú de Alejandro</Text>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
}
```

**¿Qué pasa con los enlaces?**

| Prueba | Resultado |
| --- | --- |
| Sin `drawerContent` | Sale el menú por defecto, con los enlaces y sin título. |
| Con `drawerContent` y `DrawerItemList` | Salen el título y los enlaces. |
| Con `drawerContent`, pero sin `DrawerItemList` | Solo sale el título. Los enlaces desaparecen. |

Al usar un contenido propio, el menú solo muestra lo que ponemos nosotros. Por eso hay que añadir los enlaces con `DrawerItemList`.

**¿Qué pasa al girar el emulador?**

Al girar el emulador con el menú abierto, [...].

**Resultado**

* **Pantalla Inicio en vertical:**

![Pantalla Inicio en vertical P25](imagenesREADME/pantalla_inicio_vertial.png)

* **Pantalla About en vertical:**

![Pantalla About en vertical P25](imagenesREADME/pantalla_about_vertial.png)

* **Pantalla Inicio en horizontal:**

![Pantalla Inicio en horizontal P25](imagenesREADME/pantalla_inicio_hotizontal.png)

* **Pantalla About en horizontal:**

![Pantalla About en horizontal P25](imagenesREADME/pantalla_about_horizontal.png)

# Paso 26: Aplicación de mascotas

En esta práctica creamos un menú lateral con dos opciones, **Gatos** y **Perros**. Cada una muestra una lista y, al pulsar una mascota, se abre su ficha.

**Estructura de archivos**

```text
src/
├── components/
│   └── ListaMascotas.tsx
└── app/drawer/p26/
    ├── _layout.tsx
    ├── index.tsx
    ├── perros.tsx
    └── [id].tsx
```

**Una lista para las dos pantallas (`ListaMascotas.tsx`)**

El componente recibe el tipo de mascota y usa `filter` para mostrar solo las de ese tipo. Así no repetimos la misma lista en las dos pantallas.

```tsx
const lista = mascotas.filter((mascota) => mascota.tipo === tipo);
```

Cada pantalla solo indica qué tipo quiere:

```tsx
export default function GatosScreen() {
    return <ListaMascotas tipo="gato" />;
}
```

**Una ficha para todas las mascotas (`[id].tsx`)**

Al pulsar una mascota, enviamos su `id` en la ruta:

```tsx
router.push({
    pathname: '/drawer/p26/[id]',
    params: { id: id }
});
```

El archivo se llama `[id].tsx` porque esa parte de la ruta cambia: `/drawer/p26/1` abre la mascota 1 y `/drawer/p26/2` abre la 2. La ficha recoge el `id` y busca la mascota:

```tsx
const { id } = useLocalSearchParams<{ id: string }>();
const mascota = mascotas.find((item) => item.id === Number(id));
```

**Menú lateral (`_layout.tsx`)**

Reutilizamos el menú personalizado de la práctica 25 y le añadimos una foto y un icono en cada opción (`drawerIcon`). La ficha no debe salir en el menú, así que la ocultamos:

```tsx
<Drawer.Screen name="[id]" options={{ title: 'Ficha', drawerItemStyle: { display: 'none' } }} />
```

También usamos `backBehavior="history"` para que, al volver de una ficha, se abra la lista en la que estábamos.

**Resultado**

* **Menú lateral:**

![Menú lateral P26](imagenesREADME/menu_mascotas.png)

* **Lista de gatos:**

![Lista de gatos P26](imagenesREADME/lista_gatos.png)

* **Ficha de un gato:**

![Ficha de un gato P26](imagenesREADME/ficha_gato.png)

* **Lista de perros:**

![Lista de perros P26](imagenesREADME/lista_perros.png)

* **Ficha de un perro:**

![Ficha de un perro P26](imagenesREADME/ficha_perro.png)

# Paso 27: Tabs combinadas con Stack

En esta práctica creamos dos pestañas, **Inicio** y **Perfil**. Dentro de Inicio hay un `Stack` que permite abrir una pantalla de detalle y volver.

**Estructura de rutas -> `src/app/tabs/p27/`**

```text
src/app/tabs/p27/
├── _layout.tsx
├── perfil.tsx
└── (inicio)/
    ├── _layout.tsx
    ├── index.tsx
    └── detalle.tsx
```

**Pestañas (`_layout.tsx`)**

Cada `Tabs.Screen` es una pestaña. Con `focused` sabemos si está abierta: si lo está, mostramos el icono relleno, y si no, solo el borde.

```tsx
<Tabs.Screen name="perfil" options={{
    title: 'Perfil',
    tabBarIcon: ({ focused }) => <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color="gray" />
}}/>
```

**Stack dentro de una pestaña (`(inicio)/_layout.tsx`)**

El `Stack` está dentro de la pestaña Inicio. Ocultamos su cabecera porque `Tabs` ya tiene la suya.

```tsx
return <Stack screenOptions={{ headerShown: false }} />;
```

**Abrir el detalle y volver**

El botón de Inicio abre el detalle con `router.push()`, y el botón «Volver» lo cierra con `router.back()`:

```tsx
<Button title="Ver detalle" onPress={() => router.push('/tabs/p27/detalle')} />
```

```tsx
<Button title="Volver" onPress={() => router.back()} />
```

Si abrimos el detalle, cambiamos a Perfil y volvemos a Inicio, el detalle sigue abierto. Cada pestaña guarda su propia navegación.

**Resultado**

* **Pestaña Inicio:**

![Pestaña Inicio P27](imagenesREADME/tab_inicio.png)

* **Detalle dentro de Inicio:**

![Detalle dentro de Inicio P27](imagenesREADME/tab_detalle.png)

# Paso 28: Aplicación Pokémon

En esta práctica mostramos una lista de Pokémon con datos de **PokeAPI**. Al pulsar uno, se abre una pantalla con su imagen, peso, tipos y sprites.

**Estructura de archivos**

```text
src/
├── api/
│   └── pokemon.ts
└── app/stack/p28/
    ├── _layout.tsx
    ├── index.tsx
    └── [nombre].tsx
```

**Pedir los datos (`pokemon.ts`)**

Las dos pantallas usan la misma función y solo cambia el final de la ruta. Si el servidor responde con un error, `respuesta.ok` es `false` y lanzamos un error.

```ts
export async function pedirDatos(ruta: string) {
    const respuesta = await fetch('https://pokeapi.co/api/v2/' + ruta);
    if (!respuesta.ok) {
        throw new Error('No se pudieron obtener los datos');
    }
    return respuesta.json();
}
```

**Cargar la lista al abrir la pantalla (`index.tsx`)**

`useEffect` pide los datos al abrir la pantalla. El `[]` del final hace que solo se pidan una vez.

```tsx
useEffect(() => {
    const cargarLista = async () => {
        try {
            const datos = await pedirDatos('pokemon?limit=151');
            setPokemons(datos.results);
        } catch {
            setError(true);
        }
        setCargando(false);
    };
    cargarLista();
}, []);
```

**Estados de la pantalla**

| Estado | Qué se muestra |
| --- | --- |
| Cargando | Un círculo de carga (`ActivityIndicator`) |
| Error de conexión | El texto «Error de conexión» |
| Sin resultados | El texto «No hay resultados» |
| Datos cargados | La lista de Pokémon |

La carga y el error se comprueban antes de mostrar la lista:

```tsx
if (cargando) return <ActivityIndicator size="large" style={styles.centro} />;
if (error) return <Text style={styles.centro}>Error de conexión</Text>;
```

Si la búsqueda no encuentra nada, la `FlatList` muestra el texto de `ListEmptyComponent`:

```tsx
ListEmptyComponent={<Text>No hay resultados</Text>}
```

**Detalle de un Pokémon (`[nombre].tsx`)**

La lista envía el nombre en la ruta, por ejemplo `/stack/p28/pikachu`. El detalle lo recoge y pide los datos de ese Pokémon:

```tsx
const { nombre } = useLocalSearchParams<{ nombre: string }>();
```

```tsx
setPokemon(await pedirDatos('pokemon/' + nombre));
```

**Resultado**

* **Lista de Pokémon:**

![Lista de Pokémon P28](imagenesREADME/pokemon_lista.png)

* **Detalle de un Pokémon:**

![Detalle de un Pokémon P28](imagenesREADME/pokemon_detalle.png)

* **Búsqueda sin resultados:**

![Búsqueda sin resultados P28](imagenesREADME/pokemon_sin_resultados.png)

# Paso 29: Localización del dispositivo

En esta práctica creamos una pantalla con dos botones: uno pide permiso para usar la ubicación y el otro muestra la latitud y la longitud.

**Estructura de archivos**

```text
src/
├── screens/
│   └── LocalizacionScreen.tsx
└── app/
    └── practica29.tsx
```

**Instalar la librería**

```bash
npx expo install expo-location
```

**Pedir el permiso**

`requestForegroundPermissionsAsync` pregunta al usuario si deja usar la ubicación con la app abierta. Si acepta, el estado es `granted`. Si lo rechaza, mostramos un aviso.

```tsx
const pedirPermiso = async () => {
    const permiso = await Location.requestForegroundPermissionsAsync();
    if (permiso.status === 'granted') {
        setMensaje('Permiso concedido');
    } else {
        setMensaje('Has rechazado el permiso. Sin él no se puede leer la ubicación.');
    }
};
```

**Obtener las coordenadas**

`getCurrentPositionAsync` lee la posición actual. Si no hay permiso o el GPS está apagado, se ejecuta el `catch` y mostramos un error.

```tsx
const obtenerUbicacion = async () => {
    setMensaje('Buscando ubicación...');
    try {
        const posicion = await Location.getCurrentPositionAsync();
        setMensaje('Latitud: ' + posicion.coords.latitude + '\nLongitud: ' + posicion.coords.longitude);
    } catch {
        setMensaje('No se pudo obtener la ubicación. Revisa el permiso y el GPS.');
    }
};
```

**Resultado**

* **Permiso concedido:**

![Permiso concedido P29](imagenesREADME/ubicacion_permiso.png)

* **Latitud y longitud:**

![Latitud y longitud P29](imagenesREADME/ubicacion_coordenadas.png)

# Paso 30: Historial de ubicaciones

En esta práctica ampliamos la 29: ahora cada ubicación se guarda en el dispositivo con **AsyncStorage**. Con el botón «Historial» vemos todas las posiciones guardadas.

**Estructura de archivos**

```text
src/
├── screens/
│   └── HistoriaUbicacionesScreen.tsx
└── app/
    └── practica30.tsx
```

**Instalar la librería**

```bash
npx expo install @react-native-async-storage/async-storage
```

**Leer las posiciones guardadas**

AsyncStorage solo guarda texto. Con `JSON.parse` convertimos ese texto en una lista. Si todavía no hay nada guardado, devolvemos una lista vacía.

```tsx
const leerPosiciones = async (): Promise<Posicion[]> => {
    const texto = await AsyncStorage.getItem('posiciones');
    return texto ? JSON.parse(texto) : [];
};
```

**Guardar una posición nueva**

De cada posición guardamos la latitud, la longitud y el `timestamp`, que es la fecha y la hora en milisegundos. Antes de guardar, leemos las posiciones antiguas y añadimos la nueva. Si guardáramos solo la nueva, perderíamos el historial.

```tsx
const posiciones = await leerPosiciones();
await AsyncStorage.setItem('posiciones', JSON.stringify([...posiciones, nueva]));
```

**Mostrar el historial**

El botón «Historial» lee las posiciones y las muestra en una `FlatList`:

```tsx
const verHistorial = async () => {
    setHistorial(await leerPosiciones());
};
```

**Resultado**

* **Posición guardada:**

![Posición guardada P30](imagenesREADME/historial_guardada.png)

* **Historial de posiciones:**

![Historial de posiciones P30](imagenesREADME/historial_lista.png)

# Paso 31: Contenido web y noticias

En esta práctica mostramos una lista de noticias sacadas de un **RSS**. Al pulsar una, se abre su página dentro de la app con `WebView`.

**Estructura de rutas -> `src/app/stack/p31/`**

```text
src/app/stack/p31/
├── _layout.tsx
├── index.tsx
└── web.tsx
```

**Instalar las librerías**

`react-native-webview` muestra páginas web y `fast-xml-parser` lee el RSS.

```bash
npx expo install react-native-webview fast-xml-parser
```

**Obtener las noticias (`index.tsx`)**

Usamos el RSS de tecnología de El País. Un RSS es XML, no JSON, así que lo leemos como texto y `XMLParser` lo convierte en un objeto de JavaScript. Las noticias están en `rss.channel.item`.

```tsx
const respuesta = await fetch('https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/tecnologia/portada');
const xml = await respuesta.text();

const datos = new XMLParser().parse(xml);
setNoticias(datos.rss.channel.item);
```

De cada noticia mostramos el título y el enlace en una `FlatList`.

**Abrir una página web (`web.tsx`)**

La lista envía la dirección como parámetro:

```tsx
const abrirWeb = (url: string) => {
    router.push({ pathname: '/stack/p31/web', params: { url: url } });
};
```

La pantalla la recoge y la muestra con `WebView`. Así sirve para cualquier página: las noticias y el botón «Abrir React Native».

```tsx
const { url } = useLocalSearchParams<{ url: string }>();

return <WebView source={{ uri: url }} style={{ flex: 1 }} />;
```

`WebView` solo funciona en Android e iOS. En el navegador se ve la lista, pero no las páginas.

**Resultado**

* **Lista de noticias:**

![Lista de noticias P31](imagenesREADME/noticias_lista.png)


# Paso 32: Guardar personas

En esta práctica guardamos personas en una base de datos **SQLite**. Los datos se quedan guardados aunque cerremos la app.

**Estructura**

```text
dossier-react-native/
├── metro.config.js
└── src/
    ├── db/
    │   └── personas.ts
    ├── screens/
    │   └── GuardarPersonasScreen.tsx
    └── app/
        └── practica32.tsx
```

**Instalar la librería**

```bash
npx expo install expo-sqlite
```

Para que SQLite funcione también en el navegador, añadimos el archivo `metro.config.js`.

**Preparar la tabla (`personas.ts`)**

El código de la base de datos va en `src/db/`, separado de la pantalla. `IF NOT EXISTS` crea la tabla solo la primera vez, así que no se duplica al volver a entrar.

```tsx
const db = await SQLite.openDatabaseAsync('dossier.db');
await db.execAsync(`
    CREATE TABLE IF NOT EXISTS personas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL
    );
`);
```

**Guardar una persona (`personas.ts`)**

El `?` es un hueco que SQLite rellena con el nombre. Así, lo que escribe el usuario se trata siempre como texto y nunca como una orden SQL. `lastInsertRowId` es el id de la persona que acabamos de guardar.

```tsx
const resultado = await db.runAsync('INSERT INTO personas (nombre) VALUES (?)', nombre);
return resultado.lastInsertRowId;
```

**El formulario (`GuardarPersonasScreen.tsx`)**

Al pulsar «Guardar», comprobamos que el nombre no esté vacío, lo guardamos y mostramos su id:

```tsx
const id = await guardarPersona(nombre.trim());
setMensaje(nombre.trim() + ' se ha guardado con el id ' + id);
```

**Resultado**

* **Primera persona guardada:**

![Persona guardada P32](imagenesREADME/persona_guardada.png)

* **Al volver a entrar en la pantalla:** la siguiente persona recibe el id 2. La tabla es la misma y la primera persona sigue guardada.

![Persona al volver P32](imagenesREADME/persona_al_volver.png)


# Paso 33: Recuperar personas

En esta práctica ampliamos la anterior: además de guardar personas, las leemos de la base de datos y las mostramos en una lista.

**Estructura**

```text
src/
├── db/
│   └── personas.ts
├── screens/
│   └── ListaPersonasScreen.tsx
└── app/
    └── practica33.tsx
```

Usamos la misma tabla que en la práctica 32, así que aparecen también las personas que guardamos allí.

**Leer las personas (`personas.ts`)**

`getAllAsync` ejecuta el `SELECT` y devuelve una lista con todas las personas. `<Persona>` le dice a TypeScript qué datos trae cada una.

```tsx
export type Persona = { id: number; nombre: string };

export const obtenerPersonas = async () => {
    const db = await abrirBaseDatos();
    return await db.getAllAsync<Persona>('SELECT id, nombre FROM personas ORDER BY id');
};
```

**Actualizar la lista (`ListaPersonasScreen.tsx`)**

`actualizarLista` lee la base de datos y guarda el resultado en el estado. La llamamos dentro de un `useEffect`, para que la lista se cargue al entrar en la pantalla.

```tsx
const actualizarLista = async () => {
    try {
        setPersonas(await obtenerPersonas());
    } catch {
        setMensaje('No se pudieron leer las personas.');
    }
};

useEffect(() => {
    actualizarLista();
}, []);
```

También la llamamos después de guardar, porque la lista no cambia sola:

```tsx
await guardarPersona(nombre.trim());
setMensaje('');
setNombre('');
await actualizarLista();
```

**Mostrar las personas**

Las mostramos en una `FlatList`, con el id como `keyExtractor`:

```tsx
<FlatList
    data={personas}
    keyExtractor={(item) => item.id.toString()}
    ListEmptyComponent={<Text>Todavía no hay personas guardadas.</Text>}
    renderItem={({ item }) => (
        <Text style={styles.persona}>{item.id} - {item.nombre}</Text>
    )}
/>
```

**Resultado**

* **Al entrar en la pantalla:** aparecen las personas guardadas en la práctica 32.

![Lista de personas P33](imagenesREADME/personas_lista.png)

* **Después de guardar a Pedro:** la lista se actualiza sin recargar la página.

![Lista actualizada P33](imagenesREADME/personas_lista_actualizada.png)


# Paso 34: Tienda de productos

En esta práctica creamos una tienda con dos pestañas: en una añadimos productos y en la otra los consultamos con filtros. Los productos se guardan en **SQLite**.

**Estructura**

```text
src/
├── db/
│   └── productos.ts
└── app/
    └── tabs/
        └── p34/
            ├── _layout.tsx
            ├── index.tsx
            └── lista.tsx
```

**La tabla de productos (`productos.ts`)**

Usamos la misma base de datos que en las prácticas anteriores, pero con otra tabla. SQLite no tiene `true` y `false`, así que en `descontinuado` guardamos 1 o 0.

```sql
CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    precio REAL NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    descontinuado INTEGER NOT NULL DEFAULT 0
);
```

**Añadir productos (`index.tsx`)**

Un `TextInput` siempre da texto, así que convertimos el precio y el stock en números antes de guardarlos. También cambiamos la coma del precio por un punto, porque JavaScript la necesita así.

```tsx
const precioNumero = Number(precio.replace(',', '.'));
const stockNumero = parseInt(stock);
```

Si falta algún dato o no es correcto, mostramos un mensaje y no guardamos nada.

**Buscar con filtros (`productos.ts`)**

Los filtros van como parámetros en los `?`. `LIKE` con un `%` a cada lado busca el texto en cualquier parte del nombre.

```tsx
const orden = ordenar ? 'nombre COLLATE NOCASE ASC' : 'id';

return await db.getAllAsync<Producto>(
    `SELECT * FROM productos WHERE nombre LIKE ? AND precio >= ? AND precio <= ? ORDER BY ${orden}`,
    '%' + texto + '%', minimo, maximo
);
```

El orden no puede ir en un `?`, porque es el nombre de una columna. No es peligroso, ya que solo puede ser uno de esos dos textos y el usuario no los escribe.

**Actualizar la lista (`lista.tsx`)**

La búsqueda está en un `useEffect` que se repite cada vez que cambia un filtro. Las pestañas no se cierran al cambiar de una a otra, así que usamos `useIsFocused` para buscar también al volver a la lista. Así aparecen los productos recién añadidos.

```tsx
const abierta = useIsFocused();

useEffect(() => {
    // ...
    if (abierta) cargarProductos();
}, [texto, minimo, maximo, ordenar, abierta]);
```

**Resultado**

* **Añadir un producto:**

![Añadir producto P34](imagenesREADME/tienda_añadir.png)

* **Lista de productos:**

![Lista de productos P34](imagenesREADME/tienda_lista.png)

* **Lista ordenada por nombre:**

![Lista ordenada P34](imagenesREADME/tienda_ordenada.png)

* **Lista filtrada por nombre y precio:**

![Lista filtrada P34](imagenesREADME/tienda_filtros.png)


# Paso 35: Crear categorías

En esta práctica ampliamos la tienda de la práctica 34 con una pestaña para crear categorías. Se guardan en **SQLite**, en una tabla nueva.

**Estructura**

```text
src/
├── db/
│   └── productos.ts
└── app/
    └── tabs/
        └── p34/
            ├── _layout.tsx
            ├── index.tsx
            ├── lista.tsx
            └── categorias.tsx
```

El único archivo nuevo es `categorias.tsx`. En `_layout.tsx` añadimos la pestaña y en `productos.ts`, la tabla y sus funciones.

**La tabla de categorías (`productos.ts`)**

`UNIQUE` impide que haya dos categorías con el mismo nombre.

```sql
CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE
);
```

**Guardar y recuperar categorías (`productos.ts`)**

```tsx
export const guardarCategoria = async (nombre: string) => {
    const db = await abrirTienda();
    await db.runAsync('INSERT INTO categorias (nombre) VALUES (?)', nombre);
};

export const obtenerCategorias = async () => {
    const db = await abrirTienda();
    return await db.getAllAsync<Categoria>('SELECT id, nombre FROM categorias ORDER BY id');
};
```

**La pestaña de categorías (`categorias.tsx`)**

Después de guardar, volvemos a leer la base de datos para actualizar la lista. Si la categoría está repetida, SQLite da un error y mostramos un mensaje.

```tsx
try {
    await guardarCategoria(nombre.trim());
    setMensaje(nombre.trim() + ' se ha guardado.');
    setNombre('');
    await actualizarLista();
} catch {
    setMensaje('No se pudo guardar. Comprueba que la categoría no exista ya.');
}
```

**Resultado**

* **Categorías guardadas:**

![Lista de categorías P35](imagenesREADME/categorias_lista.png)

* **Al repetir una categoría:** sale un mensaje y no se guarda.

![Categoría repetida P35](imagenesREADME/categorias_repetidas.png)


# Paso 36: Asignar categorías a productos

En esta práctica ampliamos el formulario de la tienda para elegir la categoría de cada producto. Es una relación **1:N**: una categoría puede tener muchos productos, pero cada producto tiene una sola categoría.

**Estructura**

No creamos archivos nuevos. Modificamos estos tres:

```text
src/
├── db/
│   └── productos.ts
└── app/
    └── tabs/
        └── p34/
            ├── index.tsx
            └── lista.tsx
```

**Añadir la categoría a la tabla (`productos.ts`)**

La tabla `productos` ya existía, así que le añadimos la columna `categoria_id` sin borrar los productos guardados. Antes miramos qué columnas tiene, para añadirla solo una vez.

```tsx
const columnas = await db.getAllAsync<{ name: string }>('PRAGMA table_info(productos)');
if (!columnas.some((columna) => columna.name === 'categoria_id')) {
    await db.execAsync('ALTER TABLE productos ADD COLUMN categoria_id INTEGER REFERENCES categorias(id)');
}
```

`REFERENCES` y `PRAGMA foreign_keys = ON` hacen que solo se pueda guardar el id de una categoría que exista.

**Elegir la categoría (`index.tsx`)**

Mostramos un botón por cada categoría guardada. Al pulsar uno, guardamos su id en el estado y el botón sale en azul.

```tsx
{categorias.map((categoria) => (
    <Pressable
        key={categoria.id}
        style={[styles.categoria, categoria.id === categoriaId && styles.elegida]}
        onPress={() => setCategoriaId(categoria.id)}
    >
        <Text>{categoria.nombre}</Text>
    </Pressable>
))}
```

Al guardar el producto, enviamos también ese id:

```tsx
await guardarProducto(nombre.trim(), precioNumero, stockNumero, descontinuado, categoriaId);
```

**Mostrar la categoría (`productos.ts` y `lista.tsx`)**

En el producto solo está guardado el id, así que usamos `LEFT JOIN` para obtener el nombre de la categoría. Con `LEFT` salen también los productos que no tienen ninguna.

```sql
SELECT productos.*, categorias.nombre AS categoria
FROM productos
LEFT JOIN categorias ON categorias.id = productos.categoria_id
```

En la lista, si el producto no tiene categoría, mostramos «ninguna»:

```tsx
<Text>Categoría: {item.categoria ?? 'ninguna'}</Text>
```

**Resultado**

* **Elegir la categoría al crear un producto:**

![Elegir categoría P36](imagenesREADME/producto_categoria.png)

* **El producto guardado con su categoría:**

![Producto con categoría P36](imagenesREADME/productos_categorias.png)


# Paso 37: Mostrar las categorías

En esta práctica añadimos a la tienda una pestaña de resumen. Muestra todas las categorías y, debajo de cada una, sus productos.

**Estructura**

El único archivo nuevo es `resumen.tsx`. En `_layout.tsx` añadimos la pestaña.

```text
src/app/tabs/p34/
├── _layout.tsx
├── index.tsx
├── lista.tsx
├── categorias.tsx
└── resumen.tsx
```

**Cargar los datos (`resumen.tsx`)**

Reutilizamos las funciones de `productos.ts`. A `buscarProductos` le pasamos los filtros vacíos para que devuelva todos los productos, ordenados por nombre.

```tsx
setCategorias(await obtenerCategorias());
setProductos(await buscarProductos('', 0, 999999, true));
```

Los datos se cargan cada vez que se abre la pestaña, así que aparecen también los productos recién añadidos.

**Mostrar cada categoría con sus productos**

La `FlatList` recorre las categorías. Dentro de cada una, `filter` se queda solo con sus productos y `map` los muestra uno debajo de otro.

```tsx
<View style={styles.categoria}>
    <Text style={styles.nombre}>{item.nombre}</Text>
    {productos
        .filter((producto) => producto.categoria === item.nombre)
        .map((producto) => (
            <Text key={producto.id}>{producto.nombre} - {producto.precio} €</Text>
        ))}
</View>
```

**Resultado**

* **Categorías con sus productos:**

![Categorías con sus productos P37](imagenesREADME/categorias_productos.png)


# Paso 38: Propietarios y casas

En esta práctica guardamos propietarios y casas en **SQLite** y los asociamos. Es una relación **N:M**: un propietario puede tener varias casas y una casa puede tener varios propietarios.

**Estructura**

```text
src/
├── db/
│   └── propietarios.ts
└── app/
    └── tabs/
        └── p38/
            ├── _layout.tsx
            ├── index.tsx
            ├── casas.tsx
            ├── asociar.tsx
            └── lista.tsx
```

Hay cuatro pestañas: añadir propietarios, añadir casas, asociarlos y ver la lista.

**Las tablas (`propietarios.ts`)**

Además de las tablas `propietarios` y `casas`, necesitamos una **tabla intermedia**. Cada fila une a un propietario con una casa.

```sql
CREATE TABLE IF NOT EXISTS propietarios_casas (
    propietario_id INTEGER NOT NULL,
    casa_ref TEXT NOT NULL,
    PRIMARY KEY (propietario_id, casa_ref),
    FOREIGN KEY (propietario_id) REFERENCES propietarios(id),
    FOREIGN KEY (casa_ref) REFERENCES casas(referencia_catastral)
);
```

* `PRIMARY KEY` con las dos columnas impide guardar dos veces la misma asociación.
* `FOREIGN KEY` impide asociar un propietario o una casa que no existen.

**Asociar una casa a un propietario (`asociar.tsx`)**

Escribimos el id del propietario y la referencia de la casa. La base de datos comprueba que existan los dos. Si falta alguno, da un error, no guarda nada y mostramos un mensaje.

```tsx
try {
    await asociarCasa(Number(propietarioId), referencia.trim());
    setMensaje('La casa ' + referencia.trim() + ' se ha asociado al propietario ' + propietarioId);
    setPropietarioId('');
    setReferencia('');
} catch {
    setMensaje('No se pudo asociar. Comprueba que existan los dos y que no estén ya asociados.');
}
```

**Obtener las casas de un propietario (`propietarios.ts`)**

El `JOIN` une cada casa con sus filas de la tabla intermedia, y el `WHERE` se queda solo con las de ese propietario.

```sql
SELECT casas.*
FROM casas
JOIN propietarios_casas ON propietarios_casas.casa_ref = casas.referencia_catastral
WHERE propietarios_casas.propietario_id = ?
```

**Mostrar la lista (`lista.tsx`)**

Recorremos los propietarios uno a uno, buscamos las casas de cada uno y lo mostramos todo en una `FlatList`.

```tsx
for (const propietario of await obtenerPropietarios()) {
    const casas = await obtenerCasasDePropietario(propietario.id);
    lista.push({ ...propietario, casas: casas });
}
```

**Resultado**

* **Propietario guardado:**

![Propietario guardado P38](imagenesREADME/propietario_guardado.png)

* **Casa guardada:**

![Casa guardada P38](imagenesREADME/casa_guardada.png)

* **Casa asociada a un propietario:**

![Casa asociada P38](imagenesREADME/casa_asociada.png)

* **Al asociar un propietario que no existe:** sale un mensaje y no se guarda.

![Error al asociar P38](imagenesREADME/asociacion_error.png)

* **Propietarios con sus casas:**

![Lista de propietarios P38](imagenesREADME/propietarios_lista.png)


# Paso 39: Eliminar asociaciones

En esta práctica añadimos una pestaña para eliminar la asociación entre un propietario y una casa, sin borrar ninguno de los dos.

**Estructura**

El único archivo nuevo es `eliminar.tsx`. En `_layout.tsx` añadimos la pestaña y en `propietarios.ts`, la función para borrar.

```text
src/
├── db/
│   └── propietarios.ts
└── app/
    └── tabs/
        └── p38/
            ├── _layout.tsx
            ├── index.tsx
            ├── casas.tsx
            ├── asociar.tsx
            ├── lista.tsx
            └── eliminar.tsx
```

**Borrar la asociación (`propietarios.ts`)**

Solo borramos una fila de la tabla intermedia, así que el propietario y la casa siguen guardados. El `AND` es importante: sin él se borrarían todas las casas de ese propietario.

```tsx
const resultado = await db.runAsync(
    'DELETE FROM propietarios_casas WHERE propietario_id = ? AND casa_ref = ?',
    propietarioId, referencia
);
return resultado.changes;
```

**La pestaña de eliminar (`eliminar.tsx`)**

Si la asociación no existe, SQLite no da ningún error: simplemente no borra nada. Por eso miramos cuántas filas se han borrado (`changes`) para saber qué mensaje mostrar.

```tsx
const borradas = await eliminarAsociacion(Number(propietarioId), referencia.trim());
if (borradas === 0) {
    setMensaje('Ese propietario y esa casa no están asociados.');
    return;
}
setMensaje('La asociación se ha eliminado.');
```

**Resultado**

* **Antes de eliminar:**

![Antes de eliminar P39](imagenesREADME/asociaciones_antes.png)

* **Asociación eliminada:**

![Asociación eliminada P39](imagenesREADME/asociacion_eliminada.png)

* **Después de eliminar:** el propietario sigue guardado, pero ya no tiene esa casa.

![Después de eliminar P39](imagenesREADME/asociaciones_despues.png)


# Paso 40: Guardado transaccional

En esta práctica guardamos varias casas en una sola **transacción**: o se guardan todas, o no se guarda ninguna.

**Estructura**

```text
src/
├── db/
│   └── propietarios.ts
├── screens/
│   └── TransaccionScreen.tsx
└── app/
    └── practica40.tsx
```

Usamos la tabla `casas` de la práctica 38.

**Guardar en una transacción (`propietarios.ts`)**

`saveAtOnce` recorre las casas y las guarda una a una dentro de la transacción. Si falla una, SQLite deshace también las que ya había guardado.

```tsx
export const saveAtOnce = async (casas: Casa[]) => {
    const db = await abrirBaseDatos();
    await db.withTransactionAsync(async () => {
        for (const casa of casas) {
            await db.runAsync(
                'INSERT INTO casas (referencia_catastral, direccion) VALUES (?, ?)',
                casa.referencia_catastral, casa.direccion
            );
        }
    });
};
```

Usamos `withTransactionAsync` porque `withExclusiveTransactionAsync` no funciona en el navegador.

**Los dos casos de prueba (`TransaccionScreen.tsx`)**

En el caso correcto, las dos casas son distintas. En el caso con error, la segunda repite la referencia de la primera, y eso no está permitido.

```tsx
const casasCorrectas: Casa[] = [
    { referencia_catastral: 'T1', direccion: 'Calle Luna 1' },
    { referencia_catastral: 'T2', direccion: 'Calle Luna 2' },
];

const casasConError: Casa[] = [
    { referencia_catastral: 'T3', direccion: 'Calle Luna 3' },
    { referencia_catastral: 'T3', direccion: 'Calle Luna 4' },
];
```

Después de cada intento volvemos a leer la base de datos, para ver qué se ha guardado de verdad.

**Resultado**

* **Caso con error:** la primera casa (T3) era correcta, pero tampoco se guarda.

![Transacción con error P40](imagenesREADME/transaccion_error.png)

* **Caso correcto:** se guardan las dos casas.

![Transacción correcta P40](imagenesREADME/transaccion_correcta.png)


# Estado de las prácticas y problemas encontrados

| Práctica | Estado | Necesita | Problemas encontrados y solución |
| --- | --- | --- | --- |
| 1. Hola mundo | Terminada | - | Ninguno |
| 2. Contador | Terminada | - | Ninguno |
| 3. Estilos separados | Terminada | - | Usa la misma pantalla que la práctica 2. |
| 4. Tres cajas | Terminada | - | Ninguno |
| 5. Flex dinámico | Terminada | - | Ninguno |
| 6. Botones táctiles | Terminada | - | Seguía usando los botones normales. Creé `CajaTactil` con `TouchableHighlight` y `TouchableOpacity`. |
| 7. Estilos personalizados | Terminada | - | Ninguno |
| 8. Círculos dinámicos | Terminada | - | Ninguno |
| 9. Alineación e imágenes | Terminada | Internet | Ninguno |
| 9.1. Imagen aleatoria | Terminada | - | Ninguno |
| 10. Calculadora | Terminada | - | No encadena operaciones: 2+3+4 da 7. Hay que pulsar `=` entre ellas, y `C` para empezar otra cuenta. |
| 11. Hook de la calculadora | Terminada | - | Lo mismo que la práctica 10, porque usa la misma lógica. |
| 12. Color aleatorio | Terminada | Emulador | En Chrome no sale la alerta y no se puede cambiar el color. Hay que probarla en el emulador. |
| 13. Introducir color | Terminada | - | En Chrome no se ven las alertas. |
| 14. Borde y formulario | Terminada | - | Los comentarios con `//` salían escritos en la pantalla. Dentro del `return` hay que usar `{/* */}`. |
| 15. Formulario y FlatList | Terminada | - | La sobrescribí al hacer la práctica 16. La recuperé de un commit anterior. |
| 16. Lista de productos | Terminada | - | El precio no acepta coma, hay que escribirlo con punto. |
| 17. Calculadora de IMC | Terminada | - | Ninguno |
| 18. Diario de emociones | Terminada | - | En Chrome no se ven las alertas. |
| 19. Diario con emoticonos | Terminada | - | Me la salté y la hice después de la 20. |
| 20. Primer Stack | Terminada | - | Ninguno |
| 21. Stack con parámetros | Terminada | - | Ninguno |
| 22. Cabecera del Stack | Terminada | - | Salían dos cabeceras. Oculté la general con `headerShown: false`. |
| 23. Tareas con Context | Terminada | - | Al editar no se guardaban los cambios. Faltaban `return tarea` y `setTareas`. |
| 24. Drawer con tareas | Terminada | - | La ruta daba error porque la carpeta se llamaba `tareas` en vez de `(tareas)`. Le cambié el nombre. |
| 25. Drawer personalizado | Falta comprobar el giro en el emulador | - | Ninguno |
| 26. Mascotas | Terminada | Internet | Ninguno |
| 27. Tabs con Stack | Terminada | - | La ruta nueva salía como «is not assignable» porque Expo estaba parado. Lo arranqué y se actualizaron las rutas. |
| 28. Pokémon | Terminada | Internet | Ninguno |
| 29. Localización | Falta probarla en el emulador | Permiso de ubicación | Ninguno |
| 30. Historial de ubicaciones | Falta probarla en el emulador | Permiso de ubicación | Ninguno |
| 31. Web y noticias | Falta probar las páginas en el emulador | Internet | Daba error porque `index.tsx` estaba vacío. Además, `WebView` no funciona en el navegador, solo en el móvil. |
| 32. Guardar personas | Falta probarla en el emulador | - | SQLite necesita `metro.config.js` para funcionar en el navegador. También creé la carpeta `db` dentro de `app` y la moví a `src`. |
| 33. Recuperar personas | Falta probarla en el emulador | - | Ninguno |
| 34. Tienda de productos | Falta probarla en el emulador | - | Ninguno |
| 35. Crear categorías | Falta probarla en el emulador | - | Ninguno |
| 36. Asignar categorías | Falta probarla en el emulador | - | La tabla `productos` ya existía sin categoría. Añadí la columna con `ALTER TABLE` para no perder los datos. |
| 37. Mostrar las categorías | Falta probarla en el emulador | - | Ninguno |
| 38. Propietarios y casas | Falta probarla en el emulador | - | Ninguno |
| 39. Eliminar asociaciones | Falta probarla en el emulador | - | Ninguno |
| 40. Guardado transaccional | Falta probarla en el emulador | - | `withExclusiveTransactionAsync` no funciona en el navegador. Usé `withTransactionAsync`. |

<!-- {% endraw %} -->
