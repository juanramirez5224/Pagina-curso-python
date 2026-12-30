import type { CourseModule } from '../../types/course';
import { module3Flashcards } from '../practice/module3Flashcards';
import { module3QuizBank } from '../practice/module3Quiz';
import { module3Challenges } from '../practice/module3Challenges';

export const module3: CourseModule = {
  id: 'modulo-3-poo',
  number: 3,
  title: 'Programación Orientada a Objetos',
  description:
    'Fundamentos de clases, objetos, encapsulación, herencia, polimorfismo, métodos especiales, composición, dataclasses y clases abstractas en Python.',
  practice: {
    flashcards: module3Flashcards,
    quizBank: module3QuizBank,
    challenges: module3Challenges,
  },
  lessons: [
    {
      id: 'm3-clases-objetos',
      number: '3.1',
      title: 'Clases, objetos, atributos y métodos',
      sections: [
        {
          heading: '¿Qué es una clase y qué es un objeto?',
          paragraphs: [
            'La Programación Orientada a Objetos (POO) organiza el código agrupando datos (atributos) y funciones (métodos) dentro de una misma estructura llamada objeto. Una clase (`class`) es el plano o molde que define cómo serán esos objetos, y cada objeto creado a partir de ella se llama instancia.',
            'En realidad ya usas objetos desde el Módulo 1: cuando escribes `"hola".upper()` o `lista.append(5)`, estás llamando métodos de los objetos `str` y `list`.',
          ],
        },
        {
          heading: 'El constructor __init__ y self',
          paragraphs: [
            'El método especial `__init__` se ejecuta automáticamente cada vez que creas un objeto nuevo. El primer parámetro, `self`, representa a la instancia concreta que se está creando o usando, y permite guardar sus propios datos con `self.atributo = valor`.',
          ],
          codeExample: {
            title: 'Definir una clase con atributos y métodos',
            code: `class CuentaBancaria:
    def __init__(self, titular, saldo_inicial=0.0):
        self.titular = titular
        self.saldo = saldo_inicial

    def depositar(self, monto):
        if monto > 0:
            self.saldo += monto

    def retirar(self, monto):
        if monto > self.saldo:
            print("Fondos insuficientes.")
            return False
        self.saldo -= monto
        return True

    def resumen(self):
        return f"Titular: {self.titular} | Saldo: {self.saldo:.2f}"

cuenta_ana = CuentaBancaria("Ana", 500)
cuenta_luis = CuentaBancaria("Luis")

cuenta_ana.depositar(250)
cuenta_ana.retirar(100)
cuenta_luis.depositar(300)

print(cuenta_ana.resumen())
print(cuenta_luis.resumen())`,
          },
        },
        {
          heading: 'Atributos de instancia vs. atributos de clase',
          paragraphs: [
            'Los atributos definidos con `self.` dentro de `__init__` pertenecen a cada objeto por separado. Los atributos definidos directamente en el cuerpo de la clase son compartidos por todas las instancias.',
          ],
          codeExample: {
            title: 'Atributos compartidos vs. individuales',
            code: `class Estudiante:
    institucion = "CUCEI"  # Atributo de clase (compartido)

    def __init__(self, nombre):
        self.nombre = nombre      # Atributo de instancia
        self.materias = []        # Lista independiente por objeto

ana = Estudiante("Ana")
luis = Estudiante("Luis")

ana.materias.append("Química")
luis.materias.append("Cálculo")

print(ana.nombre, ana.institucion, ana.materias)
print(luis.nombre, luis.institucion, luis.materias)`,
          },
          tip: 'Nunca pongas una lista o diccionario vacío mutable (como `materias = []`) como atributo de clase si cada objeto debe tener el suyo: todas las instancias compartirían la misma lista. Créalo siempre dentro de `__init__` con `self.materias = []`.',
        },
      ],
    },
    {
      id: 'm3-encapsulacion-propiedades',
      number: '3.2',
      title: 'Encapsulación y propiedades (@property)',
      sections: [
        {
          heading: 'Convenciones de visibilidad (_, __)',
          paragraphs: [
            'La encapsulación consiste en proteger los datos internos de un objeto para evitar que se modifiquen de forma inválida desde fuera. Python no bloquea el acceso de forma estricta como otros lenguajes, sino que usa convenciones de nombres:',
          ],
          bullets: [
            '`nombre` (público): forma parte de la interfaz normal del objeto.',
            '`_nombre` (un guion bajo): convención que indica uso interno (no modificar directamente desde fuera).',
            '`__nombre` (doble guion bajo): activa name mangling (`_Clase__nombre`) para evitar colisiones accidentales en subclases.',
          ],
          codeExample: {
            title: 'Atributos públicos, internos y con doble guion bajo',
            code: `class Sensor:
    def __init__(self, nombre, lectura):
        self.nombre = nombre
        self._ultima_lectura = lectura
        self.__clave_interna = "SEC-01"

    def mostrar_estado(self):
        return f"{self.nombre}: {self._ultima_lectura} (clave={self.__clave_interna})"

s = Sensor("Termopar A", 25.4)
print(s.mostrar_estado())
print(f"Público: {s.nombre}")`,
          },
        },
        {
          heading: 'Validar datos con @property y setters',
          paragraphs: [
            'El decorador `@property` permite exponer un método como si fuera un atributo normal de lectura, y `@nombre.setter` valida cualquier valor nuevo antes de guardarlo. Esto también facilita crear propiedades calculadas de solo lectura.',
          ],
          codeExample: {
            title: 'Propiedades validadas y calculadas',
            code: `class Temperatura:
    def __init__(self, celsius):
        self.celsius = celsius  # Llama al setter para validar

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, valor):
        if valor < -273.15:
            raise ValueError("La temperatura no puede ser menor al cero absoluto (-273.15 °C).")
        self._celsius = float(valor)

    @property
    def kelvin(self):
        return self._celsius + 273.15

    @property
    def fahrenheit(self):
        return (self._celsius * 9 / 5) + 32

t = Temperatura(25)
print(f"{t.celsius:.2f} °C | {t.kelvin:.2f} K | {t.fahrenheit:.2f} °F")

t.celsius = 100
print(f"Ebullición: {t.celsius:.2f} °C | {t.kelvin:.2f} K")

try:
    t.celsius = -300
except ValueError as err:
    print(f"Validación: {err}")`,
          },
          tip: 'Usa `@property` cuando quieras validar asignaciones o calcular un valor al vuelo sin obligar a quien usa tu clase a cambiar `obj.valor` por `obj.get_valor()`.',
        },
      ],
    },
    {
      id: 'm3-herencia-polimorfismo',
      number: '3.3',
      title: 'Herencia y polimorfismo',
      sections: [
        {
          heading: 'Herencia y super()',
          paragraphs: [
            'La herencia permite crear una nueva clase (subclase) basada en otra existente (clase base o padre), reutilizando sus atributos y métodos. Para llamar al constructor o a un método de la clase padre se usa `super()`.',
          ],
          codeExample: {
            title: 'Reutilizar código con herencia y super()',
            code: `import math

class Figura:
    def __init__(self, color="negro"):
        self.color = color

    def area(self):
        return 0

    def descripcion(self):
        return f"Figura {self.color} de área {self.area():.2f}"

class Rectangulo(Figura):
    def __init__(self, base, altura, color="azul"):
        super().__init__(color)
        self.base = base
        self.altura = altura

    def area(self):
        return self.base * self.altura

class Circulo(Figura):
    def __init__(self, radio, color="verde"):
        super().__init__(color)
        self.radio = radio

    def area(self):
        return math.pi * self.radio ** 2

r = Rectangulo(4, 5)
c = Circulo(3)
print(r.descripcion())
print(c.descripcion())`,
          },
        },
        {
          heading: 'Sobrescritura de métodos y polimorfismo',
          paragraphs: [
            'Cuando una subclase redefine un método de la clase padre (como `area()` arriba), se llama sobrescritura. Gracias al polimorfismo, puedes guardar distintos tipos de objetos en una misma lista y llamar al mismo método sin preguntar qué clase exacta es cada uno.',
            'Cuando sí necesites verificar tipos, usa `isinstance(objeto, Clase)` e `issubclass(Subclase, Base)`.',
          ],
          codeExample: {
            title: 'Polimorfismo e inspección de tipos',
            code: `class Animal:
    def sonido(self):
        return "..."

class Perro(Animal):
    def sonido(self):
        return "Guau"

class Gato(Animal):
    def sonido(self):
        return "Miau"

mascotas = [Perro(), Gato(), Perro()]
for m in mascotas:
    print(f"{type(m).__name__}: {m.sonido()}")

print(f"¿Perro es Animal?: {isinstance(mascotas[0], Animal)}")
print(f"¿Gato hereda de Animal?: {issubclass(Gato, Animal)}")`,
          },
          tip: 'En Python también existe el duck typing: si dos clases independientes tienen un método `.area()`, una función que solo llame `obj.area()` funcionará con ambas aunque no compartan clase base.',
        },
      ],
    },
    {
      id: 'm3-metodos-especiales',
      number: '3.4',
      title: 'Métodos especiales (dunder) y operadores',
      sections: [
        {
          heading: 'Representación de objetos (__str__ y __repr__)',
          paragraphs: [
            'Los métodos especiales o dunder (por double underscore, doble guion bajo al inicio y al final) permiten integrar tus clases con el comportamiento propio de Python.',
            '`__str__` devuelve un texto amigable para el usuario al usar `print(obj)` o `str(obj)`. `__repr__` devuelve una representación clara para quien programa y es la que Python muestra al imprimir el objeto dentro de una lista o diccionario.',
          ],
          codeExample: {
            title: 'Personalizar __str__ y __repr__',
            code: `class Compuesto:
    def __init__(self, nombre, formula):
        self.nombre = nombre
        self.formula = formula

    def __str__(self):
        return f"{self.nombre} ({self.formula})"

    def __repr__(self):
        return f"Compuesto(nombre={self.nombre!r}, formula={self.formula!r})"

agua = Compuesto("Agua", "H2O")
etanol = Compuesto("Etanol", "C2H5OH")

print(agua)            # Usa __str__
print([agua, etanol])  # Usa __repr__`,
          },
        },
        {
          heading: 'Sobrecarga de operadores y protocolos (__eq__, __lt__, __add__, __len__)',
          paragraphs: [
            'Al implementar otros métodos dunder puedes hacer que tus objetos soporten operadores y funciones integradas:',
          ],
          bullets: [
            '`__eq__(self, otro)`: define el comportamiento de `==`.',
            '`__lt__(self, otro)`: define `<` (y permite ordenar con `sorted()`).',
            '`__add__(self, otro)`: define la suma `+`.',
            '`__len__(self)` y `__contains__(self, item)`: permiten usar `len(obj)` e `item in obj`.',
          ],
          codeExample: {
            title: 'Operadores personalizados en Vector2D y Lote',
            code: `class Vector2D:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, otro):
        return Vector2D(self.x + otro.x, self.y + otro.y)

    def __eq__(self, otro):
        return isinstance(otro, Vector2D) and self.x == otro.x and self.y == otro.y

    def __repr__(self):
        return f"Vector2D({self.x}, {self.y})"

v1 = Vector2D(2, 3)
v2 = Vector2D(4, -1)
v3 = v1 + v2
print(f"{v1} + {v2} = {v3}")
print(f"¿v3 == Vector2D(6, 2)?: {v3 == Vector2D(6, 2)}")

class Lote:
    def __init__(self, muestras):
        self._muestras = list(muestras)

    def __len__(self):
        return len(self._muestras)

    def __contains__(self, nombre):
        return nombre in self._muestras

lote = Lote(["M1", "M2", "M3"])
print(f"Cantidad: {len(lote)}, ¿está M2?: {'M2' in lote}")`,
          },
        },
      ],
    },
    {
      id: 'm3-composicion-metodos-clase',
      number: '3.5',
      title: 'Composición, @classmethod y @staticmethod',
      sections: [
        {
          heading: 'Composición frente a herencia',
          paragraphs: [
            'Una regla práctica de diseño es distinguir entre "es un" (herencia: un `Perro` es un `Animal`) y "tiene un" (composición: un `Pedido` tiene `Item`s).',
            'La composición suele ser más flexible y fácil de mantener porque te permite combinar objetos independientes sin crear jerarquías rígidas.',
          ],
          codeExample: {
            title: 'Composición: un Pedido contiene objetos Item',
            code: `class Item:
    def __init__(self, nombre, precio, cantidad=1):
        self.nombre = nombre
        self.precio = precio
        self.cantidad = cantidad

    def subtotal(self):
        return self.precio * self.cantidad

class Pedido:
    def __init__(self, cliente):
        self.cliente = cliente
        self.items = []

    def agregar(self, item):
        self.items.append(item)

    def total(self):
        return sum(item.subtotal() for item in self.items)

pedido = Pedido("Sofía")
pedido.agregar(Item("Matraz", 120.0, 2))
pedido.agregar(Item("Pipeta", 45.5, 3))
print(f"Total del pedido de {pedido.cliente}: {pedido.total():.2f}")`,
          },
        },
        {
          heading: 'Métodos de clase (@classmethod) y estáticos (@staticmethod)',
          paragraphs: [
            'Además de los métodos normales (que reciben `self`), Python ofrece dos decoradores muy útiles dentro de una clase:',
          ],
          bullets: [
            '`@classmethod`: recibe la propia clase como primer parámetro (`cls`). Es ideal para crear constructores alternativos (por ejemplo, construir un objeto desde un texto).',
            '`@staticmethod`: no recibe ni `self` ni `cls`. Es una función auxiliar relacionada con la clase que no necesita acceder al estado de una instancia.',
          ],
          codeExample: {
            title: 'Constructor alternativo y método estático',
            code: `class Punto:
    def __init__(self, x, y):
        self.x = float(x)
        self.y = float(y)

    @classmethod
    def desde_texto(cls, texto):
        x_str, y_str = texto.split(",")
        return cls(x_str.strip(), y_str.strip())

    @staticmethod
    def es_origen(x, y):
        return x == 0 and y == 0

    def __repr__(self):
        return f"Punto({self.x}, {self.y})"

p = Punto.desde_texto("3.5, 7.2")
print(p)
print(f"¿(0, 0) es el origen?: {Punto.es_origen(0, 0)}")`,
          },
        },
      ],
    },
    {
      id: 'm3-dataclasses-abc',
      number: '3.6',
      title: 'Dataclasses y clases abstractas',
      sections: [
        {
          heading: 'Simplificar clases de datos con @dataclass',
          paragraphs: [
            'Cuando una clase existe principalmente para almacenar datos, el decorador `@dataclass` del módulo estándar `dataclasses` genera automáticamente `__init__`, `__repr__` y `__eq__` sin escribir código repetitivo.',
            'Usa `field(default_factory=list)` cuando un campo tenga un valor por defecto mutable, y `@dataclass(frozen=True)` si quieres que las instancias sean inmutables.',
          ],
          codeExample: {
            title: 'Usar @dataclass y frozen=True',
            code: `from dataclasses import dataclass, field

@dataclass
class Muestra:
    codigo: str
    ph: float
    notas: list[str] = field(default_factory=list)

@dataclass(frozen=True)
class ConstanteFisica:
    simbolo: str
    valor: float
    unidad: str

m1 = Muestra("M-01", 7.1)
m1.notas.append("Estable")
m2 = Muestra("M-01", 7.1, ["Estable"])
print(m1)
print(f"¿m1 == m2?: {m1 == m2}")

R = ConstanteFisica("R", 8.314, "J/(mol*K)")
print(R)`,
          },
        },
        {
          heading: 'Contratos obligatorios con clases abstractas (ABC)',
          paragraphs: [
            'Con `ABC` y `@abstractmethod` del módulo `abc` puedes definir una clase base que no se puede instanciar directamente y que obliga a cualquier subclase a implementar ciertos métodos. Esto ayuda a detectar diseños incompletos de inmediato.',
          ],
          codeExample: {
            title: 'Clase base abstracta con ABC',
            code: `from abc import ABC, abstractmethod

class MetodoPago(ABC):
    @abstractmethod
    def pagar(self, monto):
        pass

class Tarjeta(MetodoPago):
    def pagar(self, monto):
        return f"Pago de {monto:.2f} procesado con tarjeta."

class Efectivo(MetodoPago):
    def pagar(self, monto):
        return f"Pago de {monto:.2f} recibido en efectivo."

# No se puede instanciar una clase abstracta directamente
try:
    MetodoPago()
except TypeError as err:
    print(f"Error esperado: {err}")

for metodo in [Tarjeta(), Efectivo()]:
    print(metodo.pagar(250.0))`,
          },
        },
      ],
    },
  ],
};
