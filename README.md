Este es un nuevo proyecto [**React Native**](https://reactnative.dev), iniciado con [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Primeros pasos

> **Nota**: Asegúrate de haber completado la guía [Configura tu entorno](https://reactnative.dev/docs/set-up-your-environment) antes de continuar.

## Paso 1: Inicia Metro

Primero, deberás ejecutar **Metro**, la herramienta de compilación de JavaScript para React Native.

Para iniciar el servidor de desarrollo de Metro, ejecuta el siguiente comando desde la raíz de tu proyecto React Native:

```sh
# Usando npm
npm start

# O usando Yarn
yarn start
```

## Paso 2: Compila y ejecuta tu app

Con Metro ejecutándose, abre una nueva ventana/panel de terminal desde la raíz de tu proyecto React Native y usa uno de los siguientes comandos para compilar y ejecutar tu app de Android o iOS:

### Android

```sh
# Usando npm
npm run android

# O usando Yarn
yarn android
```

### iOS

Para iOS, recuerda instalar las dependencias de CocoaPods (esto solo debe ejecutarse en el primer clon o después de actualizar las dependencias nativas).

La primera vez que crees un proyecto nuevo, ejecuta el empaquetador de Ruby para instalar CocoaPods:

```sh
bundle install
```

Luego, y cada vez que actualices tus dependencias nativas, ejecuta:

```sh
bundle exec pod install
```

Para más información, visita la [Guía de inicio de CocoaPods](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Usando npm
npm run ios

# O usando Yarn
yarn ios
```

Si todo está configurado correctamente, deberías ver tu nueva aplicación ejecutándose en el emulador de Android, el simulador de iOS o en tu dispositivo conectado.

Esta es una forma de ejecutar tu aplicación; también puedes compilarla directamente desde Android Studio o Xcode.

## Paso 3: Modifica tu aplicación

Ahora que has ejecutado la aplicación correctamente, ¡hagamos los cambios!

Abre `App.tsx` en tu editor de texto preferido y realiza los cambios necesarios. Al guardar, tu app se actualizará automáticamente y reflejará estos cambios. Esto funciona con [Actualización rápida](https://reactnative.dev/docs/fast-refresh).

Para forzar la recarga, por ejemplo, para restablecer el estado de tu app, puedes realizar una recarga completa:

- **Android**: Pulsa la tecla <kbd>R</kbd> dos veces o selecciona **"Recargar"** en el **Menú del desarrollador**, al que se accede mediante <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) o <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).

- **iOS**: Pulsa <kbd>R</kbd> en el simulador de iOS.

## ¡Enhorabuena! :tada:

Has ejecutado y modificado correctamente tu aplicación React Native. :partying_face:

### ¿Y ahora qué?

- Si quieres añadir este nuevo código React Native a una aplicación existente, consulta la [Guía de integración](https://reactnative.dev/docs/integration-with-existing-apps).
- Si quieres saber más sobre React Native, consulta la [documentación](https://reactnative.dev/docs/getting-started).

# Solución de problemas

Si tienes problemas para que los pasos anteriores funcionen, consulta la página [Solución de problemas](https://reactnative.dev/docs/troubleshooting).

# Más información

Para obtener más información sobre React Native, consulta los siguientes recursos:

- [Sitio web de React Native](https://reactnative.dev) - Más información sobre React Native. - [Introducción](https://reactnative.dev/docs/environment-setup): una **descripción general** de React Native y cómo configurar tu entorno.
- [Aprende los conceptos básicos](https://reactnative.dev/docs/getting-started): una **visita guiada** a los **conceptos básicos** de React Native.
- [Blog](https://reactnative.dev/blog): lee las últimas publicaciones oficiales del **Blog** de React Native.
- [`@facebook/react-native`](https://github.com/facebook/react-native): el **repositorio** de código abierto de GitHub para React Native.
