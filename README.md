# Figma Site Clone (React + Vite + TS + Tailwind)

Proyecto base para replicar el sitio de Figma indicado por el usuario.

## Scripts
- dev: servidor de desarrollo
- build: compilar para producción
- preview: previsualizar build
- typecheck: verificación de tipos
- lint: linter

## Requisitos previos
- Node 18+

## Ejecutar
1. Instala dependencias
2. Arranca el servidor de desarrollo

```bash
npm ci
npm run dev
```

## Tailwind
Usa `src/index.css` con directivas @tailwind.

## Estructura
- src/modules: páginas y layout
- src/index.css: estilos con Tailwind

Reemplaza el contenido de `Home.tsx` y agrega componentes según el diseño.

## Assets

Se han añadido las siguientes carpetas para gestionar imágenes y otros activos:

- `src/assets` — para importar imágenes desde código (ej.: `import logo from './assets/logo.png'`). Estos archivos serán procesados por Vite y empaquetados.
- `public/assets` — para acceder directamente por URL en tiempo de ejecución (ej.: `/assets/banner.jpg`). Los archivos dentro de `public` se sirven tal cual desde la raíz.

Coloca imágenes que necesites importar desde componentes en `src/assets`. Si prefieres referenciarlas por URL (sin import), ponlas en `public/assets`.

## Publicar en GitHub Pages

El workflow `.github/workflows/deploy-pages.yml` compila y publica el sitio automáticamente al hacer push a `main`.

1. En GitHub, abre **Settings > Pages** y selecciona **GitHub Actions** como fuente de publicación.
2. Sube o integra los cambios en `main`. El workflow publica el sitio en `https://pepeperez88.github.io/clonGenerico/`.

El proyecto configura la ruta base `/clonGenerico/` y genera un `404.html` para que las rutas de React Router sigan funcionando al abrirlas directamente o recargar la página.