import type { Flashcard } from '../../types/practice';

export const module2Flashcards: Flashcard[] = [
  // ===== 2.1 Manejo de texto (str) =====
  {
    id: 'm2-fc-1',
    topic: '2.1',
    front: '¿Cómo se extrae una subcadena e invierte un texto usando slicing?',
    back: 'Con `texto[inicio:fin:paso]` (`inicio` se incluye y `fin` no). Usando paso `-1` (`texto[::-1]`) se invierte la cadena.',
    code: 'palabra = "Python"\nprint(palabra[0:3])   # Pyt\nprint(palabra[::-1])  # nohtyP',
  },
  {
    id: 'm2-fc-2',
    topic: '2.1',
    front: '¿Por qué falla `texto[0] = "J"` en Python?',
    back: 'Porque las cadenas (`str`) son inmutables: no se pueden modificar carácter por carácter. Intentarlo produce un `TypeError`.',
  },
  {
    id: 'm2-fc-3',
    topic: '2.1',
    front: '¿Qué hacen `strip()`, `split()` y `join()`?',
    back: '`strip()` elimina espacios en los extremos; `split(sep)` divide un texto en una lista; `sep.join(lista)` une una lista de cadenas en un solo texto.',
  },
  {
    id: 'm2-fc-4',
    topic: '2.1',
    front: '¿Qué devuelve `texto.find(sub)` si la subcadena NO existe?',
    back: 'Devuelve `-1` (no lanza excepción). Si existe, devuelve el índice donde inicia la primera aparición.',
  },

  // ===== 2.2 Tuplas, conjuntos y desempaquetado =====
  {
    id: 'm2-fc-5',
    topic: '2.2',
    front: '¿Cómo se crea una tupla de un solo elemento en Python?',
    back: 'Incluyendo obligatoriamente una coma final: `(5,)`. Sin la coma, `(5)` se evalúa simplemente como el entero `5`.',
  },
  {
    id: 'm2-fc-6',
    topic: '2.2',
    front: '¿Cómo se intercambian dos variables sin usar una variable auxiliar?',
    back: 'Mediante desempaquetado de tuplas: `a, b = b, a`. Python evalúa primero el lado derecho y luego asigna ambos valores.',
  },
  {
    id: 'm2-fc-7',
    topic: '2.2',
    front: '¿Qué tipo de dato crea `{}` en Python y cómo se crea un conjunto vacío?',
    back: '`{}` crea un diccionario vacío (`dict`), NO un conjunto. Para un conjunto vacío siempre debes usar `set()`.',
  },
  {
    id: 'm2-fc-8',
    topic: '2.2',
    front: '¿Qué representan los operadores `|`, `&`, `-` y `^` en conjuntos (`set`)?',
    back: '`|` unión, `&` intersección, `-` diferencia (`A` sin `B`) y `^` diferencia simétrica (en uno solo de los dos conjuntos).',
  },

  // ===== 2.3 Bucles anidados y matrices =====
  {
    id: 'm2-fc-9',
    topic: '2.3',
    front: '¿Cuántas veces se ejecuta el cuerpo interno en dos bucles `for` anidados de tamaño `n` y `m`?',
    back: 'Se ejecuta `n * m` veces: por cada iteración del bucle externo, el interno se ejecuta completo de principio a fin.',
  },
  {
    id: 'm2-fc-10',
    topic: '2.3',
    front: '¿Cómo se accede a un elemento en una matriz hecha con listas de listas?',
    back: 'Con doble índice `matriz[fila][columna]`, recordando que tanto filas como columnas empiezan en `0`.',
  },
  {
    id: 'm2-fc-11',
    topic: '2.3',
    front: '¿Qué condición identifica a los elementos de la diagonal principal en una matriz cuadrada?',
    back: 'Que el índice de fila sea igual al de columna (`i == j`), es decir `matriz[i][i]`.',
  },
  {
    id: 'm2-fc-12',
    topic: '2.3',
    front: '¿Por qué `[[0] * 3] * 3` es un error común al crear matrices?',
    back: 'Porque las tres filas apuntan a la misma lista en memoria: cambiar una celda altera las tres filas. Usa `[[0 for _ in range(3)] for _ in range(3)]`.',
  },

  // ===== 2.4 Recursividad =====
  {
    id: 'm2-fc-13',
    topic: '2.4',
    front: '¿Cuáles son las dos partes obligatorias de toda función recursiva?',
    back: 'Un caso base (condición que detiene las llamadas) y un caso recursivo (llamada a sí misma acercándose al caso base).',
  },
  {
    id: 'm2-fc-14',
    topic: '2.4',
    front: '¿Qué error ocurre si una función recursiva no tiene caso base o nunca lo alcanza?',
    back: 'Un `RecursionError` al superar la profundidad máxima de llamadas permitida por Python.',
  },
  {
    id: 'm2-fc-15',
    topic: '2.4',
    front: '¿Qué es la memoización en recursividad (como en Fibonacci)?',
    back: 'Guardar resultados ya calculados en un diccionario (`memo`) para no repetir las mismas llamadas recursivas y acelerar drásticamente el algoritmo.',
  },
  {
    id: 'm2-fc-16',
    topic: '2.4',
    front: '¿Cuándo conviene preferir un bucle frente a recursividad?',
    back: 'En tareas lineales simples (contar, sumar una lista plana) un bucle es más rápido y no tiene límite de pila; la recursividad destaca con datos anidados o jerárquicos.',
  },

  // ===== 2.5 Manejo de excepciones =====
  {
    id: 'm2-fc-17',
    topic: '2.5',
    front: '¿Para qué sirve un bloque `try` / `except`?',
    back: 'Para capturar excepciones en tiempo de ejecución y responder de forma controlada sin que el programa se detenga abruptamente.',
  },
  {
    id: 'm2-fc-18',
    topic: '2.5',
    front: '¿Cuándo se ejecutan `else` y `finally` en un `try`?',
    back: '`else` solo se ejecuta si `try` terminó sin errores. `finally` se ejecuta siempre, haya habido excepción o no.',
  },
  {
    id: 'm2-fc-19',
    topic: '2.5',
    front: '¿Por qué debe evitarse un `except:` vacío sin tipo de excepción?',
    back: 'Porque atrapa y oculta errores inesperados, dificultando enormemente detectar fallos reales en el código.',
  },
  {
    id: 'm2-fc-20',
    topic: '2.5',
    front: '¿Para qué se usa la palabra clave `raise`?',
    back: 'Para lanzar una excepción de forma intencional cuando un dato viola una regla del problema (por ejemplo, `raise ValueError("Volumen inválido")`).',
  },

  // ===== 2.6 Comprensión de listas, diccionarios y conjuntos =====
  {
    id: 'm2-fc-21',
    topic: '2.6',
    front: '¿Cuál es la sintaxis básica de una comprensión de listas?',
    back: '`[expresion for elemento in iterable]` o con filtro `[expresion for elemento in iterable if condicion]`.',
    code: 'pares = [x for x in range(10) if x % 2 == 0]',
  },
  {
    id: 'm2-fc-22',
    topic: '2.6',
    front: '¿Dónde va el `if` cuando solo filtras vs. cuando usas `if / else` en una comprensión?',
    back: 'Para filtrar (solo `if`), va al final tras el `for`. Con `if / else` (transformar todos), va al inicio antes del `for`.',
  },
  {
    id: 'm2-fc-23',
    topic: '2.6',
    front: '¿Cómo se diferencia una comprensión de diccionario de una de conjunto?',
    back: 'Ambas usan llaves `{}`, pero la de diccionario lleva `clave: valor` y la de conjunto solo una expresión.',
    code: 'd = {x: x**2 for x in range(3)}\ns = {x % 2 for x in range(5)}',
  },
  {
    id: 'm2-fc-24',
    topic: '2.6',
    front: '¿Cuándo es mejor usar un bucle `for` normal en lugar de una comprensión?',
    back: 'Cuando la lógica tiene varios bucles o condiciones largas que vuelven difícil leer la línea de un solo vistazo.',
  },

  // ===== 2.7 Lectura y escritura de archivos =====
  {
    id: 'm2-fc-25',
    topic: '2.7',
    front: '¿Qué ventaja ofrece abrir archivos con `with open(...) as f:`?',
    back: 'Cierra el archivo automáticamente al salir del bloque, incluso si ocurre una excepción dentro de él.',
  },
  {
    id: 'm2-fc-26',
    topic: '2.7',
    front: '¿Qué diferencia hay entre los modos `"r"`, `"w"` y `"a"` en `open()`?',
    back: '`"r"` lee, `"w"` crea o sobrescribe el contenido desde cero, y `"a"` añade contenido al final sin borrar lo existente.',
  },
  {
    id: 'm2-fc-27',
    topic: '2.7',
    front: '¿Qué ventaja tiene `csv.DictReader` frente a `csv.reader`?',
    back: 'Lee cada fila como un diccionario usando los encabezados de la primera línea como claves (ej. `fila["Temp_C"]`).',
  },
  {
    id: 'm2-fc-28',
    topic: '2.7',
    front: '¿Qué diferencia hay entre `json.dump()` y `json.dumps()`?',
    back: '`json.dump()` escribe directamente en un archivo abierto; `json.dumps()` (string) devuelve el JSON como cadena de texto.',
  },

  // ===== 2.8 Funciones intermedias =====
  {
    id: 'm2-fc-29',
    topic: '2.8',
    front: '¿Qué diferencia hay entre una variable local y una global?',
    back: 'La local se crea dentro de una función y solo existe ahí; la global se crea fuera. Modificar la local no cambia la global.',
  },
  {
    id: 'm2-fc-30',
    topic: '2.8',
    front: '¿Qué tipo de colección reciben `*args` y `**kwargs` dentro de una función?',
    back: '`*args` recibe los argumentos posicionales extra como una tupla (`tuple`); `**kwargs` recibe los argumentos con nombre como un diccionario (`dict`).',
  },
  {
    id: 'm2-fc-31',
    topic: '2.8',
    front: '¿Qué es una función `lambda` en Python?',
    back: 'Una función anónima breve de una sola expresión (`lambda params: expresion`), muy usada con `sorted()`, `map()` o `filter()`.',
    code: 'ordenados = sorted(datos, key=lambda x: x["edad"])',
  },
  {
    id: 'm2-fc-32',
    topic: '2.8',
    front: '¿Qué limitación tiene una función `lambda` frente a `def`?',
    back: 'Solo admite una única expresión (sin múltiples líneas, bucles ni bloques `try`); para lógica compleja debe usarse `def`.',
  },
];
