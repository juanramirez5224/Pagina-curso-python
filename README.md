# Python Básico · CUCEI

Sitio web estático para aprender programación básica en Python, diseñado para publicarse sin servidor backend en **Vercel** o **GitHub Pages**. Todo el código Python se ejecuta localmente en el navegador del alumno mediante **Pyodide (WebAssembly)** en un Web Worker.

## Características principales

- **Módulo 1 · Primeros pasos en Python** (`1.1` a `1.10`):
  - `1.1` ¿Qué es la programación?
  - `1.2` Tipos de datos, variables y primeros comandos (`int`, `float`, `str`, `bool`, `print()`, `input()`, `f-strings`)
  - `1.3` Operaciones aritméticas, conversión y redondeo (`int()`, `float()`, `str()`, `round()`, `:.2f`)
  - `1.4` Comentarios, lógica y condicionales (`#`, comparadores, `and`/`or`/`not`, `if`/`elif`/`else`)
  - `1.5` Bucles (`for`, `range()`, `while`, `break`)
  - `1.6` Listas y diccionarios (incluye `in` / `not in` y métodos principales)
  - `1.7` Funciones (`def`, parámetros por defecto y `return`)
  - `1.8` Funciones integradas útiles (`len`, `type`, `sum`, `min`, `max`, `abs`, `round`, `sorted`, `enumerate`)
  - `1.9` Errores comunes (con ejemplos ejecutables de cada error)
  - `1.10` Librerías e importaciones
- **Sección Practicar** por módulo:
  - **Flashcards** (53 tarjetas con filtro por tema, barajado, atajos de teclado y seguimiento de dominio).
  - **Examen** (banco de 68 preguntas de opción múltiple: teoría, salida de código y detección de errores).
  - **Pruebas de código** (24 retos con 106 casos de prueba automatizados visibles y ocultos, guía paso a paso de ejemplo y detección de errores).
- **Editor emergente** desde el encabezado o desde los botones **Cargar en el editor** de cada lección, con `input()` interactivo en tiempo real y descarga `.py`.
- **Práctica libre** en pantalla completa con barra lateral persistente:
  - Explorador multi-archivo (crear, renombrar, eliminar y subir `.py`, `.csv`, `.txt`, imágenes y binarios).
  - Límite amplio local en RAM (100 MB en total / 50 MB por archivo), se borra al cerrar el navegador.
  - Sincronización de archivos generados por Python y guardado automático de gráficas de `matplotlib`.
  - Vista previa de imágenes, carga automática de paquetes científicos de Pyodide y descarga individual o en `.zip`.

## Stack tecnológico

- **React 19 + TypeScript + Vite 6** (con *code-splitting* para cargar bajo demanda CodeMirror, JSZip y vistas pesadas)
- **Tailwind CSS v4 + Lucide React**
- **Pyodide v0.27.7 (CPython 3.12 en WebAssembly)** en Web Worker
- **CodeMirror 6** (ligaduras tipográficas desactivadas para mostrar operadores literales `!=`, `>=`, `<=`, `==`)
- **JSZip** para exportar proyectos completos en `.zip` desde el cliente

## Desarrollo local

```bash
npm install
npm run dev
```

En Windows con PowerShell, si `npm.ps1` está restringido por política de ejecución, usa `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

Para generar la versión de producción:

```bash
npm run build
```

## Despliegue

### GitHub Pages
1. El proyecto incluye el workflow `.github/workflows/deploy-pages.yml`.
2. En tu repositorio ve a **Settings → Pages → Source** y selecciona **GitHub Actions**.
3. Al hacer push a `main`, el sitio se compilará y publicará automáticamente.

### Vercel
1. Sube el repositorio a GitHub.
2. Importa el proyecto en Vercel (detectará **Vite** automáticamente con `npm run build` y directorio `dist`).
3. Despliega.
