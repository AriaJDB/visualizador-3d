# Visualizador 3D Pro

Un visualizador 3D interactivo y moderno construido con React, Vite y Three.js (a través de React Three Fiber). Permite cargar y visualizar modelos 3D con materiales PBR (texturas y reflejos) directamente en el navegador.

## 🚀 Características

- **Soporte GLTF/GLB:** Visualiza modelos optimizados para web (se recomienda `.glb`). Por defecto carga automáticamente el modelo `trabajo.glb`.
- **Controles de Cámara:** Navegación libre para orbitar, acercar y rotar el modelo en 360 grados usando el ratón o controles táctiles.
- **Iluminación Dinámica:** Control en tiempo real mediante *sliders* para luces ambientales, direccionales y reflejos IBL.
- **Entornos y Fondos:** Alterna sin problemas entre colores sólidos y un cielo dinámico con dispersión atmosférica.
- **Rendimiento y Compatibilidad:** Optimizaciones de resolución (DPR) para dispositivos móviles, acceso local por IP y compatibilidad ampliada para Smart TVs y navegadores antiguos.

## 🛠️ Tecnologías Utilizadas

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Three.js](https://threejs.org/)
- [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber/)
- [@react-three/drei](https://github.com/pmndrs/drei)
- [Lucide React](https://lucide.dev/) (Iconos)

## 📦 Instalación

1. Clona o descarga este repositorio en tu computadora.
2. **¡Importante!** Debido a los límites de tamaño de GitHub, el archivo del modelo 3D no se incluye en este repositorio. Debes colocar tu modelo 3D principal con el nombre **`trabajo.glb`** dentro de la carpeta **`public/`** (crea la carpeta si no existe).
3. Abre la terminal en el directorio principal del proyecto.
4. Asegúrate de tener instalado [Node.js](https://nodejs.org/) (se recomienda versión 18 o superior).
5. Instala las dependencias ejecutando:

```bash
npm install
```

## 🖥️ Uso y Arranque

El proyecto está configurado para que sea visible desde otros dispositivos conectados a tu misma red Wi-Fi. Tienes dos formas de ejecutarlo:

### Opción 1: Modo Desarrollo (Rápido, para Celulares y PCs)
Recomendado para trabajar e interactuar rápido. Cualquier cambio en el código o modelos se refleja al instante.
```bash
npm run dev
```
Abre la dirección `Network` que muestra la terminal (ej. `http://192.168.0.x:5173`) en tu dispositivo. *(Ojo: Las Smart TVs muy antiguas podrían mostrar pantalla blanca en este modo debido al uso de módulos modernos).*

### Opción 2: Modo Compatibilidad (Para Smart TVs o Producción)
Si necesitas abrir la aplicación en un navegador antiguo (como el de una Smart TV), este modo traduce el código y genera la compatibilidad necesaria (Polyfills).
1. Empaqueta el proyecto:
```bash
npm run build
```
2. Inicia el servidor de prueba:
```bash
npm run preview
```
Ingresa a la IP de red mostrada en tu televisor.

## 🎨 Guía: Exportando desde Blender

Para que los modelos 3D y sus texturas carguen de forma perfecta en esta aplicación:

1. Modela y texturiza normalmente en Blender.
2. Asegúrate de que las texturas de imagen estén vinculadas a un nodo **Principled BSDF** en el *Shader Editor*.
3. Ve a `File` > `Export` > `glTF 2.0 (.glb/.gltf)`.
4. En el panel lateral de opciones de exportación, asegúrate de tener seleccionado el formato **glTF Binary (.glb)**. Esto empaquetará todas las imágenes y datos dentro de un solo archivo seguro de importar a la web.
5. Haz clic en "Export glTF 2.0". Sube ese archivo `.glb` al visualizador web.
