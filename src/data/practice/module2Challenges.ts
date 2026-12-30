import type { CodingChallenge } from '../../types/practice';

export const module2Challenges: CodingChallenge[] = [
  // ===== 2.1 Manejo de texto (str) =====
  {
    id: 'm2-ch-01-limpiar-titulo',
    title: 'Limpiar y capitalizar texto',
    topic: '2.1',
    difficulty: 'facil',
    description:
      'Implementa `limpiar_y_titulo(texto)` que elimine espacios sobrantes al inicio, al final y entre palabras, y devuelva el texto con la inicial de cada palabra en mayúscula (`title()`).',
    functionName: 'limpiar_y_titulo',
    starterCode: `def limpiar_y_titulo(texto):
    # Usa split(), " ".join(...) y title()
    pass
`,
    hint: 'Puedes hacer `" ".join(texto.split()).title()`.',
    tests: [
      { id: 't1', argsJson: '["  hola   mundo  "]', expectedJson: '"Hola Mundo"' },
      { id: 't2', argsJson: '["ingenieria   quimica"]', expectedJson: '"Ingenieria Quimica"' },
      { id: 't3', argsJson: '["   "]', expectedJson: '""', hidden: true },
      { id: 't4', argsJson: '["PYTHON  es\\tgenial"]', expectedJson: '"Python Es Genial"', hidden: true },
    ],
  },
  {
    id: 'm2-ch-02-es-palindromo',
    title: 'Verificar palíndromo',
    topic: '2.1',
    difficulty: 'intermedio',
    description:
      'Implementa `es_palindromo(texto)` que devuelva `True` si `texto` se lee igual al derecho y al revés ignorando espacios y mayúsculas, o `False` en caso contrario.',
    functionName: 'es_palindromo',
    starterCode: `def es_palindromo(texto):
    # Normaliza quitando espacios y pasando a minúsculas
    pass
`,
    hint: 'Haz `limpio = texto.replace(" ", "").lower()` y compara `limpio == limpio[::-1]`.',
    tests: [
      { id: 't1', argsJson: '["oso"]', expectedJson: 'true' },
      { id: 't2', argsJson: '["Anita lava la tina"]', expectedJson: 'true' },
      { id: 't3', argsJson: '["Python"]', expectedJson: 'false', hidden: true },
      { id: 't4', argsJson: '["a"]', expectedJson: 'true', hidden: true },
      { id: 't5', argsJson: '["No subas abusón"]', expectedJson: 'false', hidden: true },
    ],
  },

  // ===== 2.2 Tuplas, conjuntos y desempaquetado =====
  {
    id: 'm2-ch-03-sin-duplicados',
    title: 'Eliminar duplicados y ordenar',
    topic: '2.2',
    difficulty: 'facil',
    description:
      'Implementa `sin_duplicados_ordenados(lista)` que devuelva una lista con los elementos únicos ordenados de menor a mayor.',
    functionName: 'sin_duplicados_ordenados',
    starterCode: `def sin_duplicados_ordenados(lista):
    # Combina set() y sorted()
    pass
`,
    hint: 'Solo necesitas `return sorted(set(lista))`.',
    tests: [
      { id: 't1', argsJson: '[[3, 1, 2, 1, 3]]', expectedJson: '[1, 2, 3]' },
      { id: 't2', argsJson: '[[5, 5, 5]]', expectedJson: '[5]' },
      { id: 't3', argsJson: '[[]]', expectedJson: '[]', hidden: true },
      { id: 't4', argsJson: '[[-2, 4, -2, 0]]', expectedJson: '[-2, 0, 4]', hidden: true },
    ],
  },
  {
    id: 'm2-ch-04-comunes',
    title: 'Elementos comunes entre listas',
    topic: '2.2',
    difficulty: 'intermedio',
    description:
      'Escribe `elementos_comunes(lista_a, lista_b)` que use conjuntos para devolver una lista ordenada con los elementos que aparecen en ambas listas (sin duplicados).',
    functionName: 'elementos_comunes',
    starterCode: `def elementos_comunes(lista_a, lista_b):
    # Usa intersección de conjuntos (&)
    pass
`,
    hint: 'Haz `return sorted(set(lista_a) & set(lista_b))`.',
    tests: [
      { id: 't1', argsJson: '[[1, 2, 3, 2], [2, 3, 4]]', expectedJson: '[2, 3]' },
      { id: 't2', argsJson: '[["a", "b"], ["c", "d"]]', expectedJson: '[]' },
      { id: 't3', argsJson: '[["H2O", "NaCl", "H2O"], ["KCl", "H2O"]]', expectedJson: '["H2O"]', hidden: true },
      { id: 't4', argsJson: '[[], [1, 2]]', expectedJson: '[]', hidden: true },
    ],
  },

  // ===== 2.3 Bucles anidados y matrices =====
  {
    id: 'm2-ch-05-sumar-diagonal',
    title: 'Suma de la diagonal principal',
    topic: '2.3',
    difficulty: 'facil',
    description:
      'Implementa `sumar_diagonal(matriz)` que reciba una matriz cuadrada (lista de listas de números) y devuelva la suma de su diagonal principal.',
    functionName: 'sumar_diagonal',
    starterCode: `def sumar_diagonal(matriz):
    # Suma matriz[i][i]
    pass
`,
    hint: 'Recorre `for i in range(len(matriz)):` y acumula `matriz[i][i]`.',
    tests: [
      { id: 't1', argsJson: '[[[1, 2], [3, 4]]]', expectedJson: '5' },
      { id: 't2', argsJson: '[[[1, 0, 0], [0, 5, 0], [0, 0, 9]]]', expectedJson: '15' },
      { id: 't3', argsJson: '[[[7]]]', expectedJson: '7', hidden: true },
      { id: 't4', argsJson: '[[]]', expectedJson: '0', hidden: true },
    ],
  },
  {
    id: 'm2-ch-06-transponer',
    title: 'Transponer una matriz',
    topic: '2.3',
    difficulty: 'reto',
    description:
      'Crea `transponer(matriz)` que intercambie filas por columnas en una matriz rectangular (si `matriz` está vacía, devuelve `[]`).',
    functionName: 'transponer',
    starterCode: `def transponer(matriz):
    # Intercambia filas por columnas
    pass
`,
    hint: 'Si `not matriz: return []`. Luego recorre columnas `j` de `0` a `len(matriz[0]) - 1` creando `[matriz[i][j] for i in range(len(matriz))]`.',
    tests: [
      { id: 't1', argsJson: '[[[1, 2, 3], [4, 5, 6]]]', expectedJson: '[[1, 4], [2, 5], [3, 6]]' },
      { id: 't2', argsJson: '[[[1, 2], [3, 4]]]', expectedJson: '[[1, 3], [2, 4]]' },
      { id: 't3', argsJson: '[[[10, 20, 30]]]', expectedJson: '[[10], [20], [30]]', hidden: true },
      { id: 't4', argsJson: '[[]]', expectedJson: '[]', hidden: true },
    ],
  },

  // ===== 2.4 Recursividad =====
  {
    id: 'm2-ch-07-factorial-rec',
    title: 'Factorial recursivo',
    topic: '2.4',
    difficulty: 'facil',
    description:
      'Implementa `factorial_rec(n)` usando recursividad para devolver `n!`. Recuerda que `0! = 1` y `1! = 1`.',
    functionName: 'factorial_rec',
    starterCode: `def factorial_rec(n):
    # Caso base: n <= 1 -> return 1
    pass
`,
    hint: 'Si `n <= 1: return 1`; en otro caso `return n * factorial_rec(n - 1)`.',
    tests: [
      { id: 't1', argsJson: '[0]', expectedJson: '1' },
      { id: 't2', argsJson: '[5]', expectedJson: '120' },
      { id: 't3', argsJson: '[1]', expectedJson: '1', hidden: true },
      { id: 't4', argsJson: '[6]', expectedJson: '720', hidden: true },
    ],
  },
  {
    id: 'm2-ch-08-aplanar-lista',
    title: 'Aplanar lista anidada',
    topic: '2.4',
    difficulty: 'reto',
    description:
      'Escribe `aplanar_lista(datos)` que reciba una lista que puede contener listas dentro de listas a cualquier profundidad y devuelva una sola lista plana con todos los elementos en orden.',
    functionName: 'aplanar_lista',
    starterCode: `def aplanar_lista(datos):
    # Usa isinstance(elemento, list) y recursividad
    pass
`,
    hint: 'Si el elemento es una `list`, usa `resultado.extend(aplanar_lista(elemento))`; si no, `resultado.append(elemento)`.',
    tests: [
      { id: 't1', argsJson: '[[1, [2, 3], [4, [5]]]]', expectedJson: '[1, 2, 3, 4, 5]' },
      { id: 't2', argsJson: '[[]]', expectedJson: '[]' },
      { id: 't3', argsJson: '[[[[1], 2], 3]]', expectedJson: '[1, 2, 3]', hidden: true },
      { id: 't4', argsJson: '[[1, [], [2, []], 3]]', expectedJson: '[1, 2, 3]', hidden: true },
    ],
  },

  // ===== 2.5 Manejo de excepciones =====
  {
    id: 'm2-ch-09-dividir-seguro',
    title: 'División segura',
    topic: '2.5',
    difficulty: 'facil',
    description:
      'Implementa `dividir_seguro(a, b)` que devuelva `a / b`. Si ocurre `ZeroDivisionError` o `TypeError`, devuelve `None`.',
    functionName: 'dividir_seguro',
    starterCode: `def dividir_seguro(a, b):
    # Usa try / except (ZeroDivisionError, TypeError)
    pass
`,
    hint: 'Dentro de `try:` retorna `a / b`, y en `except (ZeroDivisionError, TypeError):` retorna `None`.',
    tests: [
      { id: 't1', argsJson: '[10, 2]', expectedJson: '5.0', floatTolerance: 1e-6 },
      { id: 't2', argsJson: '[10, 0]', expectedJson: 'null' },
      { id: 't3', argsJson: '["10", 2]', expectedJson: 'null', hidden: true },
      { id: 't4', argsJson: '[-9, 3]', expectedJson: '-3.0', floatTolerance: 1e-6, hidden: true },
    ],
  },
  {
    id: 'm2-ch-10-entero-defecto',
    title: 'Convertir a entero o devolver defecto',
    topic: '2.5',
    difficulty: 'intermedio',
    description:
      'Crea `entero_o_defecto(valor, defecto)` que intente convertir `valor` con `int(valor)` y, si ocurre `ValueError` o `TypeError`, devuelva `defecto`.',
    functionName: 'entero_o_defecto',
    starterCode: `def entero_o_defecto(valor, defecto):
    # Captura ValueError y TypeError
    pass
`,
    hint: 'Ten cuidado de no aceptar `bool`: `try: return int(valor)` y `except (ValueError, TypeError): return defecto`.',
    tests: [
      { id: 't1', argsJson: '["42", 0]', expectedJson: '42' },
      { id: 't2', argsJson: '["abc", -1]', expectedJson: '-1' },
      { id: 't3', argsJson: '[null, 99]', expectedJson: '99', hidden: true },
      { id: 't4', argsJson: '["-7", 0]', expectedJson: '-7', hidden: true },
    ],
  },

  // ===== 2.6 Comprensión de listas, diccionarios y conjuntos =====
  {
    id: 'm2-ch-11-cuadrados-pares',
    title: 'Cuadrados de números pares',
    topic: '2.6',
    difficulty: 'facil',
    description:
      'Implementa `cuadrados_pares(numeros)` usando una comprensión de listas para devolver el cuadrado únicamente de los números pares en la lista.',
    functionName: 'cuadrados_pares',
    starterCode: `def cuadrados_pares(numeros):
    # Usa una list comprehension con filtro if
    pass
`,
    hint: '`return [n ** 2 for n in numeros if n % 2 == 0]`.',
    tests: [
      { id: 't1', argsJson: '[[1, 2, 3, 4, 5]]', expectedJson: '[4, 16]' },
      { id: 't2', argsJson: '[[1, 3, 5]]', expectedJson: '[]' },
      { id: 't3', argsJson: '[[0, -2, -3]]', expectedJson: '[0, 4]', hidden: true },
      { id: 't4', argsJson: '[[]]', expectedJson: '[]', hidden: true },
    ],
  },
  {
    id: 'm2-ch-12-invertir-diccionario',
    title: 'Invertir diccionario',
    topic: '2.6',
    difficulty: 'intermedio',
    description:
      'Escribe `invertir_diccionario(d)` usando una comprensión de diccionarios para intercambiar claves por valores (`{valor: clave}`).',
    functionName: 'invertir_diccionario',
    starterCode: `def invertir_diccionario(d):
    # Usa dict comprehension sobre d.items()
    pass
`,
    hint: '`return {v: k for k, v in d.items()}`.',
    tests: [
      { id: 't1', argsJson: '[{"a": "1", "b": "2"}]', expectedJson: '{"1": "a", "2": "b"}' },
      { id: 't2', argsJson: '[{"agua": "H2O", "sal": "NaCl"}]', expectedJson: '{"H2O": "agua", "NaCl": "sal"}' },
      { id: 't3', argsJson: '[{}]', expectedJson: '{}', hidden: true },
      { id: 't4', argsJson: '[{"x": "uno"}]', expectedJson: '{"uno": "x"}', hidden: true },
    ],
  },

  // ===== 2.7 Lectura y escritura de archivos =====
  {
    id: 'm2-ch-13-sumar-csv',
    title: 'Sumar columna de un CSV',
    topic: '2.7',
    difficulty: 'intermedio',
    description:
      'Implementa `sumar_columna_csv(texto_csv, columna)` que reciba el contenido de un archivo CSV como texto (`str`), use `csv.DictReader(texto_csv.splitlines())` y devuelva la suma como `float` de los valores numéricos de la columna indicada.',
    functionName: 'sumar_columna_csv',
    starterCode: `import csv

def sumar_columna_csv(texto_csv, columna):
    # Usa csv.DictReader(texto_csv.splitlines())
    pass
`,
    hint: 'Recorre `for fila in csv.DictReader(texto_csv.splitlines()):` y acumula `float(fila[columna])`.',
    tests: [
      {
        id: 't1',
        argsJson: '["nombre,valor\\nA,10\\nB,25.5\\nC,4.5", "valor"]',
        expectedJson: '40.0',
        floatTolerance: 1e-6,
      },
      {
        id: 't2',
        argsJson: '["m,ph\\nM1,7.0\\nM2,6.5", "ph"]',
        expectedJson: '13.5',
        floatTolerance: 1e-6,
      },
      {
        id: 't3',
        argsJson: '["id,temp\\n1,-5\\n2,15", "temp"]',
        expectedJson: '10.0',
        floatTolerance: 1e-6,
        hidden: true,
      },
      {
        id: 't4',
        argsJson: '["nombre,valor", "valor"]',
        expectedJson: '0.0',
        floatTolerance: 1e-6,
        hidden: true,
      },
    ],
  },
  {
    id: 'm2-ch-14-extraer-json',
    title: 'Leer campo de texto JSON',
    topic: '2.7',
    difficulty: 'intermedio',
    description:
      'Crea `extraer_campo_json(texto_json, clave, defecto)` que convierta `texto_json` con `json.loads()` y devuelva el valor de `clave` (o `defecto` si la clave no existe o si el JSON es inválido).',
    functionName: 'extraer_campo_json',
    starterCode: `import json

def extraer_campo_json(texto_json, clave, defecto):
    # Usa json.loads y captura json.JSONDecodeError
    pass
`,
    hint: 'En `try:` haz `datos = json.loads(texto_json)` y `return datos.get(clave, defecto)` (si es `dict`); en `except json.JSONDecodeError:` devuelve `defecto`.',
    tests: [
      { id: 't1', argsJson: '["{\\"curso\\": \\"Python\\", \\"nivel\\": 2}", "curso", ""]', expectedJson: '"Python"' },
      { id: 't2', argsJson: '["{\\"a\\": 10}", "b", -1]', expectedJson: '-1' },
      { id: 't3', argsJson: '["{json roto", "a", null]', expectedJson: 'null', hidden: true },
      { id: 't4', argsJson: '["{\\"ok\\": true}", "ok", false]', expectedJson: 'true', hidden: true },
    ],
  },

  // ===== 2.8 Funciones intermedias =====
  {
    id: 'm2-ch-15-promediar-args',
    title: 'Promedio con *args',
    topic: '2.8',
    difficulty: 'facil',
    description:
      'Implementa `promediar_args(*valores)` que acepte cualquier cantidad de números y devuelva su promedio como `float`. Si no se pasa ningún argumento, devuelve `0.0`.',
    functionName: 'promediar_args',
    starterCode: `def promediar_args(*valores):
    # Si valores está vacío devuelve 0.0
    pass
`,
    hint: 'Si `not valores: return 0.0`. Luego `return sum(valores) / len(valores)`.',
    tests: [
      { id: 't1', argsJson: '[10, 20, 30]', expectedJson: '20.0', floatTolerance: 1e-6 },
      { id: 't2', argsJson: '[5]', expectedJson: '5.0', floatTolerance: 1e-6 },
      { id: 't3', argsJson: '[]', expectedJson: '0.0', floatTolerance: 1e-6, hidden: true },
      { id: 't4', argsJson: '[8.5, 9.5, 7.0, 10.0]', expectedJson: '8.75', floatTolerance: 1e-6, hidden: true },
    ],
  },
  {
    id: 'm2-ch-16-ordenar-campo',
    title: 'Ordenar registros con lambda',
    topic: '2.8',
    difficulty: 'reto',
    description:
      'Escribe `ordenar_por_campo(registros, campo)` que reciba una lista de diccionarios y devuelva una nueva lista ordenada de menor a mayor según el valor asociado a `campo` usando `sorted()` y `lambda`.',
    functionName: 'ordenar_por_campo',
    starterCode: `def ordenar_por_campo(registros, campo):
    # Usa sorted(registros, key=lambda r: ...)
    pass
`,
    hint: '`return sorted(registros, key=lambda r: r[campo])`.',
    tests: [
      {
        id: 't1',
        argsJson: '[[{"nombre": "Etanol", "tb": 78.4}, {"nombre": "Agua", "tb": 100.0}, {"nombre": "Acetona", "tb": 56.0}], "tb"]',
        expectedJson: '[{"nombre": "Acetona", "tb": 56.0}, {"nombre": "Etanol", "tb": 78.4}, {"nombre": "Agua", "tb": 100.0}]',
      },
      {
        id: 't2',
        argsJson: '[[{"id": 3}, {"id": 1}, {"id": 2}], "id"]',
        expectedJson: '[{"id": 1}, {"id": 2}, {"id": 3}]',
      },
      {
        id: 't3',
        argsJson: '[[], "tb"]',
        expectedJson: '[]',
        hidden: true,
      },
      {
        id: 't4',
        argsJson: '[[{"n": "Z"}, {"n": "A"}, {"n": "M"}], "n"]',
        expectedJson: '[{"n": "A"}, {"n": "M"}, {"n": "Z"}]',
        hidden: true,
      },
    ],
  },
];
