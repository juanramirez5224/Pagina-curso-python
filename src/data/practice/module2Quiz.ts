import type { QuizQuestion } from '../../types/practice';

export const module2QuizBank: QuizQuestion[] = [
  // ===== 2.1 Manejo de texto (str) (5) =====
  {
    id: 'm2-q-1',
    topic: '2.1',
    kind: 'codigo',
    question: '¿Qué imprime `print("Python"[1:4])`?',
    options: ['Pyt', 'yth', 'ytho', 'tho'],
    correctIndex: 1,
    explanation:
      'El rebanado incluye el índice inicial `1` (`y`) y excluye el final `4`, por lo que devuelve `yth`.',
  },
  {
    id: 'm2-q-2',
    topic: '2.1',
    kind: 'codigo',
    question: '¿Qué devuelve `"a,b,c".split(",")`?',
    options: ['"abc"', '["a", "b", "c"]', '("a", "b", "c")', '["a,b,c"]'],
    correctIndex: 1,
    explanation:
      '`split(",")` separa la cadena usando la coma y devuelve una lista de cadenas.',
  },
  {
    id: 'm2-q-3',
    topic: '2.1',
    kind: 'codigo',
    question: '¿Qué imprime `print("-".join(["H", "2", "O"]))`?',
    options: ['H2O', 'H-2-O', '-H-2-O-', '["H", "2", "O"]'],
    correctIndex: 1,
    explanation:
      '`separador.join(lista)` intercala `"-"` entre los elementos de la lista: `H-2-O`.',
  },
  {
    id: 'm2-q-4',
    topic: '2.1',
    kind: 'error',
    question: '¿Qué ocurre al ejecutar este código?',
    code: 'texto = "Hola"\ntexto[0] = "J"',
    options: [
      'Cambia `texto` a `"Jola"`',
      'Lanza `TypeError` porque `str` es inmutable',
      'Lanza `IndexError`',
      'Imprime `"J"`',
    ],
    correctIndex: 1,
    explanation:
      'Las cadenas son inmutables en Python; intentar asignar un carácter por índice produce `TypeError`.',
  },
  {
    id: 'm2-q-5',
    topic: '2.1',
    kind: 'teoria',
    question: '¿Qué devuelve `"cucei".find("x")`?',
    options: ['None', 'False', '-1', 'Lanza ValueError'],
    correctIndex: 2,
    explanation:
      'El método `find()` devuelve `-1` cuando la subcadena no aparece dentro del texto.',
  },

  // ===== 2.2 Tuplas, conjuntos y desempaquetado (5) =====
  {
    id: 'm2-q-6',
    topic: '2.2',
    kind: 'codigo',
    question: '¿Qué imprime `print(type((5)), type((5,)))`?',
    options: [
      "<class 'tuple'> <class 'tuple'>",
      "<class 'int'> <class 'tuple'>",
      "<class 'tuple'> <class 'int'>",
      "<class 'int'> <class 'int'>",
    ],
    correctIndex: 1,
    explanation:
      'Para crear una tupla de un solo elemento se requiere una coma final: `(5,)` es `tuple`, mientras `(5)` es `int`.',
  },
  {
    id: 'm2-q-7',
    topic: '2.2',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'primero, *centro, ultimo = [1, 2, 3, 4, 5]\nprint(centro)',
    options: ['[2, 3, 4]', '(2, 3, 4)', '3', '[1, 2, 3, 4]'],
    correctIndex: 0,
    explanation:
      'El operador `*` en desempaquetado captura los elementos restantes en una lista: `[2, 3, 4]`.',
  },
  {
    id: 'm2-q-8',
    topic: '2.2',
    kind: 'teoria',
    question: '¿Qué expresión crea correctamente un conjunto (`set`) vacío?',
    options: ['{}', 'set()', '[]', '()'],
    correctIndex: 1,
    explanation:
      '`{}` crea un diccionario vacío (`dict`). Para un conjunto vacío se debe escribir `set()`.',
  },
  {
    id: 'm2-q-9',
    topic: '2.2',
    kind: 'codigo',
    question: '¿Qué resultado da `{1, 2, 3} & {2, 3, 4}`?',
    options: ['{1, 2, 3, 4}', '{2, 3}', '{1}', '{1, 4}'],
    correctIndex: 1,
    explanation:
      'El operador `&` calcula la intersección: los elementos presentes en ambos conjuntos (`{2, 3}`).',
  },
  {
    id: 'm2-q-10',
    topic: '2.2',
    kind: 'error',
    question: '¿Qué método de `set` NO lanza error si el elemento a eliminar no existe?',
    options: ['remove()', 'discard()', 'pop()', 'delete()'],
    correctIndex: 1,
    explanation:
      '`discard(x)` elimina `x` si está y no hace nada si falta; `remove(x)` lanza `KeyError` si no existe.',
  },

  // ===== 2.3 Bucles anidados y matrices (5) =====
  {
    id: 'm2-q-11',
    topic: '2.3',
    kind: 'codigo',
    question: '¿Cuántas líneas imprime este código?',
    code: 'for i in range(3):\n    for j in range(2):\n        print(i, j)',
    options: ['2', '3', '5', '6'],
    correctIndex: 3,
    explanation:
      'El bucle externo corre 3 veces y el interno 2 veces por cada iteración: `3 * 2 = 6` líneas.',
  },
  {
    id: 'm2-q-12',
    topic: '2.3',
    kind: 'codigo',
    question: 'Dada `m = [[1, 2, 3], [4, 5, 6]]`, ¿qué devuelve `m[1][0]`?',
    options: ['1', '2', '4', '5'],
    correctIndex: 2,
    explanation:
      '`m[1]` es la segunda fila `[4, 5, 6]` y `[0]` toma su primer elemento: `4`.',
  },
  {
    id: 'm2-q-13',
    topic: '2.3',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'm = [[0] * 2] * 3\nm[0][0] = 7\nprint(m[2][0])',
    options: ['0', '7', 'IndexError', 'None'],
    correctIndex: 1,
    explanation:
      'Multiplicar una lista de listas replica la misma referencia; al cambiar `m[0][0]` cambian todas las filas, por eso `m[2][0]` vale `7`.',
  },
  {
    id: 'm2-q-14',
    topic: '2.3',
    kind: 'teoria',
    question: '¿Cuál es la forma segura de crear una matriz de 3x3 llena de ceros con filas independientes?',
    options: [
      '[[0] * 3] * 3',
      '[[0 for _ in range(3)] for _ in range(3)]',
      '[[0, 0, 0]] * 3',
      '[0] * 9',
    ],
    correctIndex: 1,
    explanation:
      'La comprensión anidada crea una nueva lista independiente para cada fila.',
  },
  {
    id: 'm2-q-15',
    topic: '2.3',
    kind: 'teoria',
    question: 'En una matriz cuadrada `m`, ¿cómo se obtiene el elemento `i` de la diagonal principal?',
    options: ['m[i][i]', 'm[i][0]', 'm[0][i]', 'm[i][-1]'],
    correctIndex: 0,
    explanation:
      'La diagonal principal reúne los elementos cuya fila y columna tienen el mismo índice (`i == j`).',
  },

  // ===== 2.4 Recursividad (5) =====
  {
    id: 'm2-q-16',
    topic: '2.4',
    kind: 'teoria',
    question: '¿Qué elemento es imprescindible para evitar que una función recursiva sea infinita?',
    options: ['Un bucle `while`', 'Un caso base', 'Un diccionario global', 'Un `try / except`'],
    correctIndex: 1,
    explanation:
      'El caso base detiene las llamadas recursivas y devuelve una respuesta directa.',
  },
  {
    id: 'm2-q-17',
    topic: '2.4',
    kind: 'error',
    question: '¿Qué error lanza Python si una recursión nunca termina?',
    options: ['ValueError', 'SyntaxError', 'RecursionError', 'IndexError'],
    correctIndex: 2,
    explanation:
      'Cuando se excede el límite máximo de llamadas en pila, Python lanza `RecursionError`.',
  },
  {
    id: 'm2-q-18',
    topic: '2.4',
    kind: 'codigo',
    question: '¿Qué devuelve `f(4)`?',
    code: 'def f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 1)',
    options: ['10', '16', '24', '120'],
    correctIndex: 2,
    explanation:
      'Es la función factorial: `4 * 3 * 2 * 1 = 24`.',
  },
  {
    id: 'm2-q-19',
    topic: '2.4',
    kind: 'teoria',
    question: '¿Para qué sirve usar un diccionario `memo` en `fibonacci(n)`?',
    options: [
      'Para imprimir los resultados en orden',
      'Para evitar recalcular valores que ya fueron obtenidos antes',
      'Para convertir enteros a flotantes',
      'Para reemplazar el caso base',
    ],
    correctIndex: 1,
    explanation:
      'La memoización guarda resultados previos en caché, pasando de tiempo exponencial a lineal.',
  },
  {
    id: 'm2-q-20',
    topic: '2.4',
    kind: 'teoria',
    question: '¿En qué escenario suele resultar especialmente natural usar recursividad?',
    options: [
      'Sumar dos números',
      'Aplanar listas anidadas de profundidad desconocida',
      'Imprimir "hola" 5 veces',
      'Convertir `str` a `float`',
    ],
    correctIndex: 1,
    explanation:
      'Las estructuras anidadas o jerárquicas se expresan de forma muy clara y directa mediante recursividad.',
  },

  // ===== 2.5 Manejo de excepciones (5) =====
  {
    id: 'm2-q-21',
    topic: '2.5',
    kind: 'teoria',
    question: 'En `try / except / else / finally`, ¿cuándo se ejecuta `else`?',
    options: [
      'Solo cuando ocurre una excepción',
      'Solo si `try` terminó sin errores',
      'Siempre, pase lo que pase',
      'Antes de ejecutar `try`',
    ],
    correctIndex: 1,
    explanation:
      'El bloque `else` únicamente corre cuando no se produjo ninguna excepción en `try`.',
  },
  {
    id: 'm2-q-22',
    topic: '2.5',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'try:\n    x = 10 / 0\nexcept ZeroDivisionError:\n    print("A")\nfinally:\n    print("B")',
    options: ['Solo A', 'Solo B', 'A y luego B', 'B y luego A'],
    correctIndex: 2,
    explanation:
      'Primero se captura el error en `except` (`A`) y después `finally` se ejecuta siempre (`B`).',
  },
  {
    id: 'm2-q-23',
    topic: '2.5',
    kind: 'teoria',
    question: '¿Qué palabra clave permite lanzar una excepción intencionalmente?',
    options: ['throw', 'raise', 'error', 'catch'],
    correctIndex: 1,
    explanation:
      'En Python se usa `raise` (por ejemplo, `raise ValueError("Dato inválido")`).',
  },
  {
    id: 'm2-q-24',
    topic: '2.5',
    kind: 'teoria',
    question: '¿Cuál es la forma correcta de capturar dos tipos de excepción en un mismo `except`?',
    options: [
      'except ValueError or TypeError:',
      'except (ValueError, TypeError):',
      'except [ValueError, TypeError]:',
      'except ValueError && TypeError:',
    ],
    correctIndex: 1,
    explanation:
      'Para capturar múltiples tipos en una cláusula se agrupan en una tupla entre paréntesis.',
  },
  {
    id: 'm2-q-25',
    topic: '2.5',
    kind: 'codigo',
    question: '¿Qué ocurre si un usuario escribe `"hola"` en `float(input())` dentro de `while True` + `try / except ValueError`?',
    options: [
      'El programa se cierra de inmediato',
      'Se ejecuta el `except ValueError` y el bucle vuelve a pedir el dato',
      'Guarda `0.0` automáticamente',
      'Lanza `SyntaxError`',
    ],
    correctIndex: 1,
    explanation:
      'El error es capturado por `except ValueError` y el `while True` repite la solicitud hasta recibir un número válido.',
  },

  // ===== 2.6 Comprensión de listas, diccionarios y conjuntos (5) =====
  {
    id: 'm2-q-26',
    topic: '2.6',
    kind: 'codigo',
    question: '¿Qué produce `[x * 2 for x in [1, 2, 3]]`?',
    options: ['[1, 2, 3]', '[2, 4, 6]', '[1, 4, 9]', '{2, 4, 6}'],
    correctIndex: 1,
    explanation:
      'La comprensión multiplica cada elemento por `2` y devuelve la nueva lista `[2, 4, 6]`.',
  },
  {
    id: 'm2-q-27',
    topic: '2.6',
    kind: 'codigo',
    question: '¿Qué devuelve `[x for x in [1, -2, 3, -4] if x > 0]`?',
    options: ['[1, 3]', '[-2, -4]', '[True, False, True, False]', 'Error'],
    correctIndex: 0,
    explanation:
      'El `if` al final filtra los elementos y conserva solo los mayores que `0`.',
  },
  {
    id: 'm2-q-28',
    topic: '2.6',
    kind: 'codigo',
    question: '¿Qué resultado produce `{x: x + 1 for x in [1, 2]}`?',
    options: ['{2, 3}', '{1: 2, 2: 3}', '[(1, 2), (2, 3)]', 'Error'],
    correctIndex: 1,
    explanation:
      'Al usar `clave: valor` entre llaves se construye un diccionario.',
  },
  {
    id: 'm2-q-29',
    topic: '2.6',
    kind: 'codigo',
    question: '¿Cuántos elementos tiene `{x % 2 for x in [1, 2, 3, 4, 5]}`?',
    options: ['5', '3', '2', '1'],
    correctIndex: 2,
    explanation:
      'Es una comprensión de conjunto (`set`), por lo que solo guarda valores únicos: `{0, 1}` (2 elementos).',
  },
  {
    id: 'm2-q-30',
    topic: '2.6',
    kind: 'error',
    question: '¿Cuál de estas comprensiones con `if / else` tiene sintaxis válida en Python?',
    options: [
      '[x for x in nums if x > 0 else 0]',
      '[x if x > 0 else 0 for x in nums]',
      '[for x in nums: x if x > 0 else 0]',
      '[x else 0 for x in nums if x > 0]',
    ],
    correctIndex: 1,
    explanation:
      'Cuando se incluye `else`, la expresión condicional `valor_si if cond else valor_no` va antes del `for`.',
  },

  // ===== 2.7 Lectura y escritura de archivos (5) =====
  {
    id: 'm2-q-31',
    topic: '2.7',
    kind: 'teoria',
    question: '¿Qué modo de `open()` añade texto al final sin borrar el contenido anterior?',
    options: ['"r"', '"w"', '"a"', '"x"'],
    correctIndex: 2,
    explanation:
      'El modo `"a"` (append) agrega contenido al final del archivo conservando lo que ya tenía.',
  },
  {
    id: 'm2-q-32',
    topic: '2.7',
    kind: 'teoria',
    question: '¿Qué ocurre al abrir un archivo existente en modo `"w"`?',
    options: [
      'Agrega texto al final',
      'Sobrescribe (borra) el contenido anterior',
      'Solo permite leerlo',
      'Lanza siempre un error',
    ],
    correctIndex: 1,
    explanation:
      'El modo `"w"` trunca/sobrescribe el archivo si ya existe, o lo crea si no existe.',
  },
  {
    id: 'm2-q-33',
    topic: '2.7',
    kind: 'teoria',
    question: '¿Por qué se recomienda usar `with open(...) as f:`?',
    options: [
      'Porque convierte el archivo a CSV automáticamente',
      'Porque cierra el archivo automáticamente al terminar el bloque',
      'Porque hace que la lectura sea en paralelo',
      'Porque evita tener que indicar el nombre del archivo',
    ],
    correctIndex: 1,
    explanation:
      '`with` administra el contexto y asegura que el archivo se cierre incluso si ocurre una excepción.',
  },
  {
    id: 'm2-q-34',
    topic: '2.7',
    kind: 'teoria',
    question: '¿Qué función lee un archivo JSON abierto y lo convierte en diccionario o lista de Python?',
    options: ['json.read(f)', 'json.load(f)', 'json.dump(f)', 'json.parse(f)'],
    correctIndex: 1,
    explanation:
      '`json.load(archivo)` lee y decodifica JSON desde un archivo; `json.loads(texto)` lo hace desde un `str`.',
  },
  {
    id: 'm2-q-35',
    topic: '2.7',
    kind: 'teoria',
    question: '¿Qué clase del módulo `csv` entrega cada fila como un diccionario usando los encabezados?',
    options: ['csv.writer', 'csv.DictReader', 'csv.reader', 'csv.JSONReader'],
    correctIndex: 1,
    explanation:
      '`csv.DictReader` usa la primera fila como nombres de columna (claves de cada diccionario).',
  },

  // ===== 2.8 Funciones intermedias (5) =====
  {
    id: 'm2-q-36',
    topic: '2.8',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'x = 10\ndef f():\n    x = 5\nf()\nprint(x)',
    options: ['5', '10', '15', 'Error'],
    correctIndex: 1,
    explanation:
      'La `x` dentro de `f()` es local y no modifica la variable global `x = 10`.',
  },
  {
    id: 'm2-q-37',
    topic: '2.8',
    kind: 'teoria',
    question: '¿De qué tipo es `args` dentro de `def f(*args):`?',
    options: ['list', 'tuple', 'dict', 'set'],
    correctIndex: 1,
    explanation:
      '`*args` empaqueta los argumentos posicionales adicionales en una tupla (`tuple`).',
  },
  {
    id: 'm2-q-38',
    topic: '2.8',
    kind: 'teoria',
    question: '¿De qué tipo es `kwargs` dentro de `def f(**kwargs):`?',
    options: ['list', 'tuple', 'dict', 'str'],
    correctIndex: 2,
    explanation:
      '`**kwargs` agrupa los argumentos con nombre en un diccionario (`dict`).',
  },
  {
    id: 'm2-q-39',
    topic: '2.8',
    kind: 'codigo',
    question: '¿Qué devuelve `list(filter(lambda x: x > 2, [1, 2, 3, 4]))`?',
    options: ['[1, 2]', '[3, 4]', '[False, False, True, True]', '[2, 3, 4]'],
    correctIndex: 1,
    explanation:
      '`filter()` conserva solo los elementos donde la función `lambda` devuelve `True`: `[3, 4]`.',
  },
  {
    id: 'm2-q-40',
    topic: '2.8',
    kind: 'codigo',
    question: '¿Qué imprime `print(sorted([("b", 3), ("a", 1), ("c", 2)], key=lambda p: p[1]))`?',
    options: [
      "[('a', 1), ('c', 2), ('b', 3)]",
      "[('a', 1), ('b', 3), ('c', 2)]",
      "[('b', 3), ('c', 2), ('a', 1)]",
      'Error',
    ],
    correctIndex: 0,
    explanation:
      'Al ordenar por `p[1]`, se ordena de menor a mayor según el número: `1, 2, 3`.',
  },
];
