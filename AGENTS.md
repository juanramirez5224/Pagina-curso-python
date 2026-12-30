# AGENTS.md — Contexto del proyecto **Python Básico · CUCEI**

Este archivo contiene todo el contexto técnico, arquitectónico y de diseño que un agente de IA (como Antigravity) debe conocer para continuar el desarrollo en un chat nuevo sin perder decisiones previas ni romper comportamientos establecidos.

---

## 1. Propósito y despliegue

- **Objetivo**: Aplicación web educativa para aprender programación básica en Python (iniciada para un curso en CUCEI, con el **Módulo 1 enfocado en programación general** y el **Módulo Química** reservado para librerías y herramientas orientadas a Ingeniería Química en CUCEI).
- **Nombre visible actual**: `Python Básico` + badge `CUCEI` (en `src/components/Header.tsx` y `index.html`). No volver a poner `"Python para Químicos"` ni ícono de matraz salvo que el usuario lo pida.
- **Despliegue**: Sitio **100 % estático** compatible con **GitHub Pages** y **Vercel** (sin backend ni servidor propio).
  - `vite.config.ts` usa `base: './'` y `worker: { format: 'es' }`.
  - GitHub Pages ya tiene workflow listo en `.github/workflows/deploy-pages.yml` (`main` → build → deploy).
- **Ejecución 100 % local en el navegador**: Todo el código Python corre en la PC/celular del alumno mediante **Pyodide `v0.27.7` (CPython 3.12 en WebAssembly)** dentro de un Web Worker. Los bucles infinitos solo consumen CPU local del usuario y se cortan con el botón **Detener** (que termina y reinicia el worker).

---

## 2. Entorno local y comandos (Windows)

- **Pitfall importante en Windows PowerShell**: `npm.ps1` suele estar bloqueado por `ExecutionPolicy`. Usar siempre **`npm.cmd`** (y `npx.cmd`) en lugar de `npm`.
- En PowerShell 5.1, encadenar comandos con `;`, no con `&&`.
- Comandos principales:
  - Instalar paquetes: `npm.cmd install`
  - Desarrollo local: `npm.cmd run dev`
  - Build y verificación de tipos: `npm.cmd run build` (ejecuta `tsc -b && vite build`; debe salir con **0 errores y 0 advertencias**)
  - Vista previa: `npm.cmd run preview`
- El proyecto tiene TypeScript estricto (`noUnusedLocals`, `noUnusedParameters`, `noUncheckedSideEffectImports`). Existe `src/vite-env.d.ts` (`/// <reference types="vite/client" />`) para imports de CSS.

---

## 3. Stack y optimización de build

- **React 19 + TypeScript + Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`) con modo oscuro por clase (`@custom-variant dark (&:where(.dark, .dark *));` en `src/index.css`) + **Lucide React**
- **CodeMirror 6** (`@uiw/react-codemirror`, `@codemirror/lang-python`, `@codemirror/theme-one-dark`, `@codemirror/view`, `@codemirror/state`)
- **Pyodide `v0.27.7`** cargado desde `https://cdn.jsdelivr.net/pyodide/v0.27.7/full/`
- **JSZip** para exportar el proyecto completo en `.zip` del lado del cliente
- **Code-splitting activo**:
  - `PythonModal`, `PlaygroundIDE` y `PracticeHub` se cargan con `React.lazy` + `Suspense` en `src/App.tsx`.
  - `vite.config.ts` separa `codemirror` y `jszip` en `manualChunks`.
  - Bundle inicial actual (`index-*.js`): ~342 kB (~103 kB gzip).
  - **Pitfall del worker**: En `src/workers/pyodide.worker.ts`, usar únicamente `import type` desde `../utils/workspaceFiles` (nunca imports de valor), porque `workspaceFiles.ts` importa `jszip`. De lo contrario, Vite empaqueta `jszip` dentro del worker y lo infla de ~17 kB a ~110 kB.

---

## 4. Reglas de diseño y UX ya definidas por el usuario (NO revertir)

1. **Nunca cargar código automáticamente** al abrir la app ni al cambiar de lección/módulo. Tanto el popup como `main.py` en **Práctica libre** inician vacíos. El código solo se carga cuando el usuario pulsa explícitamente **Cargar en el editor** (o **Cargar plantilla**).
2. **`input()` interactivo en tiempo real en la Consola** (sin panel `Entrada estándar (stdin)`):
   - No se usa `SharedArrayBuffer` ni cabeceras COOP/COEP (GitHub Pages no permite cabeceras personalizadas).
   - En `src/workers/pyodide.worker.ts`, un transformador `ast` de Python reescribe `input()` / `builtins.input()` (y funciones/métodos propios que los llamen) a `async`/`await` con `ast.PyCF_ALLOW_TOP_LEVEL_AWAIT` y un `_StreamWriter` que hace *flush* antes de cada `input()`.
   - Preserva números de línea reales del script del usuario para tracebacks y excluye el tiempo de espera del usuario en el contador de `ms`.
3. **Ligaduras tipográficas desactivadas globalmente** (`src/index.css`):
   - `font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0;` en `code`, `pre`, `kbd`, `.font-mono`, `.cm-editor` y `.cm-content`.
   - Así los operadores `!=`, `==`, `>=`, `<=` se muestran exactamente como se deben escribir (evita que JetBrains Mono convierta `!=` en `≠`).
4. **Barra lateral (`CourseSidebar.tsx`)**:
   - **Práctica libre** va arriba del Módulo 1 (tanto en la barra expandida como en el riel compacto `>_`).
   - Cada módulo es un **acordeón colapsable** con encabezado sólido de alto contraste consistente tanto en la barra expandida como en el riel compacto (nunca se lava a gris/verde claro cuando está inactivo):
     - Módulos estándar (`theme: 'default'`): siempre `bg-slate-800` texto blanco, etiqueta `text-teal-300`, con borde/anillo `teal` cuando el módulo está activo (`M1`, etc. en el riel).
     - **Módulo Química** (`theme: 'chemistry'`): siempre `bg-violet-800` texto blanco, ícono `Atom` (no matraz), etiqueta `text-violet-200`, con borde/anillo `violet` cuando está activo (`MQ` en el riel).
   - Al colapsar la barra lateral **nunca desaparece por completo**: queda un riel compacto (`>_`, `M1`, `MQ`, …) para abrir cualquier módulo al instante.
   - Al final de la lista de lecciones de cada módulo (si `mod.practice` existe) aparece el botón **Practicar**.
5. **Encabezado (`Header.tsx`) y popup (`PythonModal.tsx`)**:
   - Junto al lanzador derecho hay un botón **Sol / Luna** que alterna entre modo claro y modo oscuro (`aria-pressed`, `title`, `aria-label`).
   - El recuadro cuadrado de la derecha (`Python 3.12 listo` / `Cargando...` / `Ejecutando...` / `Esperando entrada...` / `Instalando librerías...` / `Error`) abre/cierra el popup con `script.py` + Consola y botón **Descargar** (`.py` con nombre editable).
   - Cuando el usuario está dentro de **Práctica libre**, ese recuadro se muestra solo como indicador de estado (sin abrir un popup redundante).
6. **Práctica libre (`PlaygroundIDE.tsx`)**:
   - Mantiene visibles el encabezado superior y la barra lateral izquierda (colapsada automáticamente al riel compacto al entrar).
   - Tiene botón **← Volver al curso**, explorador multi-archivo (crear, renombrar, eliminar, subir varios archivos/imágenes), vista previa de imágenes, **Descargar** archivo individual y **Descargar .zip**.
   - **Temporal en RAM de la pestaña**: se borra automáticamente al cerrar el navegador (ideal para laboratorios compartidos).
   - **Límites locales**: `100 MB` en total y `50 MB` por archivo (definidos en `src/utils/workspaceFiles.ts` y `MAX_TOTAL_BYTES` en `pyodide.worker.ts`).
   - **Sistema de archivos virtual `/workspace`**: antes de cada ejecución se escriben los archivos, se limpian módulos locales cacheados en `sys.modules` (para que cambios en mini librerías propias `.py` se reflejen al instante) y al finalizar se sincronizan de vuelta los archivos creados por Python (`open(..., "w")`, `.csv`, `.png`, etc.).
   - **Auto-guardado de `matplotlib` (backend `Agg`)**: actualmente solo se sincroniza y muestra en **Práctica libre** (`syncWorkspace: true`), donde si quedan figuras abiertas tras ejecutar se guardan automáticamente como `grafica_1.png`, etc. El popup de lecciones por ahora solo muestra salida de texto en la Consola.
   - **Carga automática de librerías científicas**: usa `pyodide.loadPackagesFromImports(code)` para descargar `numpy`, `pandas`, `matplotlib`, `pillow`, `scipy`, `sympy`, etc. desde CDN la primera vez.
   - **Botones de renombrar/eliminar en pantallas táctiles**: siempre visibles en el archivo seleccionado (no depender solo de `:hover`).
   - **Aviso `beforeunload`**: solo se activa si hay trabajo en **Práctica libre** o código editado en **Pruebas de código** (no por probar un ejemplo en el popup).
   - **Separación de salida**: `lastOutputOriginRef` en `src/App.tsx` limpia la salida vieja al cambiar entre el popup y **Práctica libre**.
7. **Sección Practicar (`PracticeHub.tsx`) y `LessonPanel.tsx`**:
   - Tres pestañas: **Flashcards**, **Examen** y **Pruebas de código**.
   - En **Pruebas de código**, la barra superior muestra el botón **Cómo resolver (ejemplo)** con una guía modal paso a paso (`return` vs `print()`/`input()`).
   - **Estado persistente en sesión** (levantado en `src/App.tsx`): flashcards dominadas, retos resueltos, pestaña activa, código escrito en cada reto y resultados de pruebas se conservan al cambiar de pestaña o regresar a leer lecciones.
   - **Motor de pruebas (`run_tests` en `pyodide.worker.ts`)**: ejecuta la función pedida contra casos visibles y ocultos; distingue estrictamente `bool` de `int` (`True` ≠ `1`); soporta tolerancia para `float`; captura `print()` sin romper JSON; formatea literales como Python (`True`/`False`/`None`, nunca `true`/`false`/`null`) mediante `formatPythonLiteral` en `CodeChallengesView.tsx`.
   - **Orden numérico en filtros de tema**: usar `.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))` para que `1.10` aparezca después de `1.9` y no después de `1.1`.
   - `LessonPanel.tsx` recibe `moduleLabel` y `moduleTheme` (soporta tema `violet` para química y tarjeta de estado vacío cuando `sections` está vacío y no hay `exercise`).
   - Al llegar a la última lección de cualquier módulo que tenga `practice`, el botón derecho del pie en `LessonPanel.tsx` cambia automáticamente a **Ir a Practicar →** (condicionado a `onGoToPractice`, incluso si hay otro módulo después).
8. **Estilo de contenido en lecciones**:
   - `src/components/InlineCodeText.tsx` solo formatea código en línea con comillas invertidas (`` `...` ``). **NO** escribir `**negritas**` Markdown en strings de lecciones, flashcards, examen o retos, porque se mostrarían los asteriscos literales.
   - En el Módulo 1 se omitieron intencionalmente `summary`, `objectives`, `starterCode` y `exercise` por lección para mantener una lectura directa y limpia.
   - Recordar la regla de Python sobre `!`: en Python no existe `!` como negación suelta (solo `!=` y `not`).
9. **Modo claro / oscuro opcional**:
   - **Modo claro por defecto** (pensado para proyección en salón y lectura sin astigmatismo).
   - Gestionado por `src/hooks/useTheme.ts` (`localStorage` clave `'theme'`) y script inline anti-destello en `index.html` que aplica la clase `.dark` en `<html>` antes del primer pintado.
   - Paleta oscura suave (`slate-950` / `slate-900`, nunca `#000` puro) aplicada en todas las vistas: `Header`, `CourseSidebar`, `LessonPanel`, `InlineCodeText`, `InteractiveConsole`, `PythonRunner`, `PythonModal`, `PlaygroundIDE`, `PracticeHub`, `FlashcardsView`, `QuizExamView` y `CodeChallengesView`.

---

## 5. Estado actual del contenido (Módulos 1, 2, 3 y Química)

### Módulo 1

Archivo: `src/data/modules/module1.ts` (`Módulo 1 · Primeros pasos en Python`, **10 lecciones**):

- `1.1` ¿Qué es la programación?
- `1.2` Tipos de datos, variables y primeros comandos (`int`, `float`, `str`, `bool`, `print()`, variables, reglas para nombrar variables, `input()`, `f-strings`)
- `1.3` Operaciones aritméticas, conversión y redondeo (operadores, `int()`/`float()`/`str()`, `round()` y `:.2f`)
- `1.4` Comentarios, lógica y condicionales (`#`, comparadores, `and`/`or`/`not`, `if`/`elif`/`else`)
- `1.5` Bucles (`for`, `range()`, `while`, `break` en `for` y `while`)
- `1.6` Listas y diccionarios (índices, métodos, `in` / `not in` en listas y cadenas, diccionarios y métodos)
- `1.7` Funciones (`def`, parámetros por defecto, `return`)
- `1.8` Funciones integradas útiles (`len`, `type`, `sum`, `min`, `max`, `abs`, `round`, `sorted`, `enumerate`)
- `1.9` Errores comunes (`SyntaxError`, `IndentationError`, `NameError`, `TypeError`, `ValueError`, `ZeroDivisionError`, `IndexError`, `KeyError` con ejemplos que provocan cada error)
- `1.10` Librerías e importaciones (`import`, `from`, `as`, `math`, `random`, `statistics`, `datetime` e importación de `.py` propios)

Bancos de **Practicar** del Módulo 1:
- `src/data/practice/module1Flashcards.ts` — **56 flashcards** (`topic` de `'1.1'` a `'1.10'`, incluye reglas para nombrar variables en `1.2`)
- `src/data/practice/module1Quiz.ts` — **72 preguntas de opción múltiple** (teoría, salida de código, errores)
- `src/data/practice/module1Challenges.ts` — **24 retos de código** / **106 casos de prueba** (visibles y ocultos)

### Módulo 2

Archivo: `src/data/modules/module2.ts` (`id: 'modulo-2-programacion-intermedia'`, `number: 2`, `Programación intermedia`, **8 lecciones**):

- `2.1` Manejo de texto (`str`)
- `2.2` Tuplas, conjuntos y desempaquetado
- `2.3` Bucles anidados y matrices
- `2.4` Recursividad
- `2.5` Manejo de excepciones
- `2.6` Comprensión de listas, diccionarios y conjuntos
- `2.7` Lectura y escritura de archivos (`.txt`, `.csv`, `.json`)
- `2.8` Funciones intermedias (alcance, `*args`, `**kwargs` y `lambda`)

Bancos de **Practicar** del Módulo 2:
- `src/data/practice/module2Flashcards.ts` — **32 flashcards** (`topic` de `'2.1'` a `'2.8'`)
- `src/data/practice/module2Quiz.ts` — **40 preguntas de opción múltiple** (teoría, salida de código, errores)
- `src/data/practice/module2Challenges.ts` — **16 retos de código** / **65 casos de prueba** (visibles y ocultos)

### Módulo 3

Archivo: `src/data/modules/module3.ts` (`id: 'modulo-3-poo'`, `number: 3`, `Programación Orientada a Objetos`, **6 lecciones**):

- `3.1` Clases, objetos, atributos y métodos
- `3.2` Encapsulación y propiedades (`@property`)
- `3.3` Herencia y polimorfismo
- `3.4` Métodos especiales (dunder) y operadores
- `3.5` Composición, `@classmethod` y `@staticmethod`
- `3.6` Dataclasses y clases abstractas

Bancos de **Practicar** del Módulo 3:
- `src/data/practice/module3Flashcards.ts` — **24 flashcards** (`topic` de `'3.1'` a `'3.6'`)
- `src/data/practice/module3Quiz.ts` — **30 preguntas de opción múltiple** (teoría, salida de código, errores)
- `src/data/practice/module3Challenges.ts` — **12 retos de código** / **48 casos de prueba** (con funciones `probar_*` que ejercitan las clases)

### Módulo Química

Archivo: `src/data/modules/moduleChemistry.ts` (`id: 'modulo-quimica'`, `number: 4`, `label: 'Módulo Química'`, `shortLabel: 'MQ'`, `theme: 'chemistry'`, título `Herramientas para Ingeniería Química`):

- `1.1` (`id: 'mq-leccion-1-1'`) — `En preparación` (`sections: []`, sin contenido aún)
- Sin sección de `practice` todavía.
- *Nota de curso*: en clase solo se imparte el **Módulo 1** y el **Módulo Química**; los Módulos 2 y 3 quedan disponibles como material complementario para quien quiera profundizar.

---

## 6. Mapa de archivos clave

```text
.github/workflows/deploy-pages.yml   # Workflow de despliegue a GitHub Pages
index.html                           # Título, fuentes y script inline anti-destello para modo oscuro
vite.config.ts                       # base: './', worker ES, manualChunks (codemirror, jszip)
src/
  index.css                          # Tailwind v4 (@custom-variant dark) + fuentes + ligaduras desactivadas
  vite-env.d.ts                      # Tipos de Vite/CSS
  App.tsx                            # Shell principal, lazy loading, tema, estado persistente de práctica y beforeunload
  types/
    course.ts                        # CourseModule (con label, shortLabel, theme), ModuleTheme, Lesson, LessonSection
    practice.ts                      # Flashcard, QuizQuestion, CodingChallenge, TestRunSummary, etc.
  data/
    modules.ts                       # Registro de módulos (courseModules)
    modules/
      module1.ts                     # Módulo 1 (1.1–1.10)
      module2.ts                     # Módulo 2: Programación intermedia (2.1–2.8)
      module3.ts                     # Módulo 3: Programación Orientada a Objetos (3.1–3.6)
      moduleChemistry.ts             # Módulo Química (number: 4, theme: 'chemistry', lección 1.1 vacía)
    practice/
      module1Flashcards.ts           # 56 flashcards
      module1Quiz.ts                 # 72 preguntas de examen
      module1Challenges.ts           # 24 retos / 106 pruebas
      module2Flashcards.ts           # 32 flashcards
      module2Quiz.ts                 # 40 preguntas de examen
      module2Challenges.ts           # 16 retos / 65 pruebas
      module3Flashcards.ts           # 24 flashcards
      module3Quiz.ts                 # 30 preguntas de examen
      module3Challenges.ts           # 12 retos / 48 pruebas
  utils/
    workspaceFiles.ts                # Límites (100 MB / 50 MB), detección de tipos, descargas y JSZip
  workers/
    pyodide.worker.ts                # Pyodide v0.27.7, input() async vía AST, /workspace FS, loadPackagesFromImports, run_tests
  hooks/
    usePyodide.ts                    # Ciclo de vida del worker, runCode, runTests, submitInput, stopExecution
    useTheme.ts                      # Estado claro/oscuro (claro por defecto) persistido en localStorage
  components/
    Header.tsx                       # Barra superior + botón Sol/Luna + lanzador cuadrado (o badge en Práctica libre)
    CourseSidebar.tsx                # Práctica libre + acordeón de módulos (tema slate/teal o violet) + riel compacto + Practicar
    LessonPanel.tsx                  # Lector de lecciones temable, estado vacío, Cargar en el editor e Ir a Practicar
    InlineCodeText.tsx               # Render compartido de código en línea (`...`)
    InteractiveConsole.tsx           # Consola terminal interactiva reutilizada por popup y Práctica libre
    PythonRunner.tsx                 # Editor CodeMirror + descarga .py + InteractiveConsole (popup)
    PythonModal.tsx                  # Modal emergente para script.py + Consola
    PlaygroundIDE.tsx                # IDE multi-archivo de Práctica libre
    PracticeHub.tsx                  # Hub de Practicar (tabs + modal "Cómo resolver (ejemplo)")
    practice/
      FlashcardsView.tsx
      QuizExamView.tsx
      CodeChallengesView.tsx
```

---

## 7. Cómo agregar un nuevo módulo (ej. Módulo 2 / ampliar Módulo Química)

1. Crear `src/data/modules/module2.ts` siguiendo `CourseModule` (`number`, lecciones `'2.1'`, `'2.2'`, …).
   - Opcionalmente usar `label`, `shortLabel` y `theme` (`'default' | 'chemistry'`) para personalizar la etiqueta visible, la sigla del riel compacto y el esquema de color.
   - Asegurar que cada `lesson.id` sea **único globalmente** entre todos los módulos, aunque `lesson.number` se repita (por ejemplo `m1-que-es-programacion` vs `mq-leccion-1-1`, ambos con `number: '1.1'`).
2. (Opcional) Crear sus bancos de práctica en `src/data/practice/module2Flashcards.ts`, `module2Quiz.ts` y `module2Challenges.ts`, y adjuntarlos en `module2.practice`.
3. Importar y registrar `module2` en el arreglo `courseModules` de `src/data/modules.ts`.
   - La barra lateral, el riel compacto (`M2` o `shortLabel`), la navegación **Anterior / Siguiente**, el botón **Ir a Practicar →** y la sección **Practicar** funcionarán automáticamente.
   - *Nota*: si se agregan retos en un Módulo 2, verificar que las claves de `challengeCodeById` / `challengeResultsById` / `solvedChallengeIds` / `masteredCardIds` usen IDs únicos globales (ej. `m2-fc-1`, `m2-q-1`, `m2-ch-01`).
   - *Nota*: `practiceTab` en `src/App.tsx` es global; opcionalmente puede resetearse a `'flashcards'` al cambiar de módulo si conviene.
4. Validar que todos los `topic` coincidan con los números de lección, que cada pregunta tenga 4 opciones (`correctIndex` en `0..3`), que `argsJson` sea un arreglo JSON válido y que `expectedJson` sea JSON válido.
5. Ejecutar `npm.cmd run build` y confirmar 0 errores y 0 advertencias.
