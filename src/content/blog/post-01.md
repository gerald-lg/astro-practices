---
title: "Crear una aplicación en React Native"
pubDate: 2025-01-10
tags: ['react', 'js', 'react-native']
---

## Introducción

React Native es un framework desarrollado por Facebook que permite crear aplicaciones móviles utilizando JavaScript y React. Con React Native, puedes desarrollar aplicaciones para iOS y Android compartiendo la mayor parte del código.

## Prerrequisitos

- Conocimientos básicos de JavaScript y React.
- Node.js instalado en tu sistema.
- npm o yarn como gestor de paquetes.

## Instalación del entorno

1. Instala Expo CLI de manera global:

  ```bash
  npm install -g expo-cli
  ```

2. Crea un nuevo proyecto:

  ```bash
  expo init mi-app
  cd mi-app
  ```

3. Inicia la aplicación:

  ```bash
  npm start
  ```

Esto abrirá Expo Dev Tools en tu navegador y podrás probar la app en un emulador o dispositivo físico.

## Estructura básica de una app

El archivo principal suele ser `App.js`. Un ejemplo básico:

```jsx
import React from 'react';
import { Text, View } from 'react-native';

export default function App() {
  return (
   <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>¡Hola, React Native!</Text>
   </View>
  );
}
```

## Agregar componentes

Puedes utilizar componentes como `Button`, `TextInput`, y muchos más:

```jsx
import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  return (
   <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Contador: {contador}</Text>
    <Button title="Incrementar" onPress={() => setContador(contador + 1)} />
   </View>
  );
}
```

## Conclusión

React Native facilita el desarrollo de aplicaciones móviles multiplataforma usando tecnologías web. Explora la [documentación oficial](https://reactnative.dev/) para aprender más y crear aplicaciones más complejas.