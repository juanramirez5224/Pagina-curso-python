import type { CodingChallenge } from '../../types/practice';

export const module3Challenges: CodingChallenge[] = [
  // ===== 3.1 Clases, objetos, atributos y métodos =====
  {
    id: 'm3-ch-01-rectangulo',
    title: 'Clase Rectangulo',
    topic: '3.1',
    difficulty: 'facil',
    description:
      'Implementa la clase `Rectangulo` con `__init__(self, base, altura)` y los métodos `area()` y `perimetro()`. Conserva la función `probar_rectangulo(base, altura)` para que el verificador evalúe tu clase.',
    functionName: 'probar_rectangulo',
    starterCode: `class Rectangulo:
    def __init__(self, base, altura):
        # Guarda base y altura en self
        pass

    def area(self):
        # Devuelve base * altura
        pass

    def perimetro(self):
        # Devuelve 2 * (base + altura)
        pass


def probar_rectangulo(base, altura):
    r = Rectangulo(base, altura)
    return [r.area(), r.perimetro()]
`,
    hint: 'Guarda `self.base = base` y `self.altura = altura` en `__init__`.',
    tests: [
      { id: 't1', argsJson: '[4, 5]', expectedJson: '[20, 18]' },
      { id: 't2', argsJson: '[3, 3]', expectedJson: '[9, 12]' },
      { id: 't3', argsJson: '[10, 2]', expectedJson: '[20, 24]', hidden: true },
      { id: 't4', argsJson: '[1.5, 4]', expectedJson: '[6.0, 11.0]', floatTolerance: 1e-6, hidden: true },
    ],
  },
  {
    id: 'm3-ch-02-cuenta',
    title: 'Clase Cuenta bancaria',
    topic: '3.1',
    difficulty: 'intermedio',
    description:
      'Completa `Cuenta` con `__init__(self, saldo_inicial=0)`, `depositar(monto)` (solo suma si `monto > 0`) y `retirar(monto)` (resta si `0 < monto <= self.saldo` y devuelve `True`; en otro caso devuelve `False`). Conserva `probar_cuenta`.',
    functionName: 'probar_cuenta',
    starterCode: `class Cuenta:
    def __init__(self, saldo_inicial=0):
        self.saldo = saldo_inicial

    def depositar(self, monto):
        # Suma monto si es positivo
        pass

    def retirar(self, monto):
        # Resta si hay fondos suficientes y devuelve True/False
        pass


def probar_cuenta(inicial, deposito, retiro):
    c = Cuenta(inicial)
    c.depositar(deposito)
    ok = c.retirar(retiro)
    return [c.saldo, ok]
`,
    hint: 'En `retirar`, verifica `if 0 < monto <= self.saldo: self.saldo -= monto; return True` y si no `return False`.',
    tests: [
      { id: 't1', argsJson: '[100, 50, 80]', expectedJson: '[70, true]' },
      { id: 't2', argsJson: '[100, 20, 200]', expectedJson: '[120, false]' },
      { id: 't3', argsJson: '[0, -30, 0]', expectedJson: '[0, false]', hidden: true },
      { id: 't4', argsJson: '[50, 50, 100]', expectedJson: '[0, true]', hidden: true },
    ],
  },

  // ===== 3.2 Encapsulación y propiedades (@property) =====
  {
    id: 'm3-ch-03-temperatura',
    title: 'Propiedad Temperatura con validación',
    topic: '3.2',
    difficulty: 'intermedio',
    description:
      'Implementa `Temperatura` usando `@property` y `@celsius.setter` para rechazar valores menores a `-273.15` lanzando `ValueError`. Agrega una propiedad de solo lectura `kelvin` que devuelva `self._celsius + 273.15`. Conserva `probar_temperatura`.',
    functionName: 'probar_temperatura',
    starterCode: `class Temperatura:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, valor):
        # Lanza ValueError si valor < -273.15
        pass

    @property
    def kelvin(self):
        # Devuelve self._celsius + 273.15
        pass


def probar_temperatura(c):
    try:
        t = Temperatura(c)
        return round(t.kelvin, 2)
    except ValueError:
        return "ERROR"
`,
    hint: 'En el setter haz `if valor < -273.15: raise ValueError(...)` y luego `self._celsius = float(valor)`.',
    tests: [
      { id: 't1', argsJson: '[0]', expectedJson: '273.15', floatTolerance: 1e-2 },
      { id: 't2', argsJson: '[25]', expectedJson: '298.15', floatTolerance: 1e-2 },
      { id: 't3', argsJson: '[-300]', expectedJson: '"ERROR"' },
      { id: 't4', argsJson: '[-273.15]', expectedJson: '0.0', floatTolerance: 1e-2, hidden: true },
    ],
  },
  {
    id: 'm3-ch-04-producto',
    title: 'Propiedad Producto sin precios negativos',
    topic: '3.2',
    difficulty: 'facil',
    description:
      'Completa `Producto` para que `precio` use `@property` y `@precio.setter` lanzando `ValueError` si intentan asignar un valor menor que `0`. Conserva `probar_producto`.',
    functionName: 'probar_producto',
    starterCode: `class Producto:
    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio

    @property
    def precio(self):
        return self._precio

    @precio.setter
    def precio(self, valor):
        # Lanza ValueError si valor < 0
        pass


def probar_producto(inicial, nuevo):
    p = Producto("Item", inicial)
    try:
        p.precio = nuevo
        return p.precio
    except ValueError:
        return p.precio
`,
    hint: 'Si `valor < 0: raise ValueError("Precio inválido")`, si no `self._precio = valor`.',
    tests: [
      { id: 't1', argsJson: '[100, 120]', expectedJson: '120' },
      { id: 't2', argsJson: '[100, -5]', expectedJson: '100' },
      { id: 't3', argsJson: '[50, 0]', expectedJson: '0', hidden: true },
      { id: 't4', argsJson: '[80, -1]', expectedJson: '80', hidden: true },
    ],
  },

  // ===== 3.3 Herencia y polimorfismo =====
  {
    id: 'm3-ch-05-empleado-bono',
    title: 'Herencia: Empleado y EmpleadoConBono',
    topic: '3.3',
    difficulty: 'facil',
    description:
      'Implementa `EmpleadoConBono(Empleado)` usando `super().__init__(nombre, salario_base)` para guardar `self.bono` y sobrescribir `salario_total()` devolviendo `self.salario_base + self.bono`. Conserva `probar_empleados`.',
    functionName: 'probar_empleados',
    starterCode: `class Empleado:
    def __init__(self, nombre, salario_base):
        self.nombre = nombre
        self.salario_base = salario_base

    def salario_total(self):
        return self.salario_base


class EmpleadoConBono(Empleado):
    def __init__(self, nombre, salario_base, bono):
        # Usa super().__init__
        pass

    def salario_total(self):
        # Devuelve salario_base + bono
        pass


def probar_empleados(base, bono):
    e1 = Empleado("Ana", base)
    e2 = EmpleadoConBono("Luis", base, bono)
    return [e1.salario_total(), e2.salario_total(), isinstance(e2, Empleado)]
`,
    hint: 'Llama `super().__init__(nombre, salario_base)` y guarda `self.bono = bono`.',
    tests: [
      { id: 't1', argsJson: '[1000, 250]', expectedJson: '[1000, 1250, true]' },
      { id: 't2', argsJson: '[500, 0]', expectedJson: '[500, 500, true]' },
      { id: 't3', argsJson: '[2000, 300]', expectedJson: '[2000, 2300, true]', hidden: true },
      { id: 't4', argsJson: '[1500, 150]', expectedJson: '[1500, 1650, true]', hidden: true },
    ],
  },
  {
    id: 'm3-ch-06-polimorfismo-figuras',
    title: 'Polimorfismo en figuras geométricas',
    topic: '3.3',
    difficulty: 'intermedio',
    description:
      'Completa `Cuadrado(Figura)` y `Triangulo(Figura)` sobrescribiendo `area()` (`lado ** 2` y `base * altura / 2`). Luego implementa `sumar_areas(figuras)` usando polimorfismo. Conserva `probar_figuras`.',
    functionName: 'probar_figuras',
    starterCode: `class Figura:
    def area(self):
        return 0


class Cuadrado(Figura):
    def __init__(self, lado):
        self.lado = lado

    def area(self):
        pass


class Triangulo(Figura):
    def __init__(self, base, altura):
        self.base = base
        self.altura = altura

    def area(self):
        pass


def sumar_areas(figuras):
    # Suma f.area() para cada figura
    pass


def probar_figuras(lado, base, altura):
    return sumar_areas([Cuadrado(lado), Triangulo(base, altura)])
`,
    hint: 'En `sumar_areas` basta con `return sum(f.area() for f in figuras)`.',
    tests: [
      { id: 't1', argsJson: '[4, 6, 3]', expectedJson: '25.0', floatTolerance: 1e-6 },
      { id: 't2', argsJson: '[2, 10, 4]', expectedJson: '24.0', floatTolerance: 1e-6 },
      { id: 't3', argsJson: '[0, 4, 5]', expectedJson: '10.0', floatTolerance: 1e-6, hidden: true },
      { id: 't4', argsJson: '[5, 0, 10]', expectedJson: '25.0', floatTolerance: 1e-6, hidden: true },
    ],
  },

  // ===== 3.4 Métodos especiales (dunder) y operadores =====
  {
    id: 'm3-ch-07-vector2d',
    title: 'Vector2D con __add__, __eq__ y __str__',
    topic: '3.4',
    difficulty: 'reto',
    description:
      'Implementa `__add__`, `__eq__` y `__str__` (`f"({self.x}, {self.y})"`) en `Vector2D` para poder sumar vectores con `+`, compararlos con `==` y convertirlos a texto con `str()`. Conserva `probar_vectores`.',
    functionName: 'probar_vectores',
    starterCode: `class Vector2D:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, otro):
        # Devuelve un nuevo Vector2D con la suma
        pass

    def __eq__(self, otro):
        # True si otro es Vector2D con las mismas coordenadas
        pass

    def __str__(self):
        # Devuelve "(x, y)"
        pass


def probar_vectores(x1, y1, x2, y2):
    v3 = Vector2D(x1, y1) + Vector2D(x2, y2)
    return [str(v3), v3 == Vector2D(x1 + x2, y1 + y2), v3 == (x1 + x2, y1 + y2)]
`,
    hint: 'En `__eq__`, verifica `isinstance(otro, Vector2D) and self.x == otro.x and self.y == otro.y`.',
    tests: [
      { id: 't1', argsJson: '[1, 2, 3, 4]', expectedJson: '["(4, 6)", true, false]' },
      { id: 't2', argsJson: '[-1, 5, 1, -5]', expectedJson: '["(0, 0)", true, false]' },
      { id: 't3', argsJson: '[0, 0, 7, -3]', expectedJson: '["(7, -3)", true, false]', hidden: true },
      { id: 't4', argsJson: '[10, -2, -4, 8]', expectedJson: '["(6, 6)", true, false]', hidden: true },
    ],
  },
  {
    id: 'm3-ch-08-bolsa',
    title: 'Clase Bolsa con __len__ y __contains__',
    topic: '3.4',
    difficulty: 'facil',
    description:
      'Implementa `__len__` y `__contains__` en `Bolsa` para que `len(bolsa)` devuelva cuántos elementos contiene y `item in bolsa` indique si está presente. Conserva `probar_bolsa`.',
    functionName: 'probar_bolsa',
    starterCode: `class Bolsa:
    def __init__(self, items):
        self._items = list(items)

    def __len__(self):
        pass

    def __contains__(self, item):
        pass


def probar_bolsa(items, buscar):
    b = Bolsa(items)
    return [len(b), buscar in b]
`,
    hint: 'Devuelve `len(self._items)` en `__len__` y `item in self._items` en `__contains__`.',
    tests: [
      { id: 't1', argsJson: '[["a", "b", "c"], "b"]', expectedJson: '[3, true]' },
      { id: 't2', argsJson: '[["a", "b"], "z"]', expectedJson: '[2, false]' },
      { id: 't3', argsJson: '[[], "x"]', expectedJson: '[0, false]', hidden: true },
      { id: 't4', argsJson: '[[10, 20, 30], 20]', expectedJson: '[3, true]', hidden: true },
    ],
  },

  // ===== 3.5 Composición, @classmethod y @staticmethod =====
  {
    id: 'm3-ch-09-carrito',
    title: 'Composición: Carrito y Articulo',
    topic: '3.5',
    difficulty: 'intermedio',
    description:
      'Implementa `subtotal()` en `Articulo` y los métodos `agregar(articulo)` y `total()` en `Carrito` usando composición. Conserva `probar_carrito`.',
    functionName: 'probar_carrito',
    starterCode: `class Articulo:
    def __init__(self, nombre, precio, cantidad):
        self.nombre = nombre
        self.precio = precio
        self.cantidad = cantidad

    def subtotal(self):
        pass


class Carrito:
    def __init__(self):
        self.articulos = []

    def agregar(self, articulo):
        pass

    def total(self):
        pass


def probar_carrito(p1, c1, p2, c2):
    carrito = Carrito()
    carrito.agregar(Articulo("A", p1, c1))
    carrito.agregar(Articulo("B", p2, c2))
    return round(carrito.total(), 2)
`,
    hint: '`subtotal()` devuelve `self.precio * self.cantidad`; `total()` devuelve `sum(a.subtotal() for a in self.articulos)`.',
    tests: [
      { id: 't1', argsJson: '[10, 2, 5, 3]', expectedJson: '35', floatTolerance: 1e-6 },
      { id: 't2', argsJson: '[12.5, 4, 7.5, 2]', expectedJson: '65.0', floatTolerance: 1e-6 },
      { id: 't3', argsJson: '[0, 5, 10, 1]', expectedJson: '10', floatTolerance: 1e-6, hidden: true },
      { id: 't4', argsJson: '[9.99, 2, 3.01, 2]', expectedJson: '26.0', floatTolerance: 1e-6, hidden: true },
    ],
  },
  {
    id: 'm3-ch-10-punto-classmethod',
    title: 'Punto con @classmethod y @staticmethod',
    topic: '3.5',
    difficulty: 'intermedio',
    description:
      'Completa `Punto.desde_texto(cls, texto)` para crear un `Punto` desde una cadena `"x, y"`, y `Punto.es_origen(x, y)` que devuelva `True` si ambos son `0`. Conserva `probar_punto`.',
    functionName: 'probar_punto',
    starterCode: `class Punto:
    def __init__(self, x, y):
        self.x = float(x)
        self.y = float(y)

    @classmethod
    def desde_texto(cls, texto):
        # Separa por "," y devuelve cls(x, y)
        pass

    @staticmethod
    def es_origen(x, y):
        # Devuelve True si x == 0 y y == 0
        pass


def probar_punto(texto):
    p = Punto.desde_texto(texto)
    return [p.x, p.y, Punto.es_origen(p.x, p.y)]
`,
    hint: '`x_str, y_str = texto.split(",")` y `return cls(x_str.strip(), y_str.strip())`.',
    tests: [
      { id: 't1', argsJson: '["3.5, 7.2"]', expectedJson: '[3.5, 7.2, false]' },
      { id: 't2', argsJson: '["0, 0"]', expectedJson: '[0.0, 0.0, true]' },
      { id: 't3', argsJson: '[" -2 , 4 "]', expectedJson: '[-2.0, 4.0, false]', hidden: true },
      { id: 't4', argsJson: '["0.0, 0.0"]', expectedJson: '[0.0, 0.0, true]', hidden: true },
    ],
  },

  // ===== 3.6 Dataclasses y clases abstractas =====
  {
    id: 'm3-ch-11-dataclass-muestra',
    title: 'Dataclass Muestra con campo mutable seguro',
    topic: '3.6',
    difficulty: 'facil',
    description:
      'Completa la `@dataclass` `Muestra` con campos `codigo: str`, `ph: float` y `etiquetas: list[str] = field(default_factory=list)`. Conserva `probar_muestra` para verificar que dos muestras no compartan la lista.',
    functionName: 'probar_muestra',
    starterCode: `from dataclasses import dataclass, field

@dataclass
class Muestra:
    codigo: str
    ph: float
    # Define etiquetas con field(default_factory=list)


def probar_muestra(codigo, ph, etiqueta):
    m1 = Muestra(codigo, ph)
    m2 = Muestra(codigo, ph)
    m1.etiquetas.append(etiqueta)
    return [m1.etiquetas, m2.etiquetas, m1 == m2]
`,
    hint: 'Agrega `etiquetas: list[str] = field(default_factory=list)`.',
    tests: [
      { id: 't1', argsJson: '["M1", 7.0, "ok"]', expectedJson: '[["ok"], [], false]' },
      { id: 't2', argsJson: '["M2", 5.5, "acida"]', expectedJson: '[["acida"], [], false]' },
      { id: 't3', argsJson: '["M3", 8.2, "basica"]', expectedJson: '[["basica"], [], false]', hidden: true },
      { id: 't4', argsJson: '["A", 7.0, "lista"]', expectedJson: '[["lista"], [], false]', hidden: true },
    ],
  },
  {
    id: 'm3-ch-12-abc-operacion',
    title: 'Clase abstracta Operacion',
    topic: '3.6',
    difficulty: 'reto',
    description:
      'Define `Operacion(ABC)` con `@abstractmethod def aplicar(self, a, b):`, e implementa las subclases `Suma` (`a + b`) y `Multiplicacion` (`a * b`). Conserva `probar_operaciones`.',
    functionName: 'probar_operaciones',
    starterCode: `from abc import ABC, abstractmethod

class Operacion(ABC):
    @abstractmethod
    def aplicar(self, a, b):
        pass


class Suma(Operacion):
    # Implementa aplicar
    pass


class Multiplicacion(Operacion):
    # Implementa aplicar
    pass


def probar_operaciones(a, b):
    try:
        Operacion()
        abstracta_bloqueada = False
    except TypeError:
        abstracta_bloqueada = True
    return [abstracta_bloqueada, Suma().aplicar(a, b), Multiplicacion().aplicar(a, b)]
`,
    hint: 'En `Suma`, `def aplicar(self, a, b): return a + b`. En `Multiplicacion`, `return a * b`.',
    tests: [
      { id: 't1', argsJson: '[3, 4]', expectedJson: '[true, 7, 12]' },
      { id: 't2', argsJson: '[-2, 5]', expectedJson: '[true, 3, -10]' },
      { id: 't3', argsJson: '[0, 9]', expectedJson: '[true, 9, 0]', hidden: true },
      { id: 't4', argsJson: '[6, 6]', expectedJson: '[true, 12, 36]', hidden: true },
    ],
  },
];
