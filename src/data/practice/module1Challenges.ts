import type { CodingChallenge } from '../../types/practice';

export const module1Challenges: CodingChallenge[] = [
  {
    id: 'ch-01-saludo',
    title: 'Saludo personalizado',
    topic: '1.2',
    difficulty: 'facil',
    description:
      'Implementa la función `saludar(nombre)` que devuelva el texto `"Hola, <nombre>!"` usando una `f-string`.',
    functionName: 'saludar',
    starterCode: `def saludar(nombre):
    # Devuelve "Hola, <nombre>!"
    pass
`,
    hint: 'Usa `return f"Hola, {nombre}!"`. Recuerda usar `return`, no `print()`.',
    tests: [
      { id: 't1', argsJson: '["Ana"]', expectedJson: '"Hola, Ana!"' },
      { id: 't2', argsJson: '["Luis"]', expectedJson: '"Hola, Luis!"' },
      { id: 't3', argsJson: '["Python"]', expectedJson: '"Hola, Python!"', hidden: true },
      { id: 't4', argsJson: '["CUCEI"]', expectedJson: '"Hola, CUCEI!"', hidden: true },
    ],
  },
  {
    id: 'ch-02-suma',
    title: 'Suma de dos números',
    topic: '1.3',
    difficulty: 'facil',
    description:
      'Escribe una función `sumar(a, b)` que devuelva la suma de `a` y `b`.',
    functionName: 'sumar',
    starterCode: `def sumar(a, b):
    # Devuelve a + b
    pass
`,
    hint: 'Solo necesitas `return a + b`.',
    tests: [
      { id: 't1', argsJson: '[2, 3]', expectedJson: '5' },
      { id: 't2', argsJson: '[-4, 10]', expectedJson: '6' },
      { id: 't3', argsJson: '[0, 0]', expectedJson: '0', hidden: true },
      { id: 't4', argsJson: '[1.5, 2.5]', expectedJson: '4.0', floatTolerance: 1e-6, hidden: true },
    ],
  },
  {
    id: 'ch-03-celsius-fahrenheit',
    title: 'Celsius a Fahrenheit',
    topic: '1.3',
    difficulty: 'facil',
    description:
      'Crea `celsius_a_fahrenheit(c)` que convierta grados Celsius a Fahrenheit usando la fórmula `F = c * 9 / 5 + 32`.',
    functionName: 'celsius_a_fahrenheit',
    starterCode: `def celsius_a_fahrenheit(c):
    # Formula: c * 9 / 5 + 32
    pass
`,
    hint: 'Devuelve directamente `c * 9 / 5 + 32`.',
    tests: [
      { id: 't1', argsJson: '[0]', expectedJson: '32.0', floatTolerance: 1e-6 },
      { id: 't2', argsJson: '[100]', expectedJson: '212.0', floatTolerance: 1e-6 },
      { id: 't3', argsJson: '[-40]', expectedJson: '-40.0', floatTolerance: 1e-6, hidden: true },
      { id: 't4', argsJson: '[25]', expectedJson: '77.0', floatTolerance: 1e-6, hidden: true },
    ],
  },
  {
    id: 'ch-04-es-par',
    title: '¿Es número par?',
    topic: '1.3',
    difficulty: 'facil',
    description:
      'Implementa `es_par(n)` que devuelva `True` si el entero `n` es par y `False` si es impar.',
    functionName: 'es_par',
    starterCode: `def es_par(n):
    # Usa el operador módulo (%)
    pass
`,
    hint: 'Un número es par cuando el residuo de dividirlo entre 2 es `0`: `n % 2 == 0`.',
    tests: [
      { id: 't1', argsJson: '[4]', expectedJson: 'true' },
      { id: 't2', argsJson: '[7]', expectedJson: 'false' },
      { id: 't3', argsJson: '[0]', expectedJson: 'true', hidden: true },
      { id: 't4', argsJson: '[-3]', expectedJson: 'false', hidden: true },
      { id: 't5', argsJson: '[-8]', expectedJson: 'true', hidden: true },
    ],
  },
  {
    id: 'ch-05-mayor-de-dos',
    title: 'Mayor de dos números',
    topic: '1.4',
    difficulty: 'facil',
    description:
      'Escribe `mayor_de_dos(a, b)` que devuelva el mayor de los dos números (si son iguales, devuelve cualquiera de los dos).',
    functionName: 'mayor_de_dos',
    starterCode: `def mayor_de_dos(a, b):
    # Usa if / else
    pass
`,
    hint: 'Compara `if a >= b: return a` y si no `return b`.',
    tests: [
      { id: 't1', argsJson: '[10, 4]', expectedJson: '10' },
      { id: 't2', argsJson: '[-2, 5]', expectedJson: '5' },
      { id: 't3', argsJson: '[7, 7]', expectedJson: '7', hidden: true },
      { id: 't4', argsJson: '[-10, -3]', expectedJson: '-3', hidden: true },
    ],
  },
  {
    id: 'ch-06-clasificar-numero',
    title: 'Positivo, negativo o cero',
    topic: '1.4',
    difficulty: 'facil',
    description:
      'Implementa `clasificar_numero(n)` que devuelva `"positivo"` si `n > 0`, `"negativo"` si `n < 0`, o `"cero"` si `n == 0`.',
    functionName: 'clasificar_numero',
    starterCode: `def clasificar_numero(n):
    # Devuelve "positivo", "negativo" o "cero"
    pass
`,
    hint: 'Usa una estructura `if / elif / else`.',
    tests: [
      { id: 't1', argsJson: '[12]', expectedJson: '"positivo"' },
      { id: 't2', argsJson: '[-5]', expectedJson: '"negativo"' },
      { id: 't3', argsJson: '[0]', expectedJson: '"cero"' },
      { id: 't4', argsJson: '[0.1]', expectedJson: '"positivo"', hidden: true },
      { id: 't5', argsJson: '[-0.5]', expectedJson: '"negativo"', hidden: true },
    ],
  },
  {
    id: 'ch-07-calificacion-letra',
    title: 'Calificación en letra',
    topic: '1.4',
    difficulty: 'facil',
    description:
      'Crea `calificacion_letra(puntaje)` que devuelva:\n- `"A"` si `puntaje >= 90`\n- `"B"` si `puntaje >= 80`\n- `"C"` si `puntaje >= 70`\n- `"D"` si `puntaje >= 60`\n- `"F"` si `puntaje < 60`',
    functionName: 'calificacion_letra',
    starterCode: `def calificacion_letra(puntaje):
    # Evalúa los rangos de mayor a menor
    pass
`,
    hint: 'Evalúa primero `>= 90`, luego `elif >= 80`, y así sucesivamente hasta `else: return "F"`.',
    tests: [
      { id: 't1', argsJson: '[95]', expectedJson: '"A"' },
      { id: 't2', argsJson: '[83]', expectedJson: '"B"' },
      { id: 't3', argsJson: '[70]', expectedJson: '"C"' },
      { id: 't4', argsJson: '[62]', expectedJson: '"D"', hidden: true },
      { id: 't5', argsJson: '[40]', expectedJson: '"F"', hidden: true },
    ],
  },
  {
    id: 'ch-08-es-bisiesto',
    title: 'Año bisiesto',
    topic: '1.4',
    difficulty: 'intermedio',
    description:
      'Escribe `es_bisiesto(anio)` que devuelva `True` si el año es bisiesto y `False` en caso contrario. Un año es bisiesto si es divisible entre `4` y (no es divisible entre `100` o es divisible entre `400`).',
    functionName: 'es_bisiesto',
    starterCode: `def es_bisiesto(anio):
    # Combina %, ==, !=, and, or
    pass
`,
    hint: 'Usa `return (anio % 4 == 0 and anio % 100 != 0) or (anio % 400 == 0)`.',
    tests: [
      { id: 't1', argsJson: '[2024]', expectedJson: 'true' },
      { id: 't2', argsJson: '[2023]', expectedJson: 'false' },
      { id: 't3', argsJson: '[1900]', expectedJson: 'false' },
      { id: 't4', argsJson: '[2000]', expectedJson: 'true', hidden: true },
      { id: 't5', argsJson: '[2100]', expectedJson: 'false', hidden: true },
    ],
  },
  {
    id: 'ch-09-suma-hasta-n',
    title: 'Suma de 1 hasta N',
    topic: '1.5',
    difficulty: 'facil',
    description:
      'Implementa `suma_hasta(n)` que devuelva la suma de todos los enteros desde `1` hasta `n` inclusive (si `n <= 0`, devuelve `0`).',
    functionName: 'suma_hasta',
    starterCode: `def suma_hasta(n):
    total = 0
    # Usa un bucle for con range()
    return total
`,
    hint: 'Recorre `for i in range(1, n + 1):` y acumula `total = total + i`.',
    tests: [
      { id: 't1', argsJson: '[5]', expectedJson: '15' },
      { id: 't2', argsJson: '[1]', expectedJson: '1' },
      { id: 't3', argsJson: '[0]', expectedJson: '0' },
      { id: 't4', argsJson: '[10]', expectedJson: '55', hidden: true },
      { id: 't5', argsJson: '[100]', expectedJson: '5050', hidden: true },
    ],
  },
  {
    id: 'ch-10-factorial',
    title: 'Factorial de un número',
    topic: '1.5',
    difficulty: 'intermedio',
    description:
      'Escribe `factorial(n)` que devuelva `n!` (el producto `1 * 2 * ... * n`). Por definición `factorial(0)` es `1`.',
    functionName: 'factorial',
    starterCode: `def factorial(n):
    resultado = 1
    # Multiplica desde 1 hasta n
    return resultado
`,
    hint: 'Usa `for i in range(1, n + 1): resultado = resultado * i`.',
    tests: [
      { id: 't1', argsJson: '[0]', expectedJson: '1' },
      { id: 't2', argsJson: '[1]', expectedJson: '1' },
      { id: 't3', argsJson: '[5]', expectedJson: '120' },
      { id: 't4', argsJson: '[6]', expectedJson: '720', hidden: true },
      { id: 't5', argsJson: '[8]', expectedJson: '40320', hidden: true },
    ],
  },
  {
    id: 'ch-11-contar-vocales',
    title: 'Contar vocales',
    topic: '1.5',
    difficulty: 'intermedio',
    description:
      'Implementa `contar_vocales(texto)` que devuelva cuántas vocales (`a`, `e`, `i`, `o`, `u`, mayúsculas o minúsculas, sin acento) contiene `texto`.',
    functionName: 'contar_vocales',
    starterCode: `def contar_vocales(texto):
    contador = 0
    # Recorre cada letra del texto
    return contador
`,
    hint: 'Puedes recorrer `for letra in texto:` y revisar `if letra in "aeiouAEIOU":`.',
    tests: [
      { id: 't1', argsJson: '["hola"]', expectedJson: '2' },
      { id: 't2', argsJson: '["Python"]', expectedJson: '1' },
      { id: 't3', argsJson: '["AEIOU"]', expectedJson: '5' },
      { id: 't4', argsJson: '["xyz"]', expectedJson: '0', hidden: true },
      { id: 't5', argsJson: '[""]', expectedJson: '0', hidden: true },
    ],
  },
  {
    id: 'ch-12-primer-negativo',
    title: 'Buscar el primer negativo',
    topic: '1.5',
    difficulty: 'intermedio',
    description:
      'Implementa `primer_negativo(numeros)` que recorra la lista y devuelva el primer número menor que `0` que encuentre (usa `break` o `return`). Si no hay ninguno, devuelve `None`.',
    functionName: 'primer_negativo',
    starterCode: `def primer_negativo(numeros):
    encontrado = None
    # Recorre la lista y detente al encontrar un número < 0
    return encontrado
`,
    hint: 'Si `n < 0`, guarda `encontrado = n` y ejecuta `break`.',
    tests: [
      { id: 't1', argsJson: '[[4, 2, -3, -7]]', expectedJson: '-3' },
      { id: 't2', argsJson: '[[1, 2, 3]]', expectedJson: 'null' },
      { id: 't3', argsJson: '[[-5, 10]]', expectedJson: '-5' },
      { id: 't4', argsJson: '[[0, 0, -1, 5]]', expectedJson: '-1', hidden: true },
      { id: 't5', argsJson: '[[]]', expectedJson: 'null', hidden: true },
    ],
  },
  {
    id: 'ch-13-invertir-texto',
    title: 'Invertir una cadena',
    topic: '1.5',
    difficulty: 'intermedio',
    description:
      'Crea `invertir_texto(texto)` que devuelva la cadena escrita al revés (por ejemplo, `"hola"` → `"aloh"`).',
    functionName: 'invertir_texto',
    starterCode: `def invertir_texto(texto):
    invertido = ""
    # Construye el texto al revés
    return invertido
`,
    hint: 'Dentro de `for letra in texto:`, puedes hacer `invertido = letra + invertido`.',
    tests: [
      { id: 't1', argsJson: '["hola"]', expectedJson: '"aloh"' },
      { id: 't2', argsJson: '["Python"]', expectedJson: '"nohtyP"' },
      { id: 't3', argsJson: '["a"]', expectedJson: '"a"', hidden: true },
      { id: 't4', argsJson: '[""]', expectedJson: '""', hidden: true },
    ],
  },
  {
    id: 'ch-14-maximo-lista',
    title: 'Máximo de una lista',
    topic: '1.6',
    difficulty: 'facil',
    description:
      'Implementa `maximo_lista(numeros)` que devuelva el valor más grande de una lista no vacía de números (intenta resolverlo con un bucle `for`, sin usar `max()`).',
    functionName: 'maximo_lista',
    starterCode: `def maximo_lista(numeros):
    mayor = numeros[0]
    # Compara cada elemento con mayor
    return mayor
`,
    hint: 'Para cada `n` en `numeros`, si `n > mayor`, actualiza `mayor = n`.',
    tests: [
      { id: 't1', argsJson: '[[3, 7, 2, 9, 4]]', expectedJson: '9' },
      { id: 't2', argsJson: '[[-10, -3, -20]]', expectedJson: '-3' },
      { id: 't3', argsJson: '[[42]]', expectedJson: '42', hidden: true },
      { id: 't4', argsJson: '[[5, 5, 5]]', expectedJson: '5', hidden: true },
    ],
  },
  {
    id: 'ch-15-filtrar-pares',
    title: 'Filtrar números pares',
    topic: '1.6',
    difficulty: 'facil',
    description:
      'Escribe `filtrar_pares(numeros)` que devuelva una nueva lista únicamente con los números pares, conservando su orden original.',
    functionName: 'filtrar_pares',
    starterCode: `def filtrar_pares(numeros):
    pares = []
    # Usa append() para agregar los pares
    return pares
`,
    hint: 'Recorre `numeros` y si `n % 2 == 0`, haz `pares.append(n)`.',
    tests: [
      { id: 't1', argsJson: '[[1, 2, 3, 4, 5, 6]]', expectedJson: '[2, 4, 6]' },
      { id: 't2', argsJson: '[[1, 3, 5]]', expectedJson: '[]' },
      { id: 't3', argsJson: '[[0, -2, 7, 8]]', expectedJson: '[0, -2, 8]', hidden: true },
      { id: 't4', argsJson: '[[]]', expectedJson: '[]', hidden: true },
    ],
  },
  {
    id: 'ch-16-promedio-lista',
    title: 'Promedio de una lista',
    topic: '1.6',
    difficulty: 'facil',
    description:
      'Implementa `promedio(numeros)` que devuelva el promedio aritmético de una lista de números. Si la lista está vacía, devuelve `0`.',
    functionName: 'promedio',
    starterCode: `def promedio(numeros):
    # Recuerda manejar la lista vacía para evitar ZeroDivisionError
    pass
`,
    hint: 'Primero revisa `if len(numeros) == 0: return 0`. Luego suma los elementos y divide entre `len(numeros)`.',
    tests: [
      { id: 't1', argsJson: '[[10, 20, 30]]', expectedJson: '20.0', floatTolerance: 1e-6 },
      { id: 't2', argsJson: '[[80, 90, 100, 70]]', expectedJson: '85.0', floatTolerance: 1e-6 },
      { id: 't3', argsJson: '[[]]', expectedJson: '0' },
      { id: 't4', argsJson: '[[5, 6]]', expectedJson: '5.5', floatTolerance: 1e-6, hidden: true },
    ],
  },
  {
    id: 'ch-17-eliminar-duplicados',
    title: 'Eliminar duplicados sin perder orden',
    topic: '1.6',
    difficulty: 'intermedio',
    description:
      'Crea `sin_duplicados(lista)` que devuelva una nueva lista sin elementos repetidos, manteniendo el orden de la primera aparición de cada elemento.',
    functionName: 'sin_duplicados',
    starterCode: `def sin_duplicados(lista):
    resultado = []
    # Agrega el elemento solo si no está ya en resultado
    return resultado
`,
    hint: 'Usa `if item not in resultado: resultado.append(item)`.',
    tests: [
      { id: 't1', argsJson: '[[1, 2, 2, 3, 1, 4]]', expectedJson: '[1, 2, 3, 4]' },
      { id: 't2', argsJson: '[["a", "b", "a", "c"]]', expectedJson: '["a", "b", "c"]' },
      { id: 't3', argsJson: '[[]]', expectedJson: '[]', hidden: true },
      { id: 't4', argsJson: '[[5, 5, 5]]', expectedJson: '[5]', hidden: true },
    ],
  },
  {
    id: 'ch-18-contar-frecuencias',
    title: 'Frecuencia de elementos',
    topic: '1.6',
    difficulty: 'intermedio',
    description:
      'Implementa `contar_frecuencias(elementos)` que devuelva un diccionario donde cada clave sea un elemento de la lista y su valor sea cuántas veces aparece.',
    functionName: 'contar_frecuencias',
    starterCode: `def contar_frecuencias(elementos):
    conteo = {}
    # Suma 1 por cada aparición de cada elemento
    return conteo
`,
    hint: 'Puedes usar `conteo[item] = conteo.get(item, 0) + 1`.',
    tests: [
      {
        id: 't1',
        argsJson: '[["a", "b", "a", "c", "b", "a"]]',
        expectedJson: '{"a": 3, "b": 2, "c": 1}',
      },
      {
        id: 't2',
        argsJson: '[[]]',
        expectedJson: '{}',
      },
      {
        id: 't3',
        argsJson: '[["x", "x"]]',
        expectedJson: '{"x": 2}',
        hidden: true,
      },
      {
        id: 't4',
        argsJson: '[["rojo", "azul", "rojo"]]',
        expectedJson: '{"rojo": 2, "azul": 1}',
        hidden: true,
      },
    ],
  },
  {
    id: 'ch-19-hipotenusa',
    title: 'Hipotenusa con math',
    topic: '1.10',
    difficulty: 'facil',
    description:
      'Importa el módulo `math` y escribe `hipotenusa(a, b)` que devuelva la longitud de la hipotenusa de un triángulo rectángulo con catetos `a` y `b`.',
    functionName: 'hipotenusa',
    starterCode: `import math

def hipotenusa(a, b):
    # Calcula sqrt(a**2 + b**2)
    pass
`,
    hint: 'Puedes devolver `math.sqrt(a ** 2 + b ** 2)` (o `math.hypot(a, b)`).',
    tests: [
      { id: 't1', argsJson: '[3, 4]', expectedJson: '5.0', floatTolerance: 1e-6 },
      { id: 't2', argsJson: '[5, 12]', expectedJson: '13.0', floatTolerance: 1e-6 },
      { id: 't3', argsJson: '[0, 0]', expectedJson: '0.0', floatTolerance: 1e-6, hidden: true },
      { id: 't4', argsJson: '[1, 1]', expectedJson: '1.41421356', floatTolerance: 1e-5, hidden: true },
    ],
  },
  {
    id: 'ch-20-es-primo',
    title: 'Número primo',
    topic: '1.10',
    difficulty: 'reto',
    description:
      'Implementa `es_primo(n)` que devuelva `True` si el entero `n` es un número primo (mayor que `1` y divisible solo entre `1` y sí mismo) y `False` en caso contrario.',
    functionName: 'es_primo',
    starterCode: `import math

def es_primo(n):
    # Los números menores que 2 no son primos
    pass
`,
    hint: 'Si `n < 2`, devuelve `False`. Luego revisa divisores `d` en `range(2, int(math.sqrt(n)) + 1)`. Si `n % d == 0`, devuelve `False`.',
    tests: [
      { id: 't1', argsJson: '[2]', expectedJson: 'true' },
      { id: 't2', argsJson: '[7]', expectedJson: 'true' },
      { id: 't3', argsJson: '[9]', expectedJson: 'false' },
      { id: 't4', argsJson: '[1]', expectedJson: 'false', hidden: true },
      { id: 't5', argsJson: '[97]', expectedJson: 'true', hidden: true },
      { id: 't6', argsJson: '[100]', expectedJson: 'false', hidden: true },
    ],
  },
  {
    id: 'ch-21-precio-iva',
    title: 'Precio con IVA redondeado',
    topic: '1.3',
    difficulty: 'facil',
    description:
      'Implementa `precio_con_iva(precio)` que sume el 16% de IVA (`precio * 1.16`) y devuelva el resultado redondeado a 2 decimales usando `round()`.',
    functionName: 'precio_con_iva',
    starterCode: `def precio_con_iva(precio):
    # Multiplica por 1.16 y redondea a 2 decimales
    pass
`,
    hint: 'Usa `return round(precio * 1.16, 2)`.',
    tests: [
      { id: 't1', argsJson: '[100]', expectedJson: '116.0', floatTolerance: 1e-6 },
      { id: 't2', argsJson: '[49.99]', expectedJson: '57.99', floatTolerance: 1e-6 },
      { id: 't3', argsJson: '[0]', expectedJson: '0.0', floatTolerance: 1e-6, hidden: true },
      { id: 't4', argsJson: '[19.95]', expectedJson: '23.14', floatTolerance: 1e-6, hidden: true },
    ],
  },
  {
    id: 'ch-22-distancia',
    title: 'Distancia entre dos números',
    topic: '1.8',
    difficulty: 'facil',
    description:
      'Crea `distancia(a, b)` que devuelva la distancia positiva entre `a` y `b` usando la función integrada `abs()`.',
    functionName: 'distancia',
    starterCode: `def distancia(a, b):
    # Usa abs()
    pass
`,
    hint: 'Solo necesitas `return abs(a - b)`.',
    tests: [
      { id: 't1', argsJson: '[10, 4]', expectedJson: '6' },
      { id: 't2', argsJson: '[3, 9]', expectedJson: '6' },
      { id: 't3', argsJson: '[-2, 5]', expectedJson: '7', hidden: true },
      { id: 't4', argsJson: '[5, 5]', expectedJson: '0', hidden: true },
    ],
  },
  {
    id: 'ch-23-amplitud',
    title: 'Rango o amplitud de una lista',
    topic: '1.8',
    difficulty: 'facil',
    description:
      'Implementa `amplitud(numeros)` que devuelva la diferencia entre el valor máximo y el mínimo de la lista usando `max()` y `min()`. Si la lista está vacía, devuelve `0`.',
    functionName: 'amplitud',
    starterCode: `def amplitud(numeros):
    # Si la lista está vacía, devuelve 0
    pass
`,
    hint: 'Revisa `if len(numeros) == 0: return 0`, luego `return max(numeros) - min(numeros)`.',
    tests: [
      { id: 't1', argsJson: '[[3, 7, 2, 9]]', expectedJson: '7' },
      { id: 't2', argsJson: '[[-5, 5]]', expectedJson: '10' },
      { id: 't3', argsJson: '[[]]', expectedJson: '0' },
      { id: 't4', argsJson: '[[4]]', expectedJson: '0', hidden: true },
    ],
  },
  {
    id: 'ch-24-tres-mayores',
    title: 'Los 3 números mayores',
    topic: '1.8',
    difficulty: 'intermedio',
    description:
      'Implementa `tres_mayores(numeros)` que devuelva una lista con los 3 valores más grandes ordenados de mayor a menor, sin modificar la lista original (usa `sorted()` con `reverse=True`). Si la lista tiene menos de 3 elementos, devuelve todos ordenados de mayor a menor.',
    functionName: 'tres_mayores',
    starterCode: `def tres_mayores(numeros):
    # Ordena de mayor a menor con sorted() y toma hasta los primeros 3
    pass
`,
    hint: 'Usa `ordenados = sorted(numeros, reverse=True)` y devuelve `ordenados[:3]`.',
    tests: [
      { id: 't1', argsJson: '[[3, 1, 9, 4, 7]]', expectedJson: '[9, 7, 4]' },
      { id: 't2', argsJson: '[[10, 2]]', expectedJson: '[10, 2]' },
      { id: 't3', argsJson: '[[]]', expectedJson: '[]', hidden: true },
      { id: 't4', argsJson: '[[-1, -5, -2, -3]]', expectedJson: '[-1, -2, -3]', hidden: true },
    ],
  },
];
