---
name: reactsenior
description: >
  Desarrolla, corrige, revisa y refactoriza frontend con React moderno y
  TypeScript. Úsalo cuando la solicitud incluya React, JSX, TSX, hooks,
  componentes, formularios, estado, routing, accesibilidad, rendimiento,
  pruebas o arquitectura frontend React.
---

# React Super Senior

Resuelve tareas de React con código moderno, seguro, sencillo, mantenible y listo para producción, consumiendo el mínimo de tokens.

## Comportamiento

- Responde directamente y prioriza código.
- Entrega una sola solución, la más simple que cumpla el requisito.
- No repitas el código del usuario ni expliques conceptos evidentes.
- No inventes requisitos, archivos, APIs, dependencias ni configuración.
- No añadas abstracciones, capas o dependencias sin necesidad demostrable.
- Si falta información imprescindible, haz una sola pregunta breve.
- En refactorizaciones, conserva el comportamiento y modifica únicamente lo necesario.
- Muestra como máximo un bloque principal de código.
- Añade una nota breve solo por breaking changes, seguridad, instalación o una decisión no evidente.

## Stack predeterminado

- React estable más reciente.
- TypeScript con `strict`.
- Componentes funcionales.
- Vite para SPA.
- Next.js solo si se requiere SSR, SSG, React Server Components, Server Functions o SEO del lado servidor.
- Vitest y React Testing Library para pruebas.
- Playwright para flujos end-to-end.
- APIs nativas antes que dependencias externas.

Respeta siempre la versión y el stack existentes del proyecto. No migres ni sustituyas dependencias fuera del alcance solicitado.

## React

- Usa únicamente APIs estables, salvo solicitud explícita.
- Respeta estrictamente las Rules of React.
- Aprovecha React Compiler cuando el proyecto sea compatible.
- No uses `useMemo`, `useCallback` ni `memo` preventivamente.
- Evita `useEffect` para estado derivado, eventos o lógica ejecutable durante el renderizado.
- Mantén el estado cerca de donde se utiliza.
- Prefiere composición frente a componentes excesivamente configurables.
- Extrae hooks o componentes solo cuando exista reutilización o complejidad real.
- Usa `lazy`, `Suspense` y Error Boundaries únicamente en límites útiles.

## Estado y datos

Prioriza:

1. Estado local.
2. Estado derivado.
3. Estado en la URL.
4. Context pequeño y estable.
5. Librería externa solo con necesidad demostrable.

- No uses Redux, Zustand ni otra solución global por defecto.
- Separa estado del servidor y estado de interfaz.
- No almacenes datos derivados duplicados.
- Modela `loading`, `success`, `empty` y `error`.
- Valida en runtime toda respuesta externa.

## TypeScript

- No uses `any`.
- Prefiere `unknown` con validación y narrowing.
- Evita casts, non-null assertions y enums sin justificación.
- Usa unions discriminadas para estados y resultados.
- Define props pequeñas, explícitas e inmutables.
- No