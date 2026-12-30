import type { CourseModule } from '../../types/course';
import { module2Flashcards } from '../practice/module2Flashcards';
import { module2QuizBank } from '../practice/module2Quiz';
import { module2Challenges } from '../practice/module2Challenges';

export const module2: CourseModule = {
  id: 'modulo-2-programacion-intermedia',
  number: 2,
  title: 'Programación intermedia',
  description:
    'Estructuras y técnicas intermedias en Python: manejo de texto, tuplas, conjuntos, desempaquetado, bucles anidados, matrices, recursividad y manejo de excepciones.',
  practice: {
    flashcards: module2Flashcards,
    quizBank: module2QuizBank,
    challenges: module2Challenges,
  },
  lessons: [
    {
      id: 'm2-manejo-texto-str',
      number: '2.1',
      title: 'Manejo de texto (str)',
      sections: [
        {
          heading: 'Indexación y rebanado (slicing)',
          paragraphs: [
            'En Python, una cadena (`str`) funciona como una secuencia ordenada de caracteres. Puedes acceder a cada carácter usando índices entre corchetes `[]` (empezando en `0` desde la izquierda o en `-1` desde la derecha) y extraer fragmentos con la sintaxis `texto[inicio:fin:paso]`.',
            'En un rebanado, `inicio` sí se incluye y `fin` no se incluye. Si omites `inicio` o `fin`, Python toma desde el comienzo o hasta el final; un paso de `-1` recorre el texto al revés.',
          ],
          codeExample: {
            title: 'Índices y slicing en cadenas',
            code: `palabra = "Python"

print(f"Primer carácter: {palabra[0]}")
print(f"Último carácter: {palabra[-1]}")
print(f"Del índice 0 al 2: {palabra[0:3]}")
print(f"Desde el índice 2: {palabra[2:]}")
print(f"Cada 2 caracteres: {palabra[::2]}")
print(f"Invertida: {palabra[::-1]}")`,
          },
          tip: 'Las cadenas son inmutables: no puedes modificar un carácter directamente con `palabra[0] = "J"` (eso produce `TypeError`). Para cambiar texto debes construir una nueva cadena.',
        },
        {
          heading: 'Limpieza y formato de cadenas',
          paragraphs: [
            'Los métodos de `str` siempre devuelven una cadena nueva sin alterar la original. Estos son los más usados para normalizar mayúsculas, quitar espacios sobrantes y reemplazar fragmentos:',
          ],
          bullets: [
            '`lower()` y `upper()`: convierten todo el texto a minúsculas o mayúsculas.',
            '`capitalize()` y `title()`: ponen en mayúscula la primera letra del texto o la inicial de cada palabra.',
            '`strip()`, `lstrip()` y `rstrip()`: eliminan espacios (u otros caracteres indicados) en ambos extremos, solo a la izquierda o solo a la derecha.',
            '`replace(viejo, nuevo)`: sustituye todas las apariciones de un texto por otro.',
          ],
          codeExample: {
            title: 'Limpiar y transformar texto',
            code: `entrada = "   hola mundo en python   "
limpia = entrada.strip()

print(f"Original: '{entrada}'")
print(f"strip(): '{limpia}'")
print(f"upper(): '{limpia.upper()}'")
print(f"title(): '{limpia.title()}'")
print(f"capitalize(): '{limpia.capitalize()}'")
print(f"replace(): '{limpia.replace('python', 'CUCEI')}'")`,
          },
        },
        {
          heading: 'Dividir y unir texto (split y join)',
          paragraphs: [
            'Cuando recibes datos en una sola línea (por ejemplo desde un archivo CSV o un `input()`), `split()` separa la cadena en una lista. La operación inversa es `separador.join(lista)`, que une una lista de cadenas usando el texto separador.',
          ],
          codeExample: {
            title: 'Separar con split() y unir con join()',
            code: `linea = "agua,etanol,metanol,acetona"
compuestos = linea.split(",")
print(f"Lista: {compuestos}")

# Unir con otro separador
print(f"Con ' | ': {' | '.join(compuestos)}")

# split() sin argumentos separa por espacios en blanco
frase = "Python   es   muy   útil"
palabras = frase.split()
print(f"Palabras: {palabras}")
print(f"Frase limpia: {' '.join(palabras)}")`,
          },
        },
        {
          heading: 'Buscar y validar contenido',
          paragraphs: [
            'Antes de procesar o convertir un texto, suele ser muy útil comprobar si contiene una subcadena, contar apariciones o validar qué tipo de caracteres incluye:',
          ],
          bullets: [
            '`in` y `not in`: verifican si una subcadena aparece o no dentro del texto.',
            '`find(sub)`: devuelve el índice de la primera aparición o `-1` si no se encuentra.',
            '`count(sub)`: cuenta cuántas veces aparece una subcadena.',
            '`startswith(prefijo)` y `endswith(sufijo)`: comprueban cómo inicia o termina la cadena.',
            '`isdigit()`, `isalpha()` y `isalnum()`: indican si todos los caracteres son dígitos, letras o alfanuméricos.',
          ],
          codeExample: {
            title: 'Búsqueda y validación de cadenas',
            code: `correo = "estudiante@cucei.udg.mx"
print(f"¿Contiene '@'?: {'@' in correo}")
print(f"Posición de 'cucei': {correo.find('cucei')}")
print(f"Cantidad de puntos: {correo.count('.')}")
print(f"¿Empieza con 'est'?: {correo.startswith('est')}")
print(f"¿Termina con '.mx'?: {correo.endswith('.mx')}")

print(f"'1234'.isdigit(): {'1234'.isdigit()}")
print(f"'Hola'.isalpha(): {'Hola'.isalpha()}")
print(f"'H2O'.isalnum(): {'H2O'.isalnum()}")`,
          },
        },
        {
          heading: 'Caracteres especiales y texto multilínea',
          paragraphs: [
            'Las secuencias de escape comienzan con barra invertida `\\` y permiten insertar caracteres especiales como saltos de línea (`\\n`), tabulaciones (`\\t`) o comillas dentro de la misma cadena. Para textos largos de varias líneas, puedes usar comillas triples `"""..."""`.',
          ],
          codeExample: {
            title: 'Escapes y cadenas multilínea',
            code: `tabla = "Compuesto\\tFórmula\\nAgua\\t\\tH2O\\nEtanol\\t\\tC2H5OH"
print(tabla)

cita = "Ella dijo: \\"Python es claro y directo\\""
print(cita)

nota = """Resumen rápido:
- Línea 1
- Línea 2"""
print(nota)`,
          },
        },
      ],
    },
    {
      id: 'm2-tuplas-conjuntos-desempaquetado',
      number: '2.2',
      title: 'Tuplas, conjuntos y desempaquetado',
      sections: [
        {
          heading: 'Tuplas (tuple)',
          paragraphs: [
            'Una tupla es una colección ordenada e inmutable que se escribe con paréntesis `()`. Es ideal para agrupar datos fijos que no deberían cambiar durante el programa, como coordenadas, fechas o múltiples valores devueltos por una función.',
            'Puedes indexar, rebanar y medir una tupla igual que una lista, y cuenta con los métodos `count(valor)` e `index(valor)`. Para crear una tupla de un solo elemento, es obligatorio agregar una coma final: `(5,)`.',
          ],
          codeExample: {
            title: 'Crear y usar tuplas',
            code: `coordenada = (20.659, -103.325)
un_elemento = (5,)
no_es_tupla = (5)

print(f"Latitud: {coordenada[0]}, Longitud: {coordenada[1]}")
print(f"Tipo de (5,): {type(un_elemento)}")
print(f"Tipo de (5): {type(no_es_tupla)}")

def extremos(valores):
    return min(valores), max(valores)

resultado = extremos([18, 25, 12, 30])
print(f"Extremos como tupla: {resultado}")`,
          },
        },
        {
          heading: 'Desempaquetado (unpacking)',
          paragraphs: [
            'El desempaquetado permite asignar los elementos de una tupla o lista directamente a varias variables en una sola línea. También sirve para intercambiar valores sin variable auxiliar, ignorar elementos con `_`, capturar el resto con `*` y recorrer pares en un bucle `for`.',
          ],
          codeExample: {
            title: 'Formas útiles de desempaquetado',
            code: `punto = (4, 7)
x, y = punto
print(f"x={x}, y={y}")

# Intercambiar dos variables directamente
a, b = 10, 20
a, b = b, a
print(f"Tras intercambio: a={a}, b={b}")

# Ignorar un valor con _ y capturar el resto con *
datos = ("Ana", 21, 8.8, 9.5, 10.0)
nombre, _, *calificaciones = datos
print(f"{nombre}: {calificaciones}")

# Desempaquetar pares dentro de un for
materias = [("Cálculo", 92), ("Química", 95), ("Física", 88)]
for materia, nota in materias:
    print(f"{materia}: {nota}")`,
          },
        },
        {
          heading: 'Conjuntos (set)',
          paragraphs: [
            'Un conjunto (`set`) guarda elementos únicos y sin un orden fijo entre llaves `{}`. Resulta muy práctico para eliminar duplicados de una lista y para comprobar pertenencia con `in` de forma muy rápida.',
            'Puedes agregar elementos con `add()` y quitarlos con `remove()` (da `KeyError` si no existe) o `discard()` (no da error si no existe).',
          ],
          codeExample: {
            title: 'Crear conjuntos y eliminar duplicados',
            code: `muestras = ["NaCl", "H2O", "NaCl", "KCl", "H2O"]
unicos = set(muestras)
print(f"Sin duplicados: {unicos}")

vacio = set()  # {} crea un diccionario vacío, NO un conjunto
vacio.add("CO2")
vacio.add("O2")
vacio.add("CO2")  # No se duplica
vacio.discard("N2")  # No lanza error aunque no exista
print(f"Conjunto actualizado: {vacio}")
print(f"¿Está 'O2'?: {'O2' in vacio}")`,
          },
          tip: 'Cuidado: `{}` crea un diccionario vacío (`dict`), nunca un conjunto vacío. Para crear un conjunto vacío usa siempre `set()`.',
        },
        {
          heading: 'Operaciones de conjuntos',
          paragraphs: [
            'Los conjuntos permiten realizar operaciones matemáticas directamente mediante operadores o métodos equivalentes:',
          ],
          bullets: [
            'Unión (`A | B` o `A.union(B)`): elementos que están en `A`, en `B` o en ambos.',
            'Intersección (`A & B` o `A.intersection(B)`): elementos comunes a `A` y `B`.',
            'Diferencia (`A - B` o `A.difference(B)`): elementos que están en `A` pero no en `B`.',
            'Diferencia simétrica (`A ^ B` o `A.symmetric_difference(B)`): elementos que están en uno solo de los dos conjuntos.',
            'Comparaciones: `issubset()`, `issuperset()` e `isdisjoint()`.',
          ],
          codeExample: {
            title: 'Operaciones matemáticas con sets',
            code: `grupo_a = {"Ana", "Luis", "Sofía", "Diego"}
grupo_b = {"Sofía", "Diego", "Elena", "Mateo"}

print(f"Unión: {grupo_a | grupo_b}")
print(f"Intersección: {grupo_a & grupo_b}")
print(f"Solo en A: {grupo_a - grupo_b}")
print(f"Solo en uno de los dos: {grupo_a ^ grupo_b}")

sub = {"Ana"}
otro = {"Pedro"}
print(f"¿{sub} es subconjunto de A?: {sub.issubset(grupo_a)}")
print(f"¿A y {otro} son disjuntos?: {grupo_a.isdisjoint(otro)}")`,
          },
          tip: 'Resumen rápido de colecciones: `list` (ordenada y modificable), `tuple` (ordenada e inmutable), `set` (sin duplicados y sin orden) y `dict` (pares `clave: valor`).',
        },
      ],
    },
    {
      id: 'm2-bucles-anidados-matrices',
      number: '2.3',
      title: 'Bucles anidados y matrices',
      sections: [
        {
          heading: 'Bucles anidados',
          paragraphs: [
            'Un bucle anidado es un bucle escrito dentro de otro. En cada iteración del bucle externo, el bucle interno se ejecuta por completo de principio a fin. Es una técnica habitual para generar combinaciones, pares de coordenadas o tablas.',
          ],
          codeExample: {
            title: 'Tabla de multiplicar con bucles anidados',
            code: `for fila in range(1, 4):
    linea = ""
    for col in range(1, 4):
        linea += f"{fila * col:3d}"
    print(f"Tabla del {fila}: {linea}")`,
          },
          tip: 'Usa nombres distintos para cada variable de control (como `fila` y `col`, o `i` y `j`) para evitar que el bucle interno sobrescriba el contador del bucle externo.',
        },
        {
          heading: 'Matrices como listas de listas',
          paragraphs: [
            'En Python básico, una matriz (tabla de filas y columnas) se representa como una lista donde cada elemento es otra lista que representa una fila. Para acceder o modificar una celda usas dos índices: `matriz[fila][columna]`.',
          ],
          codeExample: {
            title: 'Crear, consultar y modificar una matriz',
            code: `matriz = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]

filas = len(matriz)
cols = len(matriz[0])
print(f"Dimensiones: {filas} x {cols}")
print(f"Elemento en fila 1, col 2: {matriz[1][2]}")

matriz[0][0] = 99
print(f"Primera fila modificada: {matriz[0]}")`,
          },
        },
        {
          heading: 'Recorrer y procesar matrices',
          paragraphs: [
            'Puedes recorrer una matriz directamente por sus filas y elementos cuando solo necesitas leer valores, o usar índices con `range(len(...))` cuando requieres conocer la posición `(i, j)` —por ejemplo, para extraer la diagonal principal donde `i == j`.',
          ],
          codeExample: {
            title: 'Sumar filas, total y diagonal principal',
            code: `matriz = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90],
]

total = 0
for idx, fila in enumerate(matriz):
    suma_fila = sum(fila)
    total += suma_fila
    print(f"Suma fila {idx}: {suma_fila}")
print(f"Suma total: {total}")

diagonal = []
for i in range(len(matriz)):
    diagonal.append(matriz[i][i])
print(f"Diagonal principal: {diagonal}")`,
          },
        },
        {
          heading: 'Crear matrices dinámicamente (y evitar filas repetidas)',
          paragraphs: [
            'Un error clásico al inicializar matrices de ceros es escribir `[[0] * 3] * 3`. Aunque se vea correcto al imprimir, las tres filas apuntan a la misma lista en memoria: modificar una celda altera las tres filas al mismo tiempo.',
            'Para crear filas independientes, usa un bucle o una comprensión de listas anidada.',
          ],
          codeExample: {
            title: 'Forma incorrecta vs. forma correcta',
            code: `# INCORRECTO: todas las filas comparten la misma referencia
mala = [[0] * 3] * 3
mala[0][1] = 5
print(f"Matriz mala (se alteran todas): {mala}")

# CORRECTO: cada fila es una lista independiente
buena = [[0 for _ in range(3)] for _ in range(3)]
buena[0][1] = 5
print(f"Matriz buena (solo fila 0): {buena}")`,
          },
        },
      ],
    },
    {
      id: 'm2-recursividad',
      number: '2.4',
      title: 'Recursividad',
      sections: [
        {
          heading: '¿Qué es la recursividad?',
          paragraphs: [
            'Una función es recursiva cuando se llama a sí misma para resolver una versión más pequeña del mismo problema. Toda función recursiva necesita dos partes obligatorias:',
          ],
          bullets: [
            'Caso base: la condición que detiene las llamadas y devuelve una respuesta directa.',
            'Caso recursivo: la llamada a la propia función con un argumento que se acerca cada vez más al caso base.',
          ],
          codeExample: {
            title: 'Cuenta regresiva recursiva',
            code: `def cuenta_regresiva(n):
    if n <= 0:
        print("¡Despegue!")
        return
    print(n)
    cuenta_regresiva(n - 1)

cuenta_regresiva(5)`,
          },
          tip: 'Si olvidas el caso base o no te acercas a él en cada llamada, la función se llamará sin parar hasta que Python detenga el programa con `RecursionError`.',
        },
        {
          heading: 'Ejemplos clásicos: factorial y suma de una lista',
          paragraphs: [
            'El factorial de `n` se define de forma natural como `n * factorial(n - 1)` con caso base `0! = 1` y `1! = 1`. De manera similar, la suma de una lista equivale al primer elemento más la suma del resto (`numeros[1:]`).',
          ],
          codeExample: {
            title: 'Factorial y suma recursiva',
            code: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

def sumar_lista(numeros):
    if not numeros:
        return 0
    return numeros[0] + sumar_lista(numeros[1:])

print(f"5! = {factorial(5)}")
print(f"Suma: {sumar_lista([4, 7, 2, 9])}")`,
          },
        },
        {
          heading: 'Fibonacci y memoización básica',
          paragraphs: [
            'La sucesión de Fibonacci se define como `fib(n) = fib(n - 1) + fib(n - 2)`. Sin embargo, una recursión simple recalcula los mismos valores decenas o miles de veces.',
            'Guardar resultados ya calculados en un diccionario (`memo`) —técnica llamada memoización— vuelve el algoritmo instantáneo incluso para valores grandes.',
          ],
          codeExample: {
            title: 'Fibonacci con diccionario memo',
            code: `def fibonacci(n, memo=None):
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo)
    return memo[n]

for k in range(10):
    print(f"fib({k}) = {fibonacci(k)}")

print(f"fib(35) = {fibonacci(35)}")`,
          },
        },
        {
          heading: 'Recursividad frente a bucles',
          paragraphs: [
            'Para tareas lineales simples (como contar o sumar una lista plana), un bucle `for` o `while` suele ser más rápido y no tiene límite de llamadas en pila. La recursividad brilla cuando trabajas con datos anidados o jerárquicos de profundidad desconocida, como listas dentro de listas.',
          ],
          codeExample: {
            title: 'Aplanar listas anidadas con recursividad',
            code: `def aplanar(datos):
    resultado = []
    for elemento in datos:
        if isinstance(elemento, list):
            resultado.extend(aplanar(elemento))
        else:
            resultado.append(elemento)
    return resultado

anidada = [1, [2, 3], [4, [5, 6]], 7]
print(f"Original: {anidada}")
print(f"Aplanada: {aplanar(anidada)}")`,
          },
        },
      ],
    },
    {
      id: 'm2-manejo-excepciones',
      number: '2.5',
      title: 'Manejo de excepciones',
      sections: [
        {
          heading: 'Capturar errores con try y except',
          paragraphs: [
            'En la lección 1.9 viste los errores más comunes (`ValueError`, `ZeroDivisionError`, `IndexError`, etc.). Con un bloque `try` / `except` puedes atrapar esos errores mientras el programa se ejecuta y responder de forma controlada sin que el programa se cierre de golpe.',
          ],
          codeExample: {
            title: 'Evitar que un ValueError detenga el programa',
            code: `texto = "abc"
try:
    numero = int(texto)
    print(f"Número válido: {numero}")
except ValueError:
    print(f"No se pudo convertir '{texto}' a entero.")

print("El programa continúa normalmente.")`,
          },
        },
        {
          heading: 'Múltiples except y detalles del error (as)',
          paragraphs: [
            'Puedes encadenar varios bloques `except` para dar una respuesta distinta a cada tipo de error, agrupar varios tipos en una tupla `except (TipoA, TipoB):`, o guardar el objeto de error con `as error` para inspeccionar el mensaje exacto.',
          ],
          codeExample: {
            title: 'Distinguir tipos de excepción',
            code: `def dividir_texto(a_txt, b_txt):
    try:
        return float(a_txt) / float(b_txt)
    except ValueError as error:
        print(f"Entrada no numérica: {error}")
    except ZeroDivisionError:
        print("No se puede dividir entre cero.")
    except (TypeError, KeyError) as error:
        print(f"Otro error previsto: {error}")
    return None

print(dividir_texto("10", "2"))
print(dividir_texto("10", "0"))
print(dividir_texto("diez", "2"))`,
          },
          tip: 'Evita usar un `except:` vacío sin especificar el tipo de excepción: oculta errores inesperados y vuelve mucho más difícil depurar el código.',
        },
        {
          heading: 'Estructura completa: else y finally',
          paragraphs: [
            'Además de `try` y `except`, Python ofrece dos bloques opcionales muy claros:',
          ],
          bullets: [
            '`else`: se ejecuta únicamente si el bloque `try` terminó sin lanzar ninguna excepción.',
            '`finally`: se ejecuta siempre, haya habido error o no (útil para cerrar recursos o imprimir un cierre).',
          ],
          codeExample: {
            title: 'Flujo try / except / else / finally',
            code: `def probar_division(a, b):
    print(f"--- Probando {a} / {b} ---")
    try:
        resultado = a / b
    except ZeroDivisionError:
        print("except: error de división entre cero")
    else:
        print(f"else: resultado = {resultado}")
    finally:
        print("finally: operación finalizada")

probar_division(10, 4)
probar_division(10, 0)`,
          },
        },
        {
          heading: 'Lanzar excepciones con raise',
          paragraphs: [
            'Con la palabra clave `raise` puedes generar una excepción de forma intencional cuando una función recibe datos que rompen las reglas de tu problema (por ejemplo, una temperatura o una masa negativa). Así separas la validación de la lógica que muestra mensajes al usuario.',
          ],
          codeExample: {
            title: 'Validar reglas con raise ValueError',
            code: `def calcular_densidad(masa, volumen):
    if masa < 0:
        raise ValueError("La masa no puede ser negativa.")
    if volumen <= 0:
        raise ValueError("El volumen debe ser mayor que cero.")
    return masa / volumen

for m, v in [(50, 25), (50, 0), (-5, 10)]:
    try:
        print(f"Densidad ({m}, {v}) = {calcular_densidad(m, v)}")
    except ValueError as err:
        print(f"Error de validación: {err}")`,
          },
        },
        {
          heading: 'Validar entradas del usuario con while y try/except',
          paragraphs: [
            'Una de las combinaciones más prácticas en programas interactivos es unir `while True:`, `input()`, `try` / `except ValueError` y `break` para seguir pidiendo un dato hasta que el usuario escriba un número válido.',
          ],
          codeExample: {
            title: 'Pedir un número válido al usuario',
            code: `def pedir_float(mensaje):
    while True:
        try:
            return float(input(mensaje))
        except ValueError:
            print("Entrada inválida. Escribe un número (por ejemplo, 3.5).")

temperatura = pedir_float("Ingresa la temperatura en °C: ")
print(f"Temperatura registrada: {temperatura} °C")`,
          },
        },
      ],
    },
    {
      id: 'm2-comprensiones',
      number: '2.6',
      title: 'Comprensión de listas, diccionarios y conjuntos',
      sections: [
        {
          heading: 'Comprensión de listas (list comprehension)',
          paragraphs: [
            'Una comprensión de listas permite construir una lista nueva a partir de otra secuencia en una sola línea clara y concisa. La sintaxis básica es `[expresion for elemento in iterable]`.',
          ],
          codeExample: {
            title: 'Bucle tradicional vs. comprensión de listas',
            code: `numeros = [1, 2, 3, 4, 5]

# Forma tradicional
cuadrados_bucle = []
for n in numeros:
    cuadrados_bucle.append(n ** 2)

# Forma compacta (list comprehension)
cuadrados = [n ** 2 for n in numeros]

print(f"Con bucle: {cuadrados_bucle}")
print(f"Con comprensión: {cuadrados}")`,
          },
        },
        {
          heading: 'Filtrado y condicionales en comprensiones',
          paragraphs: [
            'Puedes agregar un `if` al final para filtrar qué elementos entran en la lista, o colocar una expresión condicional `valor_si if condicion else valor_no` al inicio para transformar todos los elementos según una regla.',
          ],
          codeExample: {
            title: 'Filtrar y clasificar con condicionales',
            code: `lecturas = [12, -3, 25, 0, 18, -7, 30]

# Solo valores positivos (if al final)
positivas = [x for x in lecturas if x > 0]
print(f"Positivas: {positivas}")

# Clasificar todos (if / else al inicio)
etiquetas = ["alto" if x >= 20 else "bajo" for x in positivas]
print(f"Etiquetas: {etiquetas}")`,
          },
        },
        {
          heading: 'Comprensión de diccionarios y conjuntos',
          paragraphs: [
            'La misma idea funciona con llaves `{}` para crear diccionarios (`{clave: valor for ...}`) y conjuntos sin duplicados (`{expresion for ...}`).',
          ],
          codeExample: {
            title: 'Crear dict y set con comprensiones',
            code: `compuestos = ["agua", "etanol", "metanol", "agua"]

longitudes = {c: len(c) for c in compuestos}
iniciales = {c[0].upper() for c in compuestos}

print(f"Diccionario de longitudes: {longitudes}")
print(f"Conjunto de iniciales: {iniciales}")

# Convertir temperaturas de °C a K en un diccionario
temp_c = {"A": 20, "B": 35, "C": 100}
temp_k = {k: round(v + 273.15, 2) for k, v in temp_c.items()}
print(f"Temperaturas en K: {temp_k}")`,
          },
          tip: 'Si una comprensión tiene varios `for` o condiciones largas y cuesta leerla de un vistazo, prefiere un bucle `for` normal: la claridad siempre vale más que ahorrar líneas.',
        },
      ],
    },
    {
      id: 'm2-archivos-txt-csv-json',
      number: '2.7',
      title: 'Lectura y escritura de archivos',
      sections: [
        {
          heading: 'Abrir y cerrar archivos de texto con with open()',
          paragraphs: [
            'La forma segura de trabajar con archivos es usar `with open(ruta, modo, encoding="utf-8") as f:`. El bloque `with` garantiza que el archivo se cierre automáticamente al terminar, incluso si ocurre un error.',
          ],
          bullets: [
            '`"w"` (write): crea el archivo o sobrescribe su contenido si ya existe.',
            '`"a"` (append): añade texto al final sin borrar lo existente.',
            '`"r"` (read): abre el archivo solo para lectura.',
          ],
          codeExample: {
            title: 'Escribir, añadir y leer un archivo .txt',
            code: `with open("notas.txt", "w", encoding="utf-8") as archivo:
    archivo.write("Línea 1: Inicio del registro\\n")
    archivo.write("Línea 2: Temperatura estable\\n")

with open("notas.txt", "a", encoding="utf-8") as archivo:
    archivo.write("Línea 3: Fin del registro\\n")

with open("notas.txt", "r", encoding="utf-8") as archivo:
    for numero, linea in enumerate(archivo, start=1):
        print(f"{numero}: {linea.strip()}")`,
          },
          tip: 'En Práctica libre, cualquier archivo que crees con `open(..., "w")` aparecerá automáticamente en el explorador de la izquierda y podrás abrirlo o descargarlo.',
        },
        {
          heading: 'Archivos CSV con el módulo csv',
          paragraphs: [
            'Los archivos CSV (valores separados por comas) son muy comunes para exportar tablas de laboratorio o de Excel. El módulo estándar `csv` facilita escribir filas con `csv.writer` y leerlas como diccionarios usando `csv.DictReader`.',
          ],
          codeExample: {
            title: 'Escribir y leer datos.csv',
            code: `import csv

filas = [
    ["Muestra", "Temp_C", "pH"],
    ["M1", 22.5, 6.8],
    ["M2", 25.0, 7.2],
    ["M3", 28.4, 5.9],
]

with open("datos.csv", "w", newline="", encoding="utf-8") as f:
    escritor = csv.writer(f)
    escritor.writerows(filas)

with open("datos.csv", "r", newline="", encoding="utf-8") as f:
    lector = csv.DictReader(f)
    for fila in lector:
        print(f"{fila['Muestra']} -> {fila['Temp_C']} °C, pH {fila['pH']}")`,
          },
        },
        {
          heading: 'Guardar y leer estructuras con json',
          paragraphs: [
            'JSON es un formato ligero ideal para guardar diccionarios y listas conservando sus tipos (`str`, `int`, `float`, `bool`, `None`). El módulo `json` ofrece `json.dump()` / `json.load()` para archivos y `json.dumps()` / `json.loads()` para texto.',
          ],
          codeExample: {
            title: 'Persistir un diccionario en config.json',
            code: `import json

config = {
    "curso": "Python Básico",
    "cucei": True,
    "unidades": "SI",
    "sensores": ["T1", "P1"],
}

with open("config.json", "w", encoding="utf-8") as f:
    json.dump(config, f, indent=2, ensure_ascii=False)

with open("config.json", "r", encoding="utf-8") as f:
    cargada = json.load(f)

print(f"Curso: {cargada['curso']} | Sensores: {cargada['sensores']}")`,
          },
        },
      ],
    },
    {
      id: 'm2-funciones-intermedias',
      number: '2.8',
      title: 'Funciones intermedias (alcance, *args, **kwargs y lambda)',
      sections: [
        {
          heading: 'Alcance de variables (local y global)',
          paragraphs: [
            'Una variable creada dentro de una función es local: solo existe mientras la función se ejecuta y no altera una variable global con el mismo nombre fuera de ella. Como buena práctica, recibe los datos por parámetros y devuelve el resultado con `return` en lugar de modificar variables globales.',
          ],
          codeExample: {
            title: 'Variable local vs. variable global',
            code: `contador = 10  # Global

def probar_alcance():
    contador = 99  # Local (no modifica la global)
    print(f"Dentro de la función: {contador}")

probar_alcance()
print(f"Fuera de la función: {contador}")`,
          },
        },
        {
          heading: 'Parámetros variables (*args y **kwargs)',
          paragraphs: [
            'Cuando no sabes de antemano cuántos argumentos recibirá una función, `*args` agrupa los argumentos posicionales extra en una tupla, y `**kwargs` agrupa los argumentos con nombre en un diccionario.',
          ],
          codeExample: {
            title: 'Usar *args y **kwargs',
            code: `def promediar(*valores):
    if not valores:
        return 0
    return sum(valores) / len(valores)

def mostrar_ficha(titulo, **detalles):
    print(f"=== {titulo} ===")
    for clave, valor in detalles.items():
        print(f"- {clave}: {valor}")

print(f"Promedio: {promediar(8.5, 9.0, 7.5, 10.0):.2f}")
mostrar_ficha("Reactivo", nombre="Etanol", pureza="96%", volumen_ml=500)`,
          },
        },
        {
          heading: 'Funciones anónimas (lambda)',
          paragraphs: [
            'Una función `lambda` es una función corta de una sola expresión sin nombre formal: `lambda parametros: expresion`. Se usa con frecuencia junto a `sorted()`, `min()`, `max()`, `map()` y `filter()`.',
          ],
          codeExample: {
            title: 'Ordenar y filtrar con lambda',
            code: `reactivos = [
    {"nombre": "Etanol", "ebullicion_c": 78.4},
    {"nombre": "Agua", "ebullicion_c": 100.0},
    {"nombre": "Acetona", "ebullicion_c": 56.0},
]

ordenados = sorted(reactivos, key=lambda r: r["ebullicion_c"])
for r in ordenados:
    print(f"{r['nombre']}: {r['ebullicion_c']} °C")

numeros = [1, 2, 3, 4, 5, 6]
pares = list(filter(lambda x: x % 2 == 0, numeros))
dobles = list(map(lambda x: x * 2, pares))
print(f"Pares: {pares} | Dobles: {dobles}")`,
          },
          tip: 'Usa `lambda` solo para reglas muy breves de una línea. Si necesitas condicionales complejos o varias operaciones, define una función normal con `def`.',
        },
      ],
    },
  ],
};
