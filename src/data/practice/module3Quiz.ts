import type { QuizQuestion } from '../../types/practice';

export const module3QuizBank: QuizQuestion[] = [
  // ===== 3.1 Clases, objetos, atributos y métodos (5) =====
  {
    id: 'm3-q-1',
    topic: '3.1',
    kind: 'teoria',
    question: '¿Cómo se llama el método especial que inicializa una nueva instancia en Python?',
    options: ['__new_obj__', '__init__', '__start__', '__create__'],
    correctIndex: 1,
    explanation:
      '`__init__` se ejecuta automáticamente cada vez que se crea un objeto nuevo a partir de una clase.',
  },
  {
    id: 'm3-q-2',
    topic: '3.1',
    kind: 'teoria',
    question: '¿Qué representa el parámetro `self` en los métodos de instancia?',
    options: [
      'El archivo `.py` actual',
      'La instancia concreta sobre la que se llamó el método',
      'Siempre la clase padre',
      'Una variable global del programa',
    ],
    correctIndex: 1,
    explanation:
      '`self` apunta al objeto específico que ejecuta el método, permitiendo leer y modificar sus propios atributos.',
  },
  {
    id: 'm3-q-3',
    topic: '3.1',
    kind: 'codigo',
    question: '¿Qué imprime este código?',
    code: 'class Caja:\n    items = []\n\nc1 = Caja()\nc2 = Caja()\nc1.items.append("A")\nprint(c2.items)',
    options: ['[]', '["A"]', 'Error', 'None'],
    correctIndex: 1,
    explanation:
      '`items` es un atributo de clase mutable compartido por todas las instancias; modificarlo desde `c1` también se refleja en `c2`.',
  },
  {
    id: 'm3-q-4',
    topic: '3.1',
    kind: 'error',
    question: '¿Qué error ocurre si olvidas incluir `self` al definir un método de instancia llamado con `obj.saludar()`?',
    options: ['SyntaxError', 'TypeError', 'NameError', 'KeyError'],
    correctIndex: 1,
    explanation:
      'Python pasa automáticamente la instancia como primer argumento; si el método no acepta parámetros, lanza `TypeError`.',
  },
  {
    id: 'm3-q-5',
    topic: '3.1',
    kind: 'teoria',
    question: '¿Dónde deben inicializarse los atributos mutables (como listas o diccionarios) propios de cada objeto?',
    options: [
      'Directamente en el cuerpo de la clase',
      'Dentro de `__init__` usando `self.`',
      'Fuera de la clase como variables globales',
      'Dentro de `print()`',
    ],
    correctIndex: 1,
    explanation:
      'Al crear `self.lista = []` dentro de `__init__`, cada instancia obtiene su propia lista independiente.',
  },

  // ===== 3.2 Encapsulación y propiedades (@property) (5) =====
  {
    id: 'm3-q-6',
    topic: '3.2',
    kind: 'teoria',
    question: '¿Qué indica por convención un atributo con un solo guion bajo (`_saldo`) en Python?',
    options: [
      'Que es una constante global',
      'Que es de uso interno y no debería modificarse directamente desde fuera',
      'Que Python impide leerlo lanzando un error',
      'Que es un método estático',
    ],
    correctIndex: 1,
    explanation:
      'Un guion bajo inicial es la convención estándar en Python para marcar detalles internos de la clase.',
  },
  {
    id: 'm3-q-7',
    topic: '3.2',
    kind: 'teoria',
    question: '¿Qué hace Python con un atributo llamado `__clave` dentro de `class Sensor`?',
    options: [
      'Lo elimina al terminar `__init__`',
      'Aplica name mangling renombrándolo a `_Sensor__clave`',
      'Lo convierte en una variable global',
      'Lo cifra automáticamente',
    ],
    correctIndex: 1,
    explanation:
      'El doble guion bajo activa name mangling (`_Clase__atributo`) para evitar colisiones accidentales en subclases.',
  },
  {
    id: 'm3-q-8',
    topic: '3.2',
    kind: 'teoria',
    question: '¿Qué decorador convierte un método en un atributo de lectura (y base para validar asignaciones)?',
    options: ['@getter', '@property', '@staticmethod', '@dataclass'],
    correctIndex: 1,
    explanation:
      '`@property` permite leer `obj.prop` como atributo; al combinarlo con `@prop.setter` se pueden validar asignaciones.',
  },
  {
    id: 'm3-q-9',
    topic: '3.2',
    kind: 'error',
    question: '¿Qué pasa si intentas ejecutar `t.kelvin = 300` cuando `kelvin` solo tiene `@property` (sin setter)?',
    options: ['Cambia `celsius`', 'AttributeError', 'ValueError', 'Se ignora en silencio'],
    correctIndex: 1,
    explanation:
      'Una propiedad sin `@kelvin.setter` es de solo lectura; intentar asignarle un valor lanza `AttributeError`.',
  },
  {
    id: 'm3-q-10',
    topic: '3.2',
    kind: 'codigo',
    question: 'En `class Temperatura`, si en `__init__` escribes `self.celsius = celsius` y existe `@celsius.setter`, ¿qué ocurre?',
    options: [
      'Se salta el setter y guarda directo',
      'Se ejecuta el setter y valida el valor inicial desde que se crea el objeto',
      'Produce recursión infinita',
      'Da `SyntaxError`',
    ],
    correctIndex: 1,
    explanation:
      'Asignar a `self.celsius` invoca automáticamente al setter, garantizando que el objeto nunca nazca en estado inválido.',
  },

  // ===== 3.3 Herencia y polimorfismo (5) =====
  {
    id: 'm3-q-11',
    topic: '3.3',
    kind: 'teoria',
    question: '¿Cómo se declara que `Perro` hereda de `Animal` en Python?',
    options: [
      'class Perro extends Animal:',
      'class Perro(Animal):',
      'class Perro -> Animal:',
      'class Perro inherits Animal:',
    ],
    correctIndex: 1,
    explanation:
      'En Python la clase padre se indica entre paréntesis después del nombre de la subclase.',
  },
  {
    id: 'm3-q-12',
    topic: '3.3',
    kind: 'teoria',
    question: '¿Para qué sirve `super().__init__(...)` en una subclase?',
    options: [
      'Para borrar el constructor del padre',
      'Para ejecutar la inicialización definida en la clase padre',
      'Para crear una clase abstracta',
      'Para hacer el objeto inmutable',
    ],
    correctIndex: 1,
    explanation:
      '`super()` permite delegar parte de la inicialización o lógica a la clase base.',
  },
  {
    id: 'm3-q-13',
    topic: '3.3',
    kind: 'codigo',
    question: 'Si `class Gato(Animal): pass` y `g = Gato()`, ¿qué devuelve `isinstance(g, Animal)`?',
    options: ['False', 'True', 'None', 'TypeError'],
    correctIndex: 1,
    explanation:
      '`isinstance()` también devuelve `True` cuando el objeto pertenece a una subclase de la clase comprobada.',
  },
  {
    id: 'm3-q-14',
    topic: '3.3',
    kind: 'teoria',
    question: '¿Cómo se llama redefinir en la subclase un método que ya existía en la clase padre?',
    options: ['Sobrescritura (override)', 'Desempaquetado', 'Memoización', 'Encadenamiento'],
    correctIndex: 0,
    explanation:
      'Sobrescribir un método permite que la subclase personalice su comportamiento manteniendo la misma interfaz.',
  },
  {
    id: 'm3-q-15',
    topic: '3.3',
    kind: 'teoria',
    question: '¿Qué describe mejor el duck typing en Python?',
    options: [
      'Todos los objetos deben heredar de `Figura`',
      'Lo que importa es que el objeto tenga el método esperado, no su jerarquía exacta',
      'No se permiten métodos con el mismo nombre en distintas clases',
      'Solo funciona con enteros',
    ],
    correctIndex: 1,
    explanation:
      'En Python basta con que un objeto implemente la interfaz/método que se invoca.',
  },

  // ===== 3.4 Métodos especiales (dunder) y operadores (5) =====
  {
    id: 'm3-q-16',
    topic: '3.4',
    kind: 'teoria',
    question: '¿Qué método especial utiliza `print([obj1, obj2])` para mostrar cada objeto dentro de la lista?',
    options: ['__str__', '__repr__', '__show__', '__list__'],
    correctIndex: 1,
    explanation:
      'Las colecciones (`list`, `dict`, etc.) siempre muestran el resultado de `__repr__` para cada elemento.',
  },
  {
    id: 'm3-q-17',
    topic: '3.4',
    kind: 'teoria',
    question: '¿Qué método especial debes definir para personalizar el operador `+`?',
    options: ['__plus__', '__sum__', '__add__', '__concat__'],
    correctIndex: 2,
    explanation:
      '`__add__(self, otro)` define el comportamiento de `obj + otro`.',
  },
  {
    id: 'm3-q-18',
    topic: '3.4',
    kind: 'teoria',
    question: '¿Qué método especial habilita la función `len(obj)` en una clase propia?',
    options: ['__size__', '__length__', '__len__', '__count__'],
    correctIndex: 2,
    explanation:
      '`len(obj)` llama internamente a `obj.__len__()`.',
  },
  {
    id: 'm3-q-19',
    topic: '3.4',
    kind: 'teoria',
    question: '¿Qué método especial permite usar el operador `in` (por ejemplo `"M2" in lote`)?',
    options: ['__has__', '__contains__', '__exists__', '__in__'],
    correctIndex: 1,
    explanation:
      '`__contains__(self, item)` define la comprobación de pertenencia con `in`.',
  },
  {
    id: 'm3-q-20',
    topic: '3.4',
    kind: 'codigo',
    question: 'Si una clase solo define `__repr__` (y NO `__str__`), ¿qué usa `print(obj)`?',
    options: ['Imprime vacío', 'Usa `__repr__` como respaldo', 'Lanza AttributeError', 'Imprime `None`'],
    correctIndex: 1,
    explanation:
      'Si no existe `__str__`, Python recurre automáticamente a `__repr__` al imprimir el objeto.',
  },

  // ===== 3.5 Composición, @classmethod y @staticmethod (5) =====
  {
    id: 'm3-q-21',
    topic: '3.5',
    kind: 'teoria',
    question: 'Un `Pedido` que contiene una lista de objetos `Item` es un ejemplo de:',
    options: ['Herencia', 'Composición', 'Recursividad', 'Sobrecarga'],
    correctIndex: 1,
    explanation:
      'La relación "tiene un" (un pedido tiene ítems) se modela con composición.',
  },
  {
    id: 'm3-q-22',
    topic: '3.5',
    kind: 'teoria',
    question: '¿Cuál es el primer parámetro que recibe un método decorado con `@classmethod`?',
    options: ['self', 'cls', 'this', 'Ninguno'],
    correctIndex: 1,
    explanation:
      '`@classmethod` recibe la propia clase como primer argumento (`cls`), útil para constructores alternativos.',
  },
  {
    id: 'm3-q-23',
    topic: '3.5',
    kind: 'teoria',
    question: '¿Qué recibe automáticamente un método decorado con `@staticmethod`?',
    options: ['self', 'cls', 'self y cls', 'Ningún argumento implícito'],
    correctIndex: 3,
    explanation:
      'Un método estático se comporta como una función normal agrupada dentro del espacio de nombres de la clase.',
  },
  {
    id: 'm3-q-24',
    topic: '3.5',
    kind: 'codigo',
    question: '¿Cuál es la ventaja de usar `return cls(x, y)` en un `@classmethod` en vez de escribir el nombre fijo de la clase?',
    options: [
      'Hace el código más lento',
      'Si otra subclase hereda el método, creará una instancia de esa subclase',
      'Evita ejecutar `__init__`',
      'No tiene ninguna ventaja',
    ],
    correctIndex: 1,
    explanation:
      '`cls` apunta dinámicamente a la clase sobre la que se llamó el método, respetando la herencia.',
  },
  {
    id: 'm3-q-25',
    topic: '3.5',
    kind: 'teoria',
    question: '¿Cuándo conviene usar un `@staticmethod`?',
    options: [
      'Cuando necesitas modificar `self.saldo`',
      'Cuando es una función auxiliar relacionada con la clase que no necesita ni `self` ni `cls`',
      'Cuando quieres crear un constructor alternativo',
      'Siempre en lugar de `__init__`',
    ],
    correctIndex: 1,
    explanation:
      'Si no usa estado de la instancia ni de la clase, `@staticmethod` comunica claramente esa intención.',
  },

  // ===== 3.6 Dataclasses y clases abstractas (5) =====
  {
    id: 'm3-q-26',
    topic: '3.6',
    kind: 'teoria',
    question: '¿Qué métodos genera automáticamente `@dataclass`?',
    options: [
      '__len__, __iter__ y __next__',
      '__init__, __repr__ y __eq__',
      '__add__, __sub__ y __mul__',
      '__enter__ y __exit__',
    ],
    correctIndex: 1,
    explanation:
      '`@dataclass` elimina el código repetitivo generando constructor, representación y comparación por igualdad.',
  },
  {
    id: 'm3-q-27',
    topic: '3.6',
    kind: 'error',
    question: 'En una `@dataclass`, ¿qué ocurre si intentas poner `notas: list[str] = []` como valor por defecto?',
    options: [
      'Funciona perfectamente',
      'Python lanza `ValueError` porque los valores por defecto mutables están prohibidos',
      'Convierte la lista en tupla',
      'Crea una lista distinta automáticamente',
    ],
    correctIndex: 1,
    explanation:
      'Las dataclasses exigen usar `field(default_factory=list)` para evitar listas compartidas entre instancias.',
  },
  {
    id: 'm3-q-28',
    topic: '3.6',
    kind: 'teoria',
    question: '¿Qué parámetro de `@dataclass` vuelve inmutables a sus instancias?',
    options: ['immutable=True', 'frozen=True', 'const=True', 'locked=True'],
    correctIndex: 1,
    explanation:
      '`@dataclass(frozen=True)` impide reasignar atributos después de crear el objeto.',
  },
  {
    id: 'm3-q-29',
    topic: '3.6',
    kind: 'error',
    question: '¿Qué error lanza Python si intentas instanciar directamente una clase que hereda de `ABC` y tiene un `@abstractmethod` sin implementar?',
    options: ['ValueError', 'TypeError', 'SyntaxError', 'RuntimeError'],
    correctIndex: 1,
    explanation:
      'No es posible instanciar una clase abstracta incompleta; Python lanza `TypeError`.',
  },
  {
    id: 'm3-q-30',
    topic: '3.6',
    kind: 'teoria',
    question: '¿De qué módulo estándar se importan `ABC` y `abstractmethod`?',
    options: ['dataclasses', 'abc', 'typing', 'oop'],
    correctIndex: 1,
    explanation:
      'Ambos pertenecen al módulo estándar `abc` (Abstract Base Classes).',
  },
];
