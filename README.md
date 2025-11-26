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