Carpeta `src/assets`

Propósito:
- Guardar imágenes y otros activos que se importan desde código TypeScript/JSX.

Cómo usar:
- Importar desde componentes:
  import logo from './assets/logo.png';
  <img src={logo} alt="Logo" />

Notas:
- Estos archivos se incluirán en el bundle por Vite y pueden optimizarse por el build.
- Coloca aquí imágenes que prefieras importar directamente en los componentes.
