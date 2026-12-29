import type { CourseModule } from '../../types/course';
import { module1Flashcards } from '../practice/module1Flashcards';
import { module1QuizBank } from '../practice/module1Quiz';
import { module1Challenges } from '../practice/module1Challenges';

export const module1: CourseModule = {
  id: 'modulo-1-primeros-pasos',
  number: 1,
  title: 'Primeros pasos en Python',
  description:
    'Introducción general a qué es la programación, cómo funciona un algoritmo y por qué Python es un excelente lenguaje para comenzar.',
  lessons: [
    {
      id: 'm1-que-es-programacion',
      number: '1.1',
      title: '¿Qué es la programación?',
      sections: [
        {
          paragraphs: [
            'Programar consiste en escribir una secuencia de instrucciones exactas y ordenadas para que una computadora resuelva un problema o automatice una tarea. Las computadoras son extraordinariamente rápidas, pero no adivinan intenciones: ejecutan literalmente lo que les indicamos.',
            'En la vida diaria ya sigues ideas muy parecidas. Por ejemplo, una receta de cocina o las indicaciones para llegar a un lugar te dicen paso a paso qué hacer y en qué orden. Si omites un paso o lo cambias de lugar, el resultado puede cambiar por completo.',
          ],
          bullets: [
            'Paso 1: Poner agua a calentar en una taza.',
            'Paso 2: Agregar el café o el té.',
            'Paso 3: Endulzar al gusto.',
            'Paso 4: Mezclar antes de servir.',
          ],
          tip: 'A un conjunto finito de pasos ordenados y sin ambigüedad para resolver un problema se le llama algoritmo. Programar es traducir ese algoritmo a un idioma que la computadora entienda.',
        },
        {
          heading: 'Entrada, proceso y salida',
          paragraphs: [
            'Casi cualquier programa, desde una calculadora sencilla hasta una aplicación completa, sigue el mismo esquema lógico:',
          ],
          bullets: [
            'Entrada: los datos iniciales que recibe el programa.',
            'Proceso: las operaciones o reglas que transforman esos datos.',
            'Salida: el resultado que el programa muestra al usuario.',
          ],
        },
        {
          heading: '¿Qué es un lenguaje de programación y por qué Python?',
          paragraphs: [
            'En el fondo, las computadoras solo entienden señales eléctricas representadas como ceros y unos (código binario). Como escribir programas directamente así sería muy difícil para las personas, existen los lenguajes de programación: idiomas formales que sirven de puente entre el pensamiento humano y las instrucciones que ejecuta la máquina.',
            'Python es uno de los lenguajes más recomendados para aprender porque su sintaxis es limpia, fácil de leer y muy versátil que sirve para:',
          ],
          bullets: [
            'Automatizar tareas repetitivas en archivos, cálculos y reportes.',
            'Analizar grandes cantidades de datos y crear gráficas.',
            'Desarrollar páginas web, aplicaciones y herramientas educativas.',
            'Trabajar en ciencia, ingeniería e inteligencia artificial gracias a su gran ecosistema de bibliotecas.',
          ],
          tip: 'No necesitas saber matemáticas avanzadas ni tener experiencia previa: lo más importante al empezar es aprender a dividir un problema en pasos pequeños y lógicos.',
        },
      ],
    },
    {
      id: 'm1-datos-variables-io',
      number: '1.2',
      title: 'Tipos de datos, variables y primeros comandos',
      sections: [
        {
          heading: 'Tipos de datos',
          paragraphs: [
            'En Python, cada dato pertenece a un tipo que define qué es y qué operaciones se pueden hacer con él. Los cuatro tipos básicos más comunes son:',
          ],
          bullets: [
            '`int` (entero): números sin punto decimal, como `5`, `0` o `-12`.',
            '`float` (decimal): números con punto decimal, como `3.14` o `25.5`.',
            '`str` (texto o cadena): caracteres escritos entre comillas simples o dobles, como `"hola"` o `\'Python\'`.',
            '`bool` (booleano): representa un valor lógico y solo puede ser `True` (verdadero) o `False` (falso).',
          ],
        },
        {
          heading: 'Mostrar información con print()',
          paragraphs: [
            'La función `print()` sirve para mostrar texto, números o resultados en la consola. Cuando quieres imprimir un mensaje de texto, debes encerrarlo entre comillas.',
          ],
          codeExample: {
            title: 'Hola mundo',
            code: `print("hola mundo")`,
          },
        },
        {
          heading: 'Variables',
          paragraphs: [
            'Una variable es un nombre que guarda un valor en memoria para poder reutilizarlo más adelante. En Python se crea usando el signo `=`, colocando el nombre a la izquierda y el valor a la derecha.',
          ],
          codeExample: {
            title: 'Guardar e imprimir una variable',
            code: `variable = "hola mundo"
print(variable)`,
          },
        },
        {
          heading: 'Cómo nombrar variables correctamente',
          paragraphs: [
            'Python tiene reglas obligatorias para los nombres de variables (romperlas provoca un `SyntaxError`) y convenciones de estilo recomendadas para que tu código sea fácil de leer por cualquier persona.',
          ],
          bullets: [
            'Solo puedes usar letras, números y guion bajo `_` (sin espacios ni símbolos como `-`, `@`, `$` o `%`).',
            'El nombre debe comenzar con una letra o con `_`, nunca con un número (`1dato` es inválido; `dato1` es válido).',
            'No se pueden usar palabras reservadas de Python (`if`, `for`, `while`, `def`, `return`, `True`, `False`, `None`, etc.).',
            'Python distingue mayúsculas de minúsculas: `edad`, `Edad` y `EDAD` son tres variables diferentes.',
            'Convención recomendada (`snake_case`): usa minúsculas y separa las palabras con guion bajo, por ejemplo `nombre_usuario` o `precio_total`; para constantes se usan mayúsculas como `PI = 3.1416`.',
            'Evita acentos o `ñ` y usa nombres descriptivos en lugar de letras sueltas sin contexto.',
          ],
          codeExample: {
            title: 'Nombres válidos y buenas prácticas',
            code: `# Nombres válidos y descriptivos (snake_case)
nombre_usuario = "Ana"
precio_total = 150.50
dato1 = 42
PI = 3.1416  # Convención para constantes

# Mayúsculas y minúsculas crean variables distintas
edad = 20
Edad = 25
print(f"edad={edad}, Edad={Edad}")
print(f"{nombre_usuario} pagó {precio_total} (PI={PI})")

# Ejemplos INVÁLIDOS (darían SyntaxError si se quita el #):
# 1nombre = "Ana"
# mi variable = 10
# for = 5`,
          },
          tip: 'Evita usar nombres de funciones integradas de Python como `print`, `input`, `str`, `int` o `list`, ya que sobrescribirías su comportamiento original.',
        },
        {
          heading: 'Leer datos con input()',
          paragraphs: [
            'La función `input()` pausa el programa y espera a que el usuario escriba un dato en la consola y presione Enter. El texto dentro de los paréntesis es el mensaje que se muestra como indicación, y el valor ingresado siempre se guarda como texto (`str`).',
          ],
          codeExample: {
            title: 'Entrada de texto con input()',
            code: `palabra = input("introduce una palabra: ")
print(palabra)`,
          },
        },
        {
          heading: 'Sentencias f (f-strings)',
          paragraphs: [
            'Las sentencias `f` (o `f-strings`) permiten mezclar texto y variables de forma cómoda y legible. Solo debes escribir una `f` antes de las comillas y colocar el nombre de la variable entre llaves `{}`.',
          ],
          codeExample: {
            title: 'Saludo con sentencia f',
            code: `nombre = input("Introduce tu nombre: ")
print(f"Hola {nombre}")`,
          },
        },
      ],
    },
    {
      id: 'm1-operaciones-conversion',
      number: '1.3',
      title: 'Operaciones aritméticas, conversión y redondeo',
      sections: [
        {
          heading: 'Operaciones aritméticas',
          paragraphs: [
            'En Python puedes realizar operaciones matemáticas directamente con números (`int` o `float`) o con variables numéricas. Los operadores aritméticos disponibles son:',
          ],
          bullets: [
            '`+` (suma): `10 + 3` da `13`.',
            '`-` (resta): `10 - 3` da `7`.',
            '`*` (multiplicación): `10 * 3` da `30`.',
            '`/` (división): `10 / 3` da `3.3333...` (siempre devuelve `float`).',
            '`//` (división entera): `10 // 3` da `3` (descarta la parte decimal).',
            '`%` (módulo o residuo): `10 % 3` da `1` (lo que sobra de la división).',
            '`**` (potencia): `10 ** 3` da `1000`.',
          ],
          codeExample: {
            title: 'Operadores aritméticos en Python',
            code: `a = 10
b = 3

print(f"Suma: {a + b}")
print(f"Resta: {a - b}")
print(f"Multiplicación: {a * b}")
print(f"División: {a / b}")
print(f"División entera: {a // b}")
print(f"Residuo (módulo): {a % b}")
print(f"Potencia: {a ** b}")`,
          },
          tip: 'Python respeta la jerarquía de operaciones: primero paréntesis `()`, luego potencias `**`, después `*`, `/`, `//` y `%`, y al final `+` y `-`.',
        },
        {
          heading: 'Conversión de tipos (int, float y str)',
          paragraphs: [
            'Como `input()` siempre devuelve texto (`str`), si necesitas hacer cálculos con lo que escribe el usuario debes convertir el dato al tipo numérico correspondiente. También puedes convertir un número a texto cuando necesites unirlo con otras cadenas usando `+`.',
          ],
          bullets: [
            '`int(valor)`: convierte a entero (por ejemplo, `int("12")` da `12`).',
            '`float(valor)`: convierte a número decimal (por ejemplo, `float("3.5")` da `3.5`).',
            '`str(valor)`: convierte cualquier valor a texto (por ejemplo, `str(42)` da `"42"`).',
          ],
          codeExample: {
            title: 'Sumar dos números ingresados con input()',
            code: `num1 = float(input("Primer número: "))
num2 = float(input("Segundo número: "))

print(f"La suma es: {num1 + num2}")

entero = int("10")
print(f"Texto convertido a entero: {entero} ({type(entero)})")`,
          },
          tip: 'Si intentas convertir un texto que no representa un número válido (como `int("hola")`), Python mostrará un `ValueError`.',
        },
        {
          heading: 'Redondear decimales (round y :.2f)',
          paragraphs: [
            'Cuando trabajas con números `float`, es común obtener muchos decimales. Python ofrece dos formas prácticas de controlarlos según si necesitas redondear el valor numérico o solo darle formato al mostrarlo:',
          ],
          bullets: [
            '`round(numero, decimales)`: redondea el valor numérico y devuelve un número listo para seguir calculando (si omites `decimales`, redondea al entero más cercano).',
            '`f"{numero:.2f}"`: da formato de texto en una `f-string` con exactamente 2 decimales (rellenando con ceros, por ejemplo `3.5` se muestra como `3.50`). Puedes cambiar `2` por la cantidad de decimales que necesites (`:.1f`, `:.3f`, etc.).',
          ],
          codeExample: {
            title: 'Redondear con round() y f-strings',
            code: `precio = 10 / 3
print(f"Sin redondear: {precio}")
print(f"Con round(precio, 2): {round(precio, 2)}")
print(f"Con formato :.2f: {precio:.2f}")
print(f"Entero más cercano: {round(precio)}")

exacto = 3.5
print(f"round(3.5, 2): {round(exacto, 2)}")
print(f"Formato :.2f de 3.5: {exacto:.2f}")`,
          },
          tip: 'Usa `round()` cuando quieras guardar un número redondeado y `:.2f` cuando solo quieras presentarlo limpio en pantalla.',
        },
      ],
    },
    {
      id: 'm1-condicionales',
      number: '1.4',
      title: 'Comentarios, lógica y condicionales',
      sections: [
        {
          heading: 'Comentarios con #',
          paragraphs: [
            'Un comentario es una nota escrita para las personas que leen el código. En Python, todo lo que aparezca después del símbolo `#` en una misma línea es ignorado al ejecutar el programa.',
          ],
          codeExample: {
            title: 'Usar comentarios en Python',
            code: `# Este es un comentario de línea completa
edad = 20  # También puedes escribir un comentario al final de una línea
print(f"Edad: {edad}")`,
          },
        },
        {
          heading: 'Operadores de comparación y lógicos',
          paragraphs: [
            'Los operadores de comparación permiten evaluar la relación entre dos valores y siempre devuelven un resultado booleano (`True` o `False`). Los operadores lógicos permiten combinar varias condiciones.',
          ],
          bullets: [
            '`==` (igual a): `5 == 5` es `True`.',
            '`!=` (diferente de): `5 != 3` es `True`.',
            '`>` (mayor que): `10 > 5` es `True`.',
            '`<` (menor que): `10 < 5` es `False`.',
            '`>=` (mayor o igual que): `5 >= 5` es `True`.',
            '`<=` (menor o igual que): `4 <= 3` es `False`.',
            '`and` (y): es `True` solo si ambas condiciones se cumplen.',
            '`or` (o): es `True` si al menos una condición se cumple.',
            '`not` (negación): invierte el valor lógico (`not True` es `False`).',
          ],
          codeExample: {
            title: 'Comparaciones y operadores lógicos',
            code: `x = 10
y = 5

print(f"x == y: {x == y}")
print(f"x != y: {x != y}")
print(f"x > y: {x > y}")
print(f"x < y: {x < y}")
print(f"x >= 10: {x >= 10}")
print(f"y <= 3: {y <= 3}")
print(f"x > 5 and y < 10: {x > 5 and y < 10}")
print(f"x < 5 or y == 5: {x < 5 or y == 5}")
print(f"not (x == y): {not (x == y)}")`,
          },
          tip: 'No confundas `=` (asignar un valor a una variable) con `==` (comparar si dos valores son iguales).',
        },
        {
          heading: 'Condicionales (if, elif, else)',
          paragraphs: [
            'La sentencia `if` permite ejecutar un bloque de código solo si se cumple una condición. Puedes añadir `elif` para evaluar condiciones alternativas y `else` para lo que ocurre si ninguna se cumple.',
            'En Python es obligatorio terminar la línea con dos puntos (`:`) y mantener la sangría (indentación de 4 espacios) en las líneas que pertenecen al bloque.',
          ],
          codeExample: {
            title: 'Evaluar un número con if, elif y else',
            code: `numero = int(input("Introduce un número: "))

if numero > 0:
    print("El número es positivo")
elif numero < 0:
    print("El número es negativo")
else:
    print("El número es cero")`,
          },
        },
      ],
    },
    {
      id: 'm1-bucles',
      number: '1.5',
      title: 'Bucles',
      sections: [
        {
          heading: 'Bucles for',
          paragraphs: [
            'Un bucle `for` repite un bloque de código una vez por cada elemento de una secuencia (como una lista de valores o los caracteres de un texto).',
          ],
          codeExample: {
            title: 'Recorrer elementos con for',
            code: `for letra in "Python":
    print(letra)`,
          },
        },
        {
          heading: 'La función range()',
          paragraphs: [
            'Cuando quieres repetir una acción un número determinado de veces con un bucle `for`, se usa `range()`, que genera una secuencia de números enteros (el límite final nunca se incluye).',
          ],
          bullets: [
            '`range(fin)`: genera números desde `0` hasta `fin - 1`.',
            '`range(inicio, fin)`: genera números desde `inicio` hasta `fin - 1`.',
            '`range(inicio, fin, paso)`: avanza según el incremento `paso` indicado.',
          ],
          codeExample: {
            title: 'Usar range() en bucles for',
            code: `print("range(5):")
for i in range(5):
    print(i)

print("range(1, 6):")
for i in range(1, 6):
    print(i)

print("range(0, 10, 2):")
for i in range(0, 10, 2):
    print(i)`,
          },
        },
        {
          heading: 'Bucles while',
          paragraphs: [
            'Un bucle `while` repite un bloque de código mientras una condición siga siendo `True`. Es útil cuando no sabes exactamente cuántas veces se repetirá el proceso.',
          ],
          codeExample: {
            title: 'Contador con while',
            code: `contador = 1

while contador <= 5:
    print(f"Vuelta {contador}")
    contador = contador + 1`,
          },
          tip: 'Asegúrate de modificar dentro del bucle la variable de la condición; si nunca se vuelve `False`, crearás un bucle infinito.',
        },
        {
          heading: 'Detener bucles con break',
          paragraphs: [
            'La instrucción `break` termina inmediatamente el bucle (`for` o `while`) en el que se encuentra, sin esperar a que termine la condición o la secuencia.',
          ],
          codeExamples: [
            {
              title: 'Salir de un bucle for con break',
              code: `for numero in range(1, 11):
    if numero == 5:
        print("Se encontró el 5, deteniendo el bucle")
        break
    print(numero)`,
            },
            {
              title: 'Salir de un bucle while con break',
              code: `while True:
    texto = input("Escribe una palabra (o 'salir' para terminar): ")
    if texto == "salir":
        print("Programa finalizado")
        break
    print(f"Escribiste: {texto}")`,
            },
          ],
        },
      ],
    },
    {
      id: 'm1-listas-y-diccionarios',
      number: '1.6',
      title: 'Listas y diccionarios',
      sections: [
        {
          heading: 'Listas e índices',
          paragraphs: [
            'Una lista guarda varios valores ordenados dentro de una sola variable, encerrados entre corchetes `[]` y separados por comas. Cumple una función similar a los arreglos en otros lenguajes, aunque en Python una lista puede cambiar de tamaño y contener distintos tipos de datos.',
            'Cada elemento tiene una posición llamada índice. En Python los índices siempre comienzan en `0`, y también puedes usar índices negativos para contar desde el final (`-1` es el último elemento).',
          ],
          codeExample: {
            title: 'Crear listas y acceder por índice',
            code: `frutas = ["manzana", "plátano", "naranja", "uva"]

print(frutas)
print(f"Primer elemento (índice 0): {frutas[0]}")
print(f"Tercer elemento (índice 2): {frutas[2]}")
print(f"Último elemento (índice -1): {frutas[-1]}")
print(f"Cantidad de elementos: {len(frutas)}")

# Modificar un elemento usando su índice
frutas[1] = "pera"
print(f"Lista modificada: {frutas}")`,
          },
          tip: 'Si intentas acceder a un índice que no existe (por ejemplo, `frutas[10]`), Python lanzará un `IndexError`.',
        },
        {
          heading: 'Métodos comunes de listas',
          paragraphs: [
            'Las listas tienen métodos integrados que permiten agregar, eliminar, ordenar y consultar elementos fácilmente:',
          ],
          bullets: [
            '`append(valor)`: agrega un elemento al final de la lista.',
            '`insert(indice, valor)`: inserta un elemento en la posición indicada.',
            '`remove(valor)`: elimina la primera aparición del valor indicado.',
            '`pop(indice)`: elimina y devuelve el elemento en esa posición (si omites el índice, quita el último).',
            '`sort()`: ordena la lista de menor a mayor.',
            '`valor in lista`: devuelve `True` si el elemento está presente (y `not in` si NO está). También funciona con cadenas de texto, por ejemplo `"a" in "hola"`.',
          ],
          codeExample: {
            title: 'Modificar y recorrer una lista',
            code: `numeros = [30, 10, 50]

numeros.append(20)        # Agrega al final
numeros.insert(1, 40)     # Inserta en el índice 1
print(f"Tras agregar: {numeros}")

numeros.remove(50)        # Elimina el valor 50
ultimo = numeros.pop()    # Quita y guarda el último elemento
print(f"Quitado: {ultimo}, restantes: {numeros}")

numeros.sort()            # Ordena de menor a mayor
print(f"Ordenada: {numeros}")
print(f"¿Está el 30?: {30 in numeros}")
print(f"¿NO está el 99?: {99 not in numeros}")
print(f"¿'a' está en 'hola'?: {'a' in 'hola'}")

for n in numeros:
    print(f"Valor: {n}")`,
          },
        },
        {
          heading: 'Diccionarios',
          paragraphs: [
            'Un diccionario guarda datos en pares `clave: valor` encerrados entre llaves `{}`. En lugar de usar un índice numérico, accedes a cada dato mediante su clave (por ejemplo, `"nombre"` o `"edad"`).',
            'Puedes consultar, modificar o agregar nuevas claves en cualquier momento, y eliminar una clave con `del`.',
          ],
          codeExample: {
            title: 'Crear y modificar un diccionario',
            code: `persona = {
    "nombre": "Ana",
    "edad": 20,
    "activo": True,
}

print(persona["nombre"])

# Modificar un valor existente y agregar una clave nueva
persona["edad"] = 21
persona["ciudad"] = "Guadalajara"
print(persona)

# Eliminar una clave
del persona["activo"]
print(persona)`,
          },
        },
        {
          heading: 'Métodos comunes de diccionarios',
          paragraphs: [
            'Los diccionarios incluyen métodos útiles para leer datos de forma segura, recorrer sus elementos y actualizarlos:',
          ],
          bullets: [
            '`get(clave, defecto)`: devuelve el valor de la clave o `defecto` (`None` si no se indica) sin dar error si no existe.',
            '`keys()`: devuelve todas las claves del diccionario.',
            '`values()`: devuelve todos los valores.',
            '`items()`: devuelve pares `(clave, valor)`, ideal para recorrer con un bucle `for`.',
            '`pop(clave)`: elimina la clave indicada y devuelve su valor.',
            '`update(otro_diccionario)`: agrega o actualiza varias claves a la vez.',
          ],
          codeExample: {
            title: 'Usar métodos de diccionarios',
            code: `producto = {
    "nombre": "Cuaderno",
    "precio": 45,
    "cantidad": 3,
}

print(f"Precio: {producto.get('precio')}")
print(f"Descuento: {producto.get('descuento', 0)}")

producto.update({"cantidad": 5, "disponible": True})
print(f"Claves: {list(producto.keys())}")
print(f"Valores: {list(producto.values())}")

eliminado = producto.pop("disponible")
print(f"Eliminado: {eliminado}")

for clave, valor in producto.items():
    print(f"{clave}: {valor}")`,
          },
        },
      ],
    },
    {
      id: 'm1-funciones',
      number: '1.7',
      title: 'Funciones',
      sections: [
        {
          heading: '¿Qué es una función? (def)',
          paragraphs: [
            'Una función es un bloque de código reutilizable con un nombre propio que realiza una tarea específica. Sirve para evitar repetir las mismas instrucciones y para mantener los programas ordenados.',
            'En Python se define con la palabra clave `def`, seguida del nombre, paréntesis `()` y dos puntos `:`. Para ejecutarla (llamarla), basta con escribir su nombre seguido de paréntesis.',
          ],
          codeExample: {
            title: 'Definir y llamar una función',
            code: `def saludar():
    print("Hola desde una función")

# Llamar a la función
saludar()
saludar()`,
          },
        },
        {
          heading: 'Parámetros y valores por defecto',
          paragraphs: [
            'Puedes pasar datos de entrada a una función usando parámetros dentro de los paréntesis. También es posible asignar un valor por defecto para que el parámetro sea opcional al llamarla.',
          ],
          codeExample: {
            title: 'Funciones con parámetros',
            code: `def saludar(nombre, mensaje="Hola"):
    print(f"{mensaje}, {nombre}")

saludar("Ana")
saludar("Luis", "Buenos días")`,
          },
        },
        {
          heading: 'Devolver valores con return',
          paragraphs: [
            'Mientras `print()` solo muestra un mensaje en la consola, `return` devuelve un resultado desde la función para que puedas guardarlo en una variable o usarlo en otros cálculos.',
          ],
          codeExample: {
            title: 'Retornar resultados con return',
            code: `def calcular_area(base, altura):
    return base * altura

def es_par(numero):
    return numero % 2 == 0

area = calcular_area(8, 5)
print(f"Área: {area}")
print(f"¿El 8 es par?: {es_par(8)}")
print(f"¿El 7 es par?: {es_par(7)}")`,
          },
          tip: 'Si una función no incluye `return`, Python devuelve `None` automáticamente. Además, al ejecutarse `return`, la función termina de inmediato.',
        },
      ],
    },
    {
      id: 'm1-funciones-integradas',
      number: '1.8',
      title: 'Funciones integradas útiles',
      sections: [
        {
          heading: 'Medir e inspeccionar (len y type)',
          paragraphs: [
            'Python incluye funciones integradas (*built-in*) que están siempre disponibles sin importar ninguna librería. Dos de las más usadas permiten medir el tamaño de un dato y consultar de qué tipo es:',
          ],
          bullets: [
            '`len(coleccion)`: devuelve la cantidad de elementos en una lista o diccionario, o el número de caracteres en un texto (`str`).',
            '`type(valor)`: devuelve el tipo de dato (`int`, `float`, `str`, `bool`, `list`, `dict`, etc.).',
          ],
          codeExample: {
            title: 'Usar len() y type()',
            code: `texto = "Python"
numeros = [10, 20, 30, 40]
persona = {"nombre": "Ana", "edad": 20}

print(f"Longitud de '{texto}': {len(texto)}")
print(f"Elementos en numeros: {len(numeros)}")
print(f"Claves en persona: {len(persona)}")

print(type(texto))
print(type(42))
print(type(3.14))
print(type(True))`,
          },
        },
        {
          heading: 'Cálculos rápidos (sum, min, max, abs y round)',
          paragraphs: [
            'Antes de escribir bucles manualmente para sumar o buscar extremos, Python ofrece funciones directas muy claras:',
          ],
          bullets: [
            '`sum(lista)`: suma todos los números de una lista.',
            '`min(lista)` y `max(lista)`: devuelven el valor mínimo y máximo.',
            '`abs(numero)`: devuelve el valor absoluto (sin signo negativo).',
            '`round(numero, decimales)`: redondea un decimal a la cantidad de dígitos indicada.',
          ],
          codeExample: {
            title: 'Resumir datos numéricos rápidamente',
            code: `notas = [8.5, 9.2, 6.8, 10, 7.5]

print(f"Suma: {sum(notas)}")
print(f"Mínimo: {min(notas)}")
print(f"Máximo: {max(notas)}")
print(f"Promedio redondeado: {round(sum(notas) / len(notas), 2)}")
print(f"Valor absoluto de -15: {abs(-15)}")`,
          },
        },
        {
          heading: 'Ordenar y enumerar (sorted y enumerate)',
          paragraphs: [
            'Estas dos funciones son especialmente prácticas al trabajar con listas y bucles `for`:',
          ],
          bullets: [
            '`sorted(lista)`: devuelve una nueva lista ordenada sin modificar la original (usa `reverse=True` para ordenar de mayor a menor).',
            '`enumerate(lista)`: entrega pares `(indice, valor)` al recorrer con `for`, evitando llevar un contador manual.',
          ],
          codeExample: {
            title: 'Usar sorted() y enumerate()',
            code: `valores = [40, 10, 30, 20]

ordenados = sorted(valores)
descendentes = sorted(valores, reverse=True)
print(f"Original: {valores}")
print(f"Ordenados: {ordenados}")
print(f"Descendentes: {descendentes}")

frutas = ["manzana", "pera", "uva"]
for indice, fruta in enumerate(frutas):
    print(f"{indice}: {fruta}")`,
          },
          tip: 'A diferencia de `lista.sort()` (que modifica la lista original), `sorted(lista)` la deja intacta y devuelve una copia ordenada.',
        },
      ],
    },
    {
      id: 'm1-errores-comunes',
      number: '1.9',
      title: 'Errores comunes',
      sections: [
        {
          heading: 'Cómo leer un error',
          paragraphs: [
            'Cuando algo falla, Python detiene el programa y muestra un mensaje en rojo en la consola. No es un fallo grave: es una pista para encontrar y corregir el problema rápidamente. Conviene fijarse en tres datos:',
          ],
          bullets: [
            'Número de línea (`line N`): indica dónde detectó Python el problema (a veces el error real está en la línea anterior).',
            'Tipo de error: el nombre en la última línea (por ejemplo, `SyntaxError`, `NameError` o `TypeError`).',
            'Descripción: el mensaje corto después de los dos puntos que explica qué ocurrió.',
          ],
          tip: 'Lee los mensajes de error de abajo hacia arriba: la última línea siempre muestra el tipo de error y su causa directa.',
        },
        {
          heading: 'SyntaxError e IndentationError',
          paragraphs: [
            'Son errores de escritura detectados antes de ejecutar el programa. `SyntaxError` ocurre cuando falta un símbolo obligatorio (como `:`, `)` o comillas), e `IndentationError` cuando la sangría no está alineada correctamente.',
          ],
          codeExamples: [
            {
              title: 'SyntaxError (falta :)',
              code: `x = 10
if x > 5
    print("Es mayor que 5")`,
            },
            {
              title: 'IndentationError (falta sangría)',
              code: `for i in range(3):
print(i)`,
            },
          ],
        },
        {
          heading: 'NameError y TypeError',
          paragraphs: [
            '`NameError` aparece cuando usas una variable o función que no existe o está mal escrita (recuerda que Python distingue mayúsculas de minúsculas). `TypeError` ocurre cuando intentas operar con tipos incompatibles, como sumar texto y un número.',
          ],
          codeExamples: [
            {
              title: 'NameError (variable mal escrita)',
              code: `mensaje = "Hola"
print(mensage)`,
            },
            {
              title: 'TypeError (tipos incompatibles)',
              code: `edad = "20"
print(edad + 5)`,
            },
          ],
        },
        {
          heading: 'ValueError y ZeroDivisionError',
          paragraphs: [
            '`ValueError` surge cuando el tipo de dato es válido, pero su contenido no se puede convertir (por ejemplo, pasar una palabra a `int()`). `ZeroDivisionError` ocurre al intentar dividir cualquier número entre `0`.',
          ],
          codeExamples: [
            {
              title: 'ValueError (conversión inválida)',
              code: `numero = int("hola")
print(numero)`,
            },
            {
              title: 'ZeroDivisionError (división entre cero)',
              code: `resultado = 10 / 0
print(resultado)`,
            },
          ],
        },
        {
          heading: 'IndexError y KeyError',
          paragraphs: [
            '`IndexError` pasa al pedir un índice que no existe en una lista (recuerda que el conteo empieza en `0`). `KeyError` ocurre al buscar una clave inexistente en un diccionario.',
          ],
          codeExamples: [
            {
              title: 'IndexError (índice fuera de rango)',
              code: `frutas = ["manzana", "pera", "uva"]
print(frutas[5])`,
            },
            {
              title: 'KeyError (clave inexistente)',
              code: `persona = {"nombre": "Ana", "edad": 20}
print(persona["telefono"])`,
            },
          ],
        },
      ],
    },
    {
      id: 'm1-librerias-imports',
      number: '1.10',
      title: 'Librerías e importaciones',
      sections: [
        {
          heading: '¿Qué es una librería o módulo?',
          paragraphs: [
            'En Python, un módulo es un archivo `.py` que contiene funciones, variables o herramientas listas para reutilizar. Una librería (o paquete) agrupa varios módulos relacionados.',
            'Python ya incluye una librería estándar con muchas utilidades listas para usar mediante la palabra clave `import`, sin necesidad de instalar nada.',
          ],
          codeExample: {
            title: 'Usar el módulo math',
            code: `import math

print(f"Raíz cuadrada de 16: {math.sqrt(16)}")
print(f"Valor de pi: {math.pi}")
print(f"Redondear hacia arriba 4.2: {math.ceil(4.2)}")
print(f"Redondear hacia abajo 4.8: {math.floor(4.8)}")`,
          },
        },
        {
          heading: 'Formas de importar (import, from y as)',
          paragraphs: [
            'Existen tres formas comunes de importar módulos o herramientas específicas en Python:',
          ],
          bullets: [
            '`import modulo`: importa el módulo completo y se usa con el prefijo `modulo.funcion()`.',
            '`from modulo import nombre`: importa solo la función o constante que necesitas para usarla directamente por su nombre.',
            '`import modulo as alias`: asigna un nombre corto (alias) al módulo para escribir menos.',
          ],
          codeExample: {
            title: 'Importaciones con from y as',
            code: `from math import sqrt, pi
import random as rd

print(f"Raíz de 25: {sqrt(25)}")
print(f"Pi redondeado: {pi:.2f}")

numero = rd.randint(1, 10)
opcion = rd.choice(["rojo", "verde", "azul"])
print(f"Número aleatorio: {numero}")
print(f"Color elegido: {opcion}")`,
          },
          tip: 'Evita usar `from modulo import *` en programas reales, porque puede sobrescribir nombres de variables o funciones sin que lo notes y dificulta saber de dónde viene cada herramienta.',
        },
        {
          heading: 'Más librerías incluidas en Python',
          paragraphs: [
            'Además de `math` y `random`, la librería estándar trae módulos muy útiles para cálculos básicos, fechas, texto y archivos:',
          ],
          codeExample: {
            title: 'Usar statistics y datetime',
            code: `import statistics
from datetime import date

calificaciones = [80, 90, 85, 95, 70]
print(f"Promedio: {statistics.mean(calificaciones)}")
print(f"Mediana: {statistics.median(calificaciones)}")
print(f"Fecha de hoy: {date.today()}")`,
          },
        },
        {
          heading: 'Importar tus propios archivos (.py)',
          paragraphs: [
            'Cualquier archivo `.py` que tú crees también funciona como un módulo. Por ejemplo, si tienes un archivo llamado `operaciones.py` con una función `sumar(a, b)` dentro de la misma carpeta, puedes reutilizarla desde otro archivo con `import operaciones` o `from operaciones import sumar`.',
          ],
          tip: 'El nombre del archivo que importas debe escribirse sin la extensión `.py` y no debe contener espacios ni empezar con un número.',
        },
      ],
    },
  ],
  practice: {
    flashcards: module1Flashcards,
    quizBank: module1QuizBank,
    challenges: module1Challenges,
  },
};
