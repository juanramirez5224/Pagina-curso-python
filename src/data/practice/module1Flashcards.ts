import type { Flashcard } from '../../types/practice';

export const module1Flashcards: Flashcard[] = [
  // 1.1 ¿Qué es la programación?
  {
    id: 'fc-1',
    topic: '1.1',
    front: '¿Qué es programar?',
    back: 'Escribir una secuencia de instrucciones exactas y ordenadas para que una computadora resuelva un problema o automatice una tarea.',
  },
  {
    id: 'fc-2',
    topic: '1.1',
    front: '¿Qué es un algoritmo?',
    back: 'Un conjunto finito de pasos ordenados y sin ambigüedad para resolver un problema.',
  },
  {
    id: 'fc-3',
    topic: '1.1',
    front: '¿Cuál es el esquema lógico básico de casi cualquier programa?',
    back: 'Entrada (datos iniciales) → Proceso (operaciones o reglas) → Salida (resultado mostrado al usuario).',
  },
  {
    id: 'fc-4',
    topic: '1.1',
    front: '¿Qué es un lenguaje de programación?',
    back: 'Un idioma formal que sirve de puente entre el pensamiento humano y las instrucciones binarias (ceros y unos) que ejecuta la computadora.',
  },
  {
    id: 'fc-5',
    topic: '1.1',
    front: '¿Por qué Python es popular para aprender a programar?',
    back: 'Por su sintaxis limpia, legible y versátil: sirve para automatización, análisis de datos, desarrollo web, ciencia e inteligencia artificial.',
  },

  // 1.2 Datos, variables y primeros comandos
  {
    id: 'fc-6',
    topic: '1.2',
    front: '¿Qué representa el tipo de dato `int`?',
    back: 'Números enteros (sin punto decimal), positivos, negativos o cero. Ejemplo: `-12`, `0`, `42`.',
  },
  {
    id: 'fc-7',
    topic: '1.2',
    front: '¿Qué representa el tipo de dato `float`?',
    back: 'Números reales con punto decimal. Ejemplo: `3.14`, `25.5`, `-0.5`.',
  },
  {
    id: 'fc-8',
    topic: '1.2',
    front: '¿Qué representa el tipo de dato `str`?',
    back: 'Cadenas de texto (caracteres encerrados entre comillas simples o dobles). Ejemplo: `"hola"`, `\'Python\'`.',
  },
  {
    id: 'fc-9',
    topic: '1.2',
    front: '¿Qué valores posibles tiene el tipo `bool`?',
    back: 'Solo dos valores lógicos: `True` (verdadero) y `False` (falso), siempre con mayúscula inicial.',
  },
  {
    id: 'fc-10',
    topic: '1.2',
    front: '¿Para qué sirve `print()`?',
    back: 'Para mostrar texto, variables o resultados en la consola.',
    code: 'print("hola mundo")',
  },
  {
    id: 'fc-11',
    topic: '1.2',
    front: '¿Qué es una variable y cómo se asigna en Python?',
    back: 'Es un nombre que guarda un valor en memoria. Se crea con `=`, poniendo el nombre a la izquierda y el valor a la derecha.',
    code: 'nombre = "Ana"',
  },
  {
    id: 'fc-12',
    topic: '1.2',
    front: '¿Qué tipo de dato devuelve SIEMPRE `input()`?',
    back: 'Siempre devuelve texto (`str`), incluso si el usuario escribe números. Para operar matemáticamente hay que convertir con `int()` o `float()`.',
  },
  {
    id: 'fc-13',
    topic: '1.2',
    front: '¿Cómo funciona una sentencia `f` (`f-string`)?',
    back: 'Se coloca una `f` antes de la comilla inicial y las variables o expresiones se incrustan entre llaves `{}`.',
    code: 'nombre = "Luis"\nprint(f"Hola {nombre}")',
  },
  {
    id: 'fc-14',
    topic: '1.3',
    front: '¿Qué diferencia hay entre `/` y `//` en Python?',
    back: '`/` hace una división normal y siempre devuelve `float` (`10 / 3` → `3.333...`). `//` hace división entera y descarta decimales (`10 // 3` → `3`).',
  },
  {
    id: 'fc-15',
    topic: '1.3',
    front: '¿Qué hace el operador `%` (módulo)?',
    back: 'Devuelve el residuo (lo que sobra) de una división entera.',
    code: '10 % 3  # Resultado: 1',
  },
  {
    id: 'fc-16',
    topic: '1.3',
    front: '¿Cómo se calcula una potencia en Python?',
    back: 'Con el operador `**` (doble asterisco). Ejemplo: `2 ** 3` es `8`.',
  },
  {
    id: 'fc-17',
    topic: '1.3',
    front: '¿Cuál es la jerarquía de operadores aritméticos en Python?',
    back: '1) Paréntesis `()`, 2) Potencias `**`, 3) `*`, `/`, `//`, `%`, 4) `+` y `-`.',
  },

  // 1.3 Condicionales y bucles
  {
    id: 'fc-18',
    topic: '1.4',
    front: '¿Qué diferencia hay entre `=` y `==`?',
    back: '`=` asigna un valor a una variable. `==` compara si dos valores son iguales y devuelve `True` o `False`.',
  },
  {
    id: 'fc-19',
    topic: '1.4',
    front: '¿Qué significa el operador `!=`?',
    back: 'Diferente de. Devuelve `True` cuando los dos valores NO son iguales (`5 != 3` → `True`).',
  },
  {
    id: 'fc-20',
    topic: '1.4',
    front: '¿Cuándo devuelve `True` el operador lógico `and`?',
    back: 'Únicamente cuando ambas condiciones son `True`.',
  },
  {
    id: 'fc-21',
    topic: '1.4',
    front: '¿Cuándo devuelve `True` el operador lógico `or`?',
    back: 'Cuando al menos una de las condiciones es `True`.',
  },
  {
    id: 'fc-22',
    topic: '1.4',
    front: '¿Qué hace el operador lógico `not`?',
    back: 'Invierte un valor booleano: `not True` es `False` y `not False` es `True`.',
  },
  {
    id: 'fc-23',
    topic: '1.4',
    front: '¿Qué papel cumplen `if`, `elif` y `else`?',
    back: '`if` evalúa la primera condición; `elif` evalúa condiciones alternativas si las anteriores fueron falsas; `else` se ejecuta si ninguna se cumplió.',
  },
  {
    id: 'fc-24',
    topic: '1.4',
    front: '¿Qué dos reglas de sintaxis son obligatorias en un bloque `if`, `for`, `while` o `def`?',
    back: 'Terminar la cabecera con dos puntos (`:`) y aplicar sangría (indentación de 4 espacios) a las líneas del bloque.',
  },
  {
    id: 'fc-25',
    topic: '1.5',
    front: '¿Qué números genera `range(inicio, fin, paso)`?',
    back: 'Empieza en `inicio`, avanza de `paso` en `paso` y se detiene antes de llegar a `fin` (el límite final nunca se incluye).',
    code: 'list(range(0, 10, 2))  # [0, 2, 4, 6, 8]',
  },
  {
    id: 'fc-26',
    topic: '1.5',
    front: '¿Cuándo conviene usar `while` en lugar de `for`?',
    back: 'Cuando no sabes de antemano cuántas repeticiones se necesitarán y quieres repetir mientras una condición siga siendo `True`.',
  },
  {
    id: 'fc-27',
    topic: '1.5',
    front: '¿Qué hace la instrucción `break` dentro de un bucle?',
    back: 'Termina inmediatamente el bucle `for` o `while` actual y continúa con el código que sigue después del bucle.',
  },

  // 1.4 Listas y diccionarios
  {
    id: 'fc-28',
    topic: '1.6',
    front: '¿En qué número comienzan los índices de una lista y qué significa `-1`?',
    back: 'Comienzan en `0`. El índice `-1` apunta al último elemento de la lista.',
  },
  {
    id: 'fc-29',
    topic: '1.6',
    front: '¿Para qué sirve `len()` en una lista?',
    back: 'Devuelve la cantidad total de elementos que contiene la lista.',
  },
  {
    id: 'fc-30',
    topic: '1.6',
    front: '¿Qué diferencia hay entre `append(x)` e `insert(i, x)`?',
    back: '`append(x)` agrega `x` al final de la lista. `insert(i, x)` lo coloca en la posición exacta `i`.',
  },
  {
    id: 'fc-31',
    topic: '1.6',
    front: '¿Qué diferencia hay entre `remove(valor)` y `pop(indice)`?',
    back: '`remove(valor)` elimina la primera aparición de ese valor. `pop(indice)` elimina y devuelve el elemento en esa posición (o el último si se omite el índice).',
  },
  {
    id: 'fc-32',
    topic: '1.6',
    front: '¿Cómo se estructura un diccionario en Python?',
    back: 'Como pares `clave: valor` encerrados entre llaves `{}` y separados por comas.',
    code: 'persona = {"nombre": "Ana", "edad": 20}',
  },
  {
    id: 'fc-33',
    topic: '1.6',
    front: '¿Qué ventaja tiene `dic.get(clave, defecto)` frente a `dic[clave]`?',
    back: '`get()` no lanza `KeyError` si la clave no existe: devuelve `defecto` (o `None` si no se indica).',
  },
  {
    id: 'fc-34',
    topic: '1.6',
    front: '¿Qué devuelven `keys()`, `values()` e `items()` en un diccionario?',
    back: '`keys()` las claves, `values()` los valores e `items()` pares `(clave, valor)` ideales para recorrer con `for k, v in dic.items():`.',
  },

  // 1.5 Funciones
  {
    id: 'fc-35',
    topic: '1.7',
    front: '¿Para qué sirve definir una función con `def`?',
    back: 'Para agrupar un bloque de código reutilizable con un nombre propio, evitar repeticiones y organizar el programa.',
  },
  {
    id: 'fc-36',
    topic: '1.7',
    front: '¿Qué es un parámetro con valor por defecto?',
    back: 'Un parámetro que ya incluye un valor asignado en `def`, volviéndolo opcional al llamar la función.',
    code: 'def saludar(nombre="mundo"):\n    return f"Hola {nombre}"',
  },
  {
    id: 'fc-37',
    topic: '1.7',
    front: '¿Cuál es la diferencia entre `print()` y `return` en una función?',
    back: '`print()` solo muestra texto en la consola. `return` entrega el valor de vuelta para guardarlo o reutilizarlo, y termina la función de inmediato.',
  },
  {
    id: 'fc-38',
    topic: '1.7',
    front: '¿Qué devuelve una función en Python si no tiene `return`?',
    back: 'Devuelve automáticamente el valor especial `None`.',
  },

  // 1.6 Errores comunes
  {
    id: 'fc-39',
    topic: '1.9',
    front: '¿Qué diferencia hay entre `SyntaxError` e `IndentationError`?',
    back: '`SyntaxError` indica una regla de escritura rota (falta `:`, `)` o comillas). `IndentationError` indica sangría incorrecta o desalineada.',
  },
  {
    id: 'fc-40',
    topic: '1.9',
    front: '¿Cuándo ocurre un `NameError`?',
    back: 'Al usar una variable o función que no ha sido definida o cuyo nombre está mal escrito (mayúsculas/minúsculas).',
  },
  {
    id: 'fc-41',
    topic: '1.9',
    front: '¿Qué diferencia hay entre `TypeError` y `ValueError`?',
    back: '`TypeError`: operación entre tipos incompatibles (ej. `"20" + 5`). `ValueError`: tipo correcto pero contenido inválido (ej. `int("hola")`).',
  },
  {
    id: 'fc-42',
    topic: '1.9',
    front: '¿Cuándo aparecen `IndexError`, `KeyError` y `ZeroDivisionError`?',
    back: '`IndexError`: índice inexistente en una lista. `KeyError`: clave inexistente en un diccionario. `ZeroDivisionError`: división entre `0`.',
  },

  // 1.7 Librerías e importaciones
  {
    id: 'fc-43',
    topic: '1.10',
    front: '¿Cuál es la diferencia entre `import math` y `from math import sqrt`?',
    back: 'Con `import math` se llama `math.sqrt(16)`. Con `from math import sqrt` se importa solo esa función y se llama directo: `sqrt(16)`.',
  },
  {
    id: 'fc-44',
    topic: '1.10',
    front: '¿Para qué sirve `as` en una importación y por qué evitar `from modulo import *`?',
    back: '`as` asigna un alias corto (ej. `import random as rd`). Se evita `import *` porque puede sobrescribir nombres existentes y ocultar de dónde viene cada función.',
  },

  // Refuerzos 1.2, 1.3 y 1.4
  {
    id: 'fc-45',
    topic: '1.3',
    front: '¿Cómo conviertes un dato entre entero, decimal y texto?',
    back: 'Con `int(valor)` (entero), `float(valor)` (decimal) y `str(valor)` (texto). Indispensable para operar con lo que devuelve `input()`.',
  },
  {
    id: 'fc-46',
    topic: '1.3',
    front: '¿Qué diferencia hay entre `round(x, 2)` y `f"{x:.2f}"`?',
    back: '`round(x, 2)` devuelve un número redondeado útil para seguir calculando. `f"{x:.2f}"` devuelve texto formateado con exactamente 2 decimales (ej. `3.5` → `"3.50"`).',
    code: 'x = 3.5\nprint(round(x, 2), f"{x:.2f}")  # 3.5 3.50',
  },
  {
    id: 'fc-47',
    topic: '1.4',
    front: '¿Para qué sirve el símbolo `#` en Python?',
    back: 'Inicia un comentario: todo lo que siga en esa misma línea es ignorado por Python y sirve como nota para las personas.',
  },
  {
    id: 'fc-48',
    topic: '1.6',
    front: '¿Cómo funcionan `in` y `not in`?',
    back: '`in` devuelve `True` si un elemento está en una lista o cadena; `not in` devuelve `True` si NO está.',
    code: '"a" in "hola"      # True\n99 not in [1, 2]   # True',
  },

  // 1.8 Funciones integradas útiles
  {
    id: 'fc-49',
    topic: '1.8',
    front: '¿Para qué sirve la función `type()`?',
    back: 'Devuelve el tipo de dato de cualquier valor o variable (`int`, `float`, `str`, `bool`, `list`, `dict`, etc.).',
  },
  {
    id: 'fc-50',
    topic: '1.8',
    front: '¿Qué hacen `sum()`, `min()` y `max()` en una lista de números?',
    back: '`sum()` suma todos los elementos; `min()` devuelve el menor; `max()` devuelve el mayor.',
  },
  {
    id: 'fc-51',
    topic: '1.8',
    front: '¿Qué devuelve la función `abs(numero)`?',
    back: 'El valor absoluto del número (elimina el signo negativo). Ejemplo: `abs(-15)` → `15`.',
  },
  {
    id: 'fc-52',
    topic: '1.8',
    front: '¿Qué diferencia hay entre `sorted(lista)` y `lista.sort()`?',
    back: '`sorted(lista)` devuelve una nueva lista ordenada sin cambiar la original. `lista.sort()` ordena la lista original directamente.',
  },
  {
    id: 'fc-53',
    topic: '1.8',
    front: '¿Para qué sirve `enumerate()` en un bucle `for`?',
    back: 'Para obtener al mismo tiempo el índice y el valor de cada elemento sin llevar un contador manual.',
    code: 'for i, fruta in enumerate(["a", "b"]):\n    print(i, fruta)',
  },
  // 1.2 Reglas para nombrar variables (actualización)
  {
    id: 'fc-54',
    topic: '1.2',
    front: '¿Cuáles son las reglas obligatorias para nombrar variables en Python?',
    back: 'Solo letras, números y guion bajo `_` (sin espacios ni símbolos). Deben iniciar con letra o `_` (nunca con número) y no pueden ser palabras reservadas como `if`, `for` o `def`.',
  },
  {
    id: 'fc-55',
    topic: '1.2',
    front: '¿Qué es `snake_case` y cómo trata Python las mayúsculas en variables?',
    back: '`snake_case` es escribir en minúsculas separando palabras con `_` (ej. `precio_total`), y las constantes en mayúsculas (`PI = 3.1416`). Python distingue mayúsculas: `edad` y `Edad` son distintas.',
  },
  {
    id: 'fc-56',
    topic: '1.2',
    front: '¿Por qué no conviene nombrar una variable `list`, `str`, `int` o `print`?',
    back: 'Porque son nombres de funciones integradas de Python; usarlos como variable sobrescribe su comportamiento original en ese ámbito.',
  },
];
