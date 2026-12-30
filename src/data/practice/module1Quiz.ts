import type { QuizQuestion } from '../../types/practice';

export const module1QuizBank: QuizQuestion[] = [
  // ===== 1.1 ¿Qué es la programación? (5) =====
  {
    id: 'q-1',
    topic: '1.1',
    kind: 'teoria',
    question: '¿Qué es un algoritmo en programación?',
    options: [
      'Un componente físico dentro del procesador',
      'Un conjunto finito de pasos ordenados y sin ambigüedad para resolver un problema',
      'Un tipo de archivo exclusivo de Python',
      'Un error que detiene la ejecución de un programa',
    ],
    correctIndex: 1,
    explanation:
      'Un algoritmo describe paso a paso, de manera clara y finita, cómo resolver un problema antes o al momento de escribir código.',
  },
  {
    id: 'q-2',
    topic: '1.1',
    kind: 'teoria',
    question: '¿Cuál es el esquema lógico básico que sigue casi cualquier programa?',
    options: [
      'Salida → Proceso → Entrada',
      'Entrada → Salida → Proceso',
      'Entrada → Proceso → Salida',
      'Proceso → Entrada → Salida',
    ],
    correctIndex: 2,
    explanation:
      'Un programa recibe datos iniciales (entrada), los transforma mediante operaciones o reglas (proceso) y muestra un resultado (salida).',
  },
  {
    id: 'q-3',
    topic: '1.1',
    kind: 'teoria',
    question: '¿Cuál es la función principal de un lenguaje de programación?',
    options: [
      'Servir de puente entre el pensamiento humano y las instrucciones binarias de la computadora',
      'Aumentar la memoria RAM física de la computadora',
      'Reemplazar la conexión a internet',
      'Evitar que el usuario tenga que diseñar pasos lógicos',
    ],
    correctIndex: 0,
    explanation:
      'Las computadoras trabajan en binario (ceros y unos); los lenguajes de programación permiten escribir instrucciones comprensibles para las personas.',
  },
  {
    id: 'q-4',
    topic: '1.1',
    kind: 'teoria',
    question: 'En el esquema Entrada → Proceso → Salida, ¿qué corresponde al "Proceso"?',
    options: [
      'Los datos iniciales que escribe el usuario',
      'Las operaciones o reglas que transforman los datos',
      'El mensaje final mostrado en pantalla',
      'El nombre del archivo guardado',
    ],
    correctIndex: 1,
    explanation:
      'El proceso abarca los cálculos, comparaciones y transformaciones que convierten la entrada en la salida.',
  },
  {
    id: 'q-5',
    topic: '1.1',
    kind: 'teoria',
    question: '¿Cómo ejecuta una computadora las instrucciones que le escribimos?',
    options: [
      'Adivinando lo que el programador quiso decir',
      'En orden aleatorio para terminar más rápido',
      'Literalmente, siguiendo exactamente lo indicado',
      'Omitiendo los pasos que le parezcan innecesarios',
    ],
    correctIndex: 2,
    explanation:
      'Las computadoras son muy rápidas, pero no adivinan intenciones: siguen literalmente las instrucciones exactas que les damos.',
  },

  // ===== 1.2 Datos, variables y primeros comandos (13) =====
  {
    id: 'q-6',
    topic: '1.2',
    kind: 'teoria',
    question: '¿Qué tipo de dato corresponde al valor `3.14` en Python?',
    options: ['int', 'float', 'str', 'bool'],
    correctIndex: 1,
    explanation: 'Los números con punto decimal pertenecen al tipo `float`.',
  },
  {
    id: 'q-7',
    topic: '1.2',
    kind: 'teoria',
    question: '¿Qué tipo de dato es `"42"` (escrito entre comillas)?',
    options: ['int', 'float', 'str', 'bool'],
    correctIndex: 2,
    explanation:
      'Todo lo que va encerrado entre comillas simples o dobles es una cadena de texto (`str`), aunque contenga dígitos.',
  },
  {
    id: 'q-8',
    topic: '1.2',
    kind: 'teoria',
    question: '¿Qué tipo de dato devuelve SIEMPRE la función `input()`?',
    options: ['int', 'float', 'str', 'Depende de lo que escriba el usuario'],
    correctIndex: 2,
    explanation:
      '`input()` siempre retorna una cadena de texto (`str`). Si necesitas un número debes convertirlo con `int()` o `float()`.',
  },
  {
    id: 'q-9',
    topic: '1.2',
    kind: 'codigo',
    question: '¿Qué imprime el siguiente código?',
    code: 'variable = "hola mundo"\nprint(variable)',
    options: ['variable', 'hola mundo', '"hola mundo"', 'No imprime nada'],
    correctIndex: 1,
    explanation:
      'Al pasar `variable` sin comillas a `print()`, Python muestra su contenido: `hola mundo`.',
  },
  {
    id: 'q-10',
    topic: '1.2',
    kind: 'codigo',
    question: '¿Qué muestra la consola al ejecutar este código?',
    code: 'nombre = "Sofía"\nprint(f"Hola {nombre}")',
    options: ['Hola {nombre}', 'f"Hola Sofía"', 'Hola Sofía', 'nombre Hola'],
    correctIndex: 2,
    explanation:
      'La `f` antes de las comillas activa la `f-string`, reemplazando `{nombre}` por el valor guardado en la variable.',
  },
  {
    id: 'q-11',
    topic: '1.3',
    kind: 'codigo',
    question: '¿Cuál es el resultado de `print(10 // 3)`?',
    options: ['3.3333333333333335', '3', '1', '3.0'],
    correctIndex: 1,
    explanation:
      'El operador `//` realiza división entera y descarta la parte decimal, por lo que `10 // 3` devuelve `3`.',
  },
  {
    id: 'q-12',
    topic: '1.3',
    kind: 'codigo',
    question: '¿Cuál es el resultado de `print(10 % 3)`?',
    options: ['3', '0', '1', '3.33'],
    correctIndex: 2,
    explanation:
      'El operador `%` (módulo) devuelve el residuo de dividir 10 entre 3, que es `1`.',
  },
  {
    id: 'q-13',
    topic: '1.3',
    kind: 'codigo',
    question: '¿Qué imprime `print(2 ** 4)`?',
    options: ['8', '6', '16', '24'],
    correctIndex: 2,
    explanation: 'El operador `**` calcula potencias: 2 elevado a la 4 es `16`.',
  },
  {
    id: 'q-14',
    topic: '1.3',
    kind: 'codigo',
    question: 'Respetando la jerarquía de operaciones, ¿qué imprime este código?',
    code: 'print(2 + 3 * 4)',
    options: ['20', '14', '24', '9'],
    correctIndex: 1,
    explanation:
      'La multiplicación se evalúa antes que la suma: primero `3 * 4 = 12` y luego `2 + 12 = 14`.',
  },
  {
    id: 'q-15',
    topic: '1.3',
    kind: 'codigo',
    question: '¿Qué imprime el siguiente código?',
    code: 'print("2" + "5")',
    options: ['7', '25', '2 + 5', 'TypeError'],
    correctIndex: 1,
    explanation:
      'Cuando ambos valores son `str`, el operador `+` los concatena (pega uno tras otro), dando `"25"`.',
  },
  {
    id: 'q-16',
    topic: '1.2',
    kind: 'codigo',
    question: '¿Qué imprime este código tras reasignar la variable?',
    code: 'x = 5\nx = x + 3\nprint(x)',
    options: ['5', '3', '8', '53'],
    correctIndex: 2,
    explanation:
      'Primero se evalúa `x + 3` (`5 + 3 = 8`) y ese nuevo valor se guarda de nuevo en `x`.',
  },
  {
    id: 'q-17',
    topic: '1.3',
    kind: 'codigo',
    question: '¿Cuál es el tipo del resultado de `6 / 2` en Python?',
    options: ['int (`3`)', 'float (`3.0`)', 'str (`"3"`)', 'bool (`True`)'],
    correctIndex: 1,
    explanation:
      'El operador de división normal `/` en Python siempre devuelve un número `float`, incluso cuando la división es exacta.',
  },
  {
    id: 'q-18',
    topic: '1.2',
    kind: 'teoria',
    question: '¿Cuál de los siguientes es un valor booleano válido en Python?',
    options: ['true', 'TRUE', 'True', '"True"'],
    correctIndex: 2,
    explanation:
      'En Python los booleanos deben escribirse con mayúscula inicial y sin comillas: `True` y `False`.',
  },

  // ===== 1.3 Condicionales y bucles (12) =====
  {
    id: 'q-19',
    topic: '1.4',
    kind: 'teoria',
    question: '¿Qué diferencia hay entre `=` y `==` en Python?',
    options: [
      'No hay diferencia, son intercambiables',
      '`=` asigna un valor a una variable y `==` compara si dos valores son iguales',
      '`==` asigna un valor y `=` compara dos valores',
      '`==` solo sirve para texto',
    ],
    correctIndex: 1,
    explanation:
      '`=` guarda un valor en una variable; `==` evalúa igualdad y devuelve `True` o `False`.',
  },
  {
    id: 'q-20',
    topic: '1.4',
    kind: 'codigo',
    question: '¿Qué imprime el siguiente código?',
    code: 'x = 10\ny = 5\nprint(x != y and y > 3)',
    options: ['True', 'False', '10', 'None'],
    correctIndex: 0,
    explanation:
      '`10 != 5` es `True` y `5 > 3` es `True`; como ambas son verdaderas, `True and True` da `True`.',
  },
  {
    id: 'q-21',
    topic: '1.4',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'print(not (5 > 10))',
    options: ['True', 'False', '5', 'Error'],
    correctIndex: 0,
    explanation:
      '`5 > 10` es `False`; al aplicar `not`, el resultado se invierte a `True`.',
  },
  {
    id: 'q-22',
    topic: '1.4',
    kind: 'codigo',
    question: '¿Qué imprime el siguiente condicional?',
    code: 'nota = 75\nif nota >= 90:\n    print("A")\nelif nota >= 70:\n    print("B")\nelse:\n    print("C")',
    options: ['A', 'B', 'C', 'B y C'],
    correctIndex: 1,
    explanation:
      '`75 >= 90` es falso, pasa al `elif nota >= 70` que sí es verdadero, imprime `B` y salta el `else`.',
  },
  {
    id: 'q-23',
    topic: '1.5',
    kind: 'codigo',
    question: '¿Qué números imprime este bucle `for`?',
    code: 'for i in range(4):\n    print(i)',
    options: ['1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4', '1, 2, 3'],
    correctIndex: 1,
    explanation: '`range(4)` empieza en `0` y termina antes de `4`: genera `0, 1, 2, 3`.',
  },
  {
    id: 'q-24',
    topic: '1.5',
    kind: 'codigo',
    question: '¿Qué secuencia genera `range(2, 10, 3)`?',
    options: ['[2, 5, 8]', '[2, 5, 8, 10]', '[2, 3, 10]', '[3, 6, 9]'],
    correctIndex: 0,
    explanation:
      'Inicia en `2`, suma de `3` en `3` y se detiene antes de `10`: `2`, `5`, `8`.',
  },
  {
    id: 'q-25',
    topic: '1.5',
    kind: 'codigo',
    question: '¿Cuántas veces imprime `"Hola"` este bucle `while`?',
    code: 'c = 0\nwhile c < 3:\n    print("Hola")\n    c = c + 1',
    options: ['2 veces', '3 veces', '4 veces', 'Infinitas veces'],
    correctIndex: 1,
    explanation:
      'Se ejecuta con `c = 0`, `c = 1` y `c = 2` (3 veces). Cuando `c` llega a `3`, la condición `c < 3` es falsa.',
  },
  {
    id: 'q-26',
    topic: '1.5',
    kind: 'codigo',
    question: '¿Cuál es el último número que imprime este código?',
    code: 'for n in range(1, 10):\n    if n == 4:\n        break\n    print(n)',
    options: ['10', '9', '4', '3'],
    correctIndex: 3,
    explanation:
      'Imprime `1`, `2` y `3`. Cuando `n` vale `4`, ejecuta `break` antes de `print(n)` y termina el bucle.',
  },
  {
    id: 'q-27',
    topic: '1.5',
    kind: 'teoria',
    question: '¿Qué puede provocar un bucle `while` infinito?',
    options: [
      'Usar `print()` dentro del bucle',
      'No modificar dentro del bucle la condición para que alguna vez sea `False`',
      'Usar números negativos',
      'Tener un `if` dentro del `while`',
    ],
    correctIndex: 1,
    explanation:
      'Si la condición nunca se vuelve `False` y tampoco se ejecuta `break`, el bucle `while` seguirá repitiéndose sin fin.',
  },
  {
    id: 'q-28',
    topic: '1.4',
    kind: 'codigo',
    question: '¿Qué imprime `print(False or True)`?',
    options: ['True', 'False', 'None', 'Error'],
    correctIndex: 0,
    explanation:
      'El operador `or` devuelve `True` si al menos una de las dos condiciones es `True`.',
  },
  {
    id: 'q-29',
    topic: '1.5',
    kind: 'codigo',
    question: '¿Cuántas líneas imprime este bucle?',
    code: 'for letra in "abc":\n    print(letra)',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation:
      'Recorre cada carácter de `"abc"`: imprime `a`, luego `b` y luego `c` (3 líneas).',
  },
  {
    id: 'q-30',
    topic: '1.5',
    kind: 'teoria',
    question: '¿Cuál es el propósito de `break` en un bucle?',
    options: [
      'Pausar el programa durante 5 segundos',
      'Terminar inmediatamente el bucle en el que se encuentra',
      'Reiniciar el contador del bucle desde cero',
      'Saltar todo el programa completo',
    ],
    correctIndex: 1,
    explanation:
      '`break` detiene de inmediato el bucle `for` o `while` actual y sigue con las líneas posteriores.',
  },

  // ===== 1.4 Listas y diccionarios (9) =====
  {
    id: 'q-31',
    topic: '1.6',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'colores = ["rojo", "verde", "azul"]\nprint(colores[1])',
    options: ['rojo', 'verde', 'azul', 'IndexError'],
    correctIndex: 1,
    explanation:
      'Los índices empiezan en `0`: `colores[0]` es `"rojo"` y `colores[1]` es `"verde"`.',
  },
  {
    id: 'q-32',
    topic: '1.6',
    kind: 'codigo',
    question: '¿Qué devuelve `colores[-1]` si `colores = ["rojo", "verde", "azul"]`?',
    options: ['rojo', 'verde', 'azul', 'IndexError'],
    correctIndex: 2,
    explanation: 'El índice `-1` siempre accede al último elemento de la lista: `"azul"`.',
  },
  {
    id: 'q-33',
    topic: '1.6',
    kind: 'codigo',
    question: '¿Qué imprime la lista al final?',
    code: 'nums = [1, 2]\nnums.append(3)\nnums.insert(0, 0)\nprint(nums)',
    options: ['[1, 2, 3, 0]', '[0, 1, 2, 3]', '[0, 1, 3, 2]', '[3, 1, 2, 0]'],
    correctIndex: 1,
    explanation:
      '`append(3)` deja `[1, 2, 3]` y luego `insert(0, 0)` inserta `0` al inicio: `[0, 1, 2, 3]`.',
  },
  {
    id: 'q-34',
    topic: '1.6',
    kind: 'codigo',
    question: '¿Qué imprime `ultimo` y `lista`?',
    code: 'lista = [10, 20, 30]\nultimo = lista.pop()\nprint(ultimo, lista)',
    options: [
      '10 [20, 30]',
      '30 [10, 20]',
      'None [10, 20]',
      '30 [10, 20, 30]',
    ],
    correctIndex: 1,
    explanation:
      'Sin argumento, `pop()` elimina y devuelve el último elemento (`30`), dejando `[10, 20]`.',
  },
  {
    id: 'q-35',
    topic: '1.6',
    kind: 'codigo',
    question: '¿Qué imprime `print(len(["a", "b", "c", "d"]))`?',
    options: ['3', '4', '5', '0'],
    correctIndex: 1,
    explanation: '`len()` devuelve el número total de elementos de la lista, que es `4`.',
  },
  {
    id: 'q-36',
    topic: '1.6',
    kind: 'codigo',
    question: '¿Qué imprime `print(datos.get("correo", "Sin correo"))`?',
    code: 'datos = {"nombre": "Ana", "edad": 20}\nprint(datos.get("correo", "Sin correo"))',
    options: ['KeyError', 'None', 'Sin correo', 'correo'],
    correctIndex: 2,
    explanation:
      'Como `"correo"` no existe en el diccionario, `get()` devuelve el valor por defecto `"Sin correo"` sin lanzar error.',
  },
  {
    id: 'q-37',
    topic: '1.6',
    kind: 'teoria',
    question: '¿Qué método de diccionario devuelve pares `(clave, valor)` ideales para un bucle `for`?',
    options: ['keys()', 'values()', 'items()', 'append()'],
    correctIndex: 2,
    explanation:
      '`items()` entrega cada par `(clave, valor)`, permitiendo escribir `for clave, valor in dic.items():`.',
  },
  {
    id: 'q-38',
    topic: '1.6',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'd = {"a": 1, "b": 2}\nd["b"] = 10\nd["c"] = 3\nprint(d["b"] + d["c"])',
    options: ['5', '12', '13', 'KeyError'],
    correctIndex: 2,
    explanation:
      '`d["b"]` se actualiza a `10` y se añade `d["c"] = 3`. La suma `10 + 3` da `13`.',
  },
  {
    id: 'q-39',
    topic: '1.6',
    kind: 'teoria',
    question: '¿Qué hace `lista.remove(x)`?',
    options: [
      'Elimina el elemento ubicado en el índice `x`',
      'Elimina la primera aparición del valor `x`',
      'Elimina todos los elementos de la lista',
      'Ordena la lista usando `x` como pivote',
    ],
    correctIndex: 1,
    explanation:
      '`remove(valor)` busca por valor (no por índice) y borra la primera coincidencia.',
  },

  // ===== 1.5 Funciones (6) =====
  {
    id: 'q-40',
    topic: '1.7',
    kind: 'teoria',
    question: '¿Qué palabra clave se usa para definir una función en Python?',
    options: ['func', 'function', 'def', 'fn'],
    correctIndex: 2,
    explanation: 'En Python toda función se declara iniciando con `def nombre():`.',
  },
  {
    id: 'q-41',
    topic: '1.7',
    kind: 'codigo',
    question: '¿Qué imprime el siguiente código?',
    code: 'def doble(n):\n    return n * 2\n\nresultado = doble(6)\nprint(resultado)',
    options: ['n * 2', '6', '12', 'None'],
    correctIndex: 2,
    explanation:
      '`doble(6)` calcula `6 * 2 = 12` y lo devuelve con `return` para guardarlo en `resultado`.',
  },
  {
    id: 'q-42',
    topic: '1.7',
    kind: 'codigo',
    question: '¿Qué imprime `print(sumar(2, 3))` si la función NO tiene `return`?',
    code: 'def sumar(a, b):\n    total = a + b\n\nprint(sumar(2, 3))',
    options: ['5', '0', 'None', 'SyntaxError'],
    correctIndex: 2,
    explanation:
      'Toda función sin `return` devuelve automáticamente `None` al finalizar.',
  },
  {
    id: 'q-43',
    topic: '1.7',
    kind: 'codigo',
    question: '¿Qué imprime esta función con parámetro por defecto?',
    code: 'def saludo(nombre="invitado"):\n    return f"Hola {nombre}"\n\nprint(saludo())',
    options: ['Hola nombre', 'Hola invitado', 'Hola None', 'TypeError'],
    correctIndex: 1,
    explanation:
      'Al no pasar argumento, se usa el valor por defecto `"invitado"`.',
  },
  {
    id: 'q-44',
    topic: '1.7',
    kind: 'teoria',
    question: '¿Qué diferencia principal existe entre `print()` y `return` dentro de una función?',
    options: [
      'Son idénticos en cualquier contexto',
      '`print()` muestra en consola y `return` devuelve un valor reutilizable (y termina la función)',
      '`return` solo sirve para imprimir texto',
      '`print()` termina la función inmediatamente',
    ],
    correctIndex: 1,
    explanation:
      '`return` permite guardar o seguir operando con el resultado devuelto, además de finalizar la ejecución de la función.',
  },
  {
    id: 'q-45',
    topic: '1.7',
    kind: 'codigo',
    question: '¿Qué devuelve `misterio(4)`?',
    code: 'def misterio(x):\n    return x + 1\n    return x + 100',
    options: ['104', '105', '5', 'Error'],
    correctIndex: 2,
    explanation:
      'Al ejecutarse el primer `return x + 1`, la función termina de inmediato y devuelve `5`.',
  },

  // ===== 1.6 Errores comunes (6) =====
  {
    id: 'q-46',
    topic: '1.9',
    kind: 'error',
    question: '¿Qué error produce este código?',
    code: 'x = 10\nif x > 5\n    print("Mayor")',
    options: ['NameError', 'SyntaxError', 'TypeError', 'ValueError'],
    correctIndex: 1,
    explanation:
      'Faltan los dos puntos (`:`) al final de la línea `if x > 5`, lo cual genera un `SyntaxError`.',
  },
  {
    id: 'q-47',
    topic: '1.9',
    kind: 'error',
    question: '¿Qué error produce este código?',
    code: 'for i in range(3):\nprint(i)',
    options: ['IndentationError', 'KeyError', 'IndexError', 'ZeroDivisionError'],
    correctIndex: 0,
    explanation:
      'La línea dentro del `for` no tiene sangría (indentación), produciendo un `IndentationError`.',
  },
  {
    id: 'q-48',
    topic: '1.9',
    kind: 'error',
    question: '¿Qué error ocurre al ejecutar este código?',
    code: 'mensaje = "Hola"\nprint(mensage)',
    options: ['TypeError', 'ValueError', 'NameError', 'SyntaxError'],
    correctIndex: 2,
    explanation:
      '`mensage` no existe (está mal escrito), por lo que Python lanza `NameError`.',
  },
  {
    id: 'q-49',
    topic: '1.9',
    kind: 'error',
    question: '¿Qué error lanza `print("20" + 5)`?',
    options: ['ValueError', 'TypeError', 'NameError', 'KeyError'],
    correctIndex: 1,
    explanation:
      'Intentar sumar una cadena (`str`) con un entero (`int`) es una operación entre tipos incompatibles: `TypeError`.',
  },
  {
    id: 'q-50',
    topic: '1.9',
    kind: 'error',
    question: '¿Qué error ocurre al ejecutar `int("hola")`?',
    options: ['TypeError', 'ValueError', 'SyntaxError', 'IndexError'],
    correctIndex: 1,
    explanation:
      '`int()` acepta texto, pero `"hola"` no representa un número entero válido: `ValueError`.',
  },
  {
    id: 'q-51',
    topic: '1.9',
    kind: 'error',
    question: '¿Qué error se produce en cada caso: dividir entre `0`, índice fuera de rango y clave inexistente?',
    options: [
      'ZeroDivisionError, IndexError, KeyError',
      'ValueError, KeyError, IndexError',
      'TypeError, ZeroDivisionError, NameError',
      'SyntaxError, IndexError, ValueError',
    ],
    correctIndex: 0,
    explanation:
      'División entre 0 → `ZeroDivisionError`; índice inexistente en lista → `IndexError`; clave ausente en diccionario → `KeyError`.',
  },

  // ===== 1.7 Librerías e importaciones (5) =====
  {
    id: 'q-52',
    topic: '1.10',
    kind: 'codigo',
    question: 'Si escribes `from math import sqrt`, ¿cómo llamas correctamente a la función?',
    options: ['math.sqrt(16)', 'sqrt(16)', 'import.sqrt(16)', 'math(16)'],
    correctIndex: 1,
    explanation:
      'Al importar directamente con `from math import sqrt`, se usa por su nombre directo: `sqrt(16)`.',
  },
  {
    id: 'q-53',
    topic: '1.10',
    kind: 'teoria',
    question: '¿Para qué sirve la palabra clave `as` en `import random as rd`?',
    options: [
      'Para instalar una librería desde internet',
      'Para asignar un alias corto al módulo',
      'Para borrar el módulo después de usarlo',
      'Para ejecutar el módulo en segundo plano',
    ],
    correctIndex: 1,
    explanation:
      '`as` define un nombre corto (alias) para referirse al módulo con menos texto, como `rd.randint(1, 10)`.',
  },
  {
    id: 'q-54',
    topic: '1.10',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'import math\nprint(math.ceil(4.2), math.floor(4.8))',
    options: ['4 5', '5 4', '4 4', '5 5'],
    correctIndex: 1,
    explanation:
      '`math.ceil(4.2)` redondea hacia arriba (`5`) y `math.floor(4.8)` redondea hacia abajo (`4`).',
  },
  {
    id: 'q-55',
    topic: '1.10',
    kind: 'teoria',
    question: '¿Por qué suele recomendarse evitar `from modulo import *`?',
    options: [
      'Porque hace que Python sea imposible de ejecutar',
      'Porque puede sobrescribir nombres de variables o funciones existentes y resta claridad al código',
      'Porque solo funciona con listas',
      'Porque requiere conexión a internet',
    ],
    correctIndex: 1,
    explanation:
      'Importar todo con `*` dificulta saber de dónde proviene cada función y puede causar colisiones silenciosas de nombres.',
  },
  {
    id: 'q-56',
    topic: '1.10',
    kind: 'teoria',
    question: 'Si tienes un archivo propio llamado `utilidades.py` en la misma carpeta, ¿cómo lo importas?',
    options: [
      'import utilidades.py',
      'import "utilidades"',
      'import utilidades',
      'load utilidades',
    ],
    correctIndex: 2,
    explanation:
      'Los módulos propios se importan usando el nombre del archivo sin la extensión `.py` y sin comillas.',
  },

  // ===== Refuerzos 1.2, 1.3 y 1.4 (5) =====
  {
    id: 'q-57',
    topic: '1.3',
    kind: 'codigo',
    question: '¿Qué imprime `print(round(3.14159, 2))`?',
    options: ['3.14', '3.1', '3', '3.142'],
    correctIndex: 0,
    explanation:
      '`round(numero, 2)` redondea el número a 2 cifras decimales: `3.14`.',
  },
  {
    id: 'q-58',
    topic: '1.3',
    kind: 'codigo',
    question: '¿Qué imprime el siguiente código?',
    code: 'x = 3.5\nprint(f"{x:.2f}")',
    options: ['3.5', '3.50', '4', '3.500'],
    correctIndex: 1,
    explanation:
      'El especificador `:.2f` en una `f-string` siempre muestra exactamente 2 decimales, rellenando con ceros: `3.50`.',
  },
  {
    id: 'q-59',
    topic: '1.3',
    kind: 'codigo',
    question: '¿Qué imprime `print(int("10") + 5)`?',
    options: ['105', '15', 'TypeError', 'ValueError'],
    correctIndex: 1,
    explanation:
      '`int("10")` convierte el texto `"10"` en el entero `10`, y `10 + 5` resulta en `15`.',
  },
  {
    id: 'q-60',
    topic: '1.4',
    kind: 'codigo',
    question: '¿Qué imprime el siguiente código?',
    code: 'x = 4\n# x = 100\nprint(x)',
    options: ['100', '4', 'Error de sintaxis', '4 y 100'],
    correctIndex: 1,
    explanation:
      'La línea `# x = 100` es un comentario y Python la ignora completamente, por lo que `x` sigue valiendo `4`.',
  },
  {
    id: 'q-61',
    topic: '1.6',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'print("o" in "hola", 9 not in [1, 2, 3])',
    options: ['True True', 'True False', 'False True', 'False False'],
    correctIndex: 0,
    explanation:
      '`"o"` sí está en `"hola"` (`True`) y `9` no está en `[1, 2, 3]` (`True`).',
  },

  // ===== 1.8 Funciones integradas útiles (7) =====
  {
    id: 'q-62',
    topic: '1.8',
    kind: 'codigo',
    question: '¿Qué imprime `print(len("Python"))`?',
    options: ['5', '6', '7', 'TypeError'],
    correctIndex: 1,
    explanation:
      '`len()` también funciona en cadenas de texto y cuenta sus caracteres: `"Python"` tiene `6`.',
  },
  {
    id: 'q-63',
    topic: '1.8',
    kind: 'codigo',
    question: '¿Qué tipo muestra `print(type(True))`?',
    options: ["<class 'str'>", "<class 'int'>", "<class 'bool'>", "<class 'float'>"],
    correctIndex: 2,
    explanation:
      '`True` es un valor lógico booleano, por lo que `type(True)` devuelve `<class \'bool\'>`.',
  },
  {
    id: 'q-64',
    topic: '1.8',
    kind: 'codigo',
    question: '¿Qué imprime `print(sum([2, 4, 6]))`?',
    options: ['10', '12', '3', '[2, 4, 6]'],
    correctIndex: 1,
    explanation:
      '`sum()` suma todos los números de la lista: `2 + 4 + 6 = 12`.',
  },
  {
    id: 'q-65',
    topic: '1.8',
    kind: 'codigo',
    question: '¿Qué imprime el siguiente código?',
    code: 'datos = [12, 5, 20, 8]\nprint(min(datos), max(datos))',
    options: ['12 8', '5 20', '20 5', '5 12'],
    correctIndex: 1,
    explanation:
      '`min(datos)` devuelve el valor menor (`5`) y `max(datos)` devuelve el mayor (`20`).',
  },
  {
    id: 'q-66',
    topic: '1.8',
    kind: 'codigo',
    question: '¿Qué imprime `print(abs(-15))`?',
    options: ['-15', '0', '15', 'Error'],
    correctIndex: 2,
    explanation:
      '`abs()` devuelve el valor absoluto (sin signo negativo): `15`.',
  },
  {
    id: 'q-67',
    topic: '1.8',
    kind: 'codigo',
    question: '¿Qué imprime `print(valores)` al final?',
    code: 'valores = [3, 1, 2]\nordenados = sorted(valores)\nprint(valores)',
    options: ['[1, 2, 3]', '[3, 2, 1]', '[3, 1, 2]', 'None'],
    correctIndex: 2,
    explanation:
      '`sorted(valores)` devuelve una nueva lista ordenada sin modificar la original, así que `valores` sigue siendo `[3, 1, 2]`.',
  },
  {
    id: 'q-68',
    topic: '1.8',
    kind: 'codigo',
    question: '¿Qué imprime la primera línea de este bucle?',
    code: 'frutas = ["manzana", "pera"]\nfor i, f in enumerate(frutas):\n    print(i, f)',
    options: ['1 manzana', '0 manzana', 'manzana 0', 'Error'],
    correctIndex: 1,
    explanation:
      '`enumerate()` empieza a numerar desde el índice `0`, así que imprime primero `0 manzana`.',
  },
  // ===== 1.2 Reglas para nombrar variables (4) =====
  {
    id: 'q-69',
    topic: '1.2',
    kind: 'teoria',
    question: '¿Cuál de los siguientes es un nombre de variable VÁLIDO en Python?',
    options: ['1nombre', 'mi variable', 'precio_total', 'for'],
    correctIndex: 2,
    explanation:
      '`precio_total` usa solo letras y guion bajo, no empieza con número y no es palabra reservada.',
  },
  {
    id: 'q-70',
    topic: '1.2',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'edad = 20\nEdad = 25\nprint(edad, Edad)',
    options: ['25 25', '20 25', '20 20', 'NameError'],
    correctIndex: 1,
    explanation:
      'Python distingue mayúsculas de minúsculas, por lo que `edad` y `Edad` son dos variables distintas.',
  },
  {
    id: 'q-71',
    topic: '1.2',
    kind: 'teoria',
    question: '¿Qué convención de estilo se recomienda en Python para nombrar variables y constantes?',
    options: [
      'Variables en `snake_case` y constantes en `MAYÚSCULAS`',
      'Variables en `MAYÚSCULAS` y constantes en minúsculas',
      'Separar palabras con guiones medios (`precio-total`)',
      'Usar nombres de una sola letra siempre',
    ],
    correctIndex: 0,
    explanation:
      'La convención en Python es `snake_case` (`nombre_usuario`) para variables y `MAYÚSCULAS` (`PI`) para constantes.',
  },
  {
    id: 'q-72',
    topic: '1.2',
    kind: 'error',
    question: '¿Qué error produce escribir `1dato = 10`?',
    options: ['ValueError', 'NameError', 'SyntaxError', 'TypeError'],
    correctIndex: 2,
    explanation:
      'Un nombre de variable no puede empezar con un dígito; Python lo detecta antes de ejecutar como `SyntaxError`.',
  },
];
