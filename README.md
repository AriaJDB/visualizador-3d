# Visualizador 3D Pro

Un visualizador 3D interactivo y moderno construido con React, Vite y Three.js (a través de React Three Fiber). Permite cargar y visualizar modelos 3D con materiales PBR (texturas y reflejos) directamente en el navegador.

## 🚀 Características

- **Soporte GLTF/GLB:** Visualiza modelos optimizados para web (se recomienda `.glb` para integrar automáticamente todas las texturas).
- **Controles de Cámara:** Navegación libre para orbitar, acercar y rotar el modelo en 360 grados usando el ratón o controles táctiles.
- **Iluminación Dinámica:** Control en tiempo real mediante *sliders* para:
  - Luz Ambiental (intensidad global).
  - Luz Direccional (intensidad y color).
  - Reflejos IBL (Image-Based Lighting) para que los metales y texturas rugosas reaccionen de forma realista.
- **Entornos y Fondos:** Alterna sin problemas entre colores sólidos (mediante un selector de color) o un cielo dinámico con dispersión atmosférica profunda (Azul intenso).
- **Diseño Moderno:** Interfaz flotante con efecto *Glassmorphism* (cristal esmerilado).

## 🛠️ Tecnologías Utilizadas

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Three.js](https://threejs.org/)
- [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber/)
- [@react-three/drei](https://github.com/pmndrs/drei)
- [Lucide React](https://lucide.dev/) (Iconos)

## 📦 Instalación

1. Clona o descarga este repositorio en tu computadora.
2. Abre la terminal en el directorio principal del proyecto.
3. Asegúrate de tener instalado [Node.js](https://nodejs.org/) (se recomienda versión 18 o superior).
4. Instala las dependencias ejecutando:

```bash
npm install
```

## 🖥️ Arranque (Desarrollo)

Para visualizar la aplicación localmente, ejecuta el siguiente comando:

```bash
npm run dev
```

Esto levantará el servidor de Vite. Abre en tu navegador la ruta que te indica la terminal (por defecto suele ser `http://localhost:5173`).

## 🏗️ Construcción (Producción)

Si deseas empaquetar la aplicación para subirla a un servidor (como Vercel, Netlify o GitHub Pages), ejecuta:

```bash
npm run build
```
Esto generará los archivos optimizados dentro de una carpeta llamada `dist/`.

## 🎨 Guía: Exportando desde Blender

Para que los modelos 3D y sus texturas carguen de forma perfecta en esta aplicación:

1. Modela y texturiza normalmente en Blender.
2. Asegúrate de que las texturas de imagen estén vinculadas a un nodo **Principled BSDF** en el *Shader Editor*.
3. Ve a `File` > `Export` > `glTF 2.0 (.glb/.gltf)`.
4. En el panel lateral de opciones de exportación, asegúrate de tener seleccionado el formato **glTF Binary (.glb)**. Esto empaquetará todas las imágenes y datos dentro de un solo archivo seguro de importar a la web.
5. Haz clic en "Export glTF 2.0". Sube ese archivo `.glb` al visualizador web.
