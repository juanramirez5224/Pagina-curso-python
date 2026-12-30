import type { Flashcard } from '../../types/practice';

export const module3Flashcards: Flashcard[] = [
  // ===== 3.1 Clases, objetos, atributos y métodos =====
  {
    id: 'm3-fc-1',
    topic: '3.1',
    front: '¿Qué diferencia hay entre una clase y un objeto (instancia)?',
    back: 'La clase es el plano o molde que define atributos y métodos; el objeto es cada instancia concreta creada a partir de esa clase.',
  },
  {
    id: 'm3-fc-2',
    topic: '3.1',
    front: '¿Cuándo se ejecuta `__init__` y qué representa `self`?',
    back: '`__init__` se ejecuta automáticamente al crear una instancia nueva. `self` representa a esa instancia concreta y permite acceder a sus atributos y métodos.',
  },
  {
    id: 'm3-fc-3',
    topic: '3.1',
    front: '¿Qué diferencia hay entre un atributo de clase y uno de instancia?',
    back: 'El atributo de clase se define en el cuerpo de la clase y se comparte entre todas las instancias; el de instancia se define con `self.` en `__init__` y es propio de cada objeto.',
  },
  {
    id: 'm3-fc-4',
    topic: '3.1',
    front: '¿Por qué NO conviene definir `materias = []` como atributo de clase?',
    back: 'Porque es mutable y todas las instancias compartirían la misma lista. Debe crearse dentro de `__init__` con `self.materias = []`.',
  },

  // ===== 3.2 Encapsulación y propiedades (@property) =====
  {
    id: 'm3-fc-5',
    topic: '3.2',
    front: '¿Qué significan `_atributo` y `__atributo` en Python?',
    back: '`_atributo` es una convención para indicar uso interno. `__atributo` activa name mangling (`_Clase__atributo`) para evitar colisiones en subclases.',
  },
  {
    id: 'm3-fc-6',
    topic: '3.2',
    front: '¿Para qué sirve el decorador `@property`?',
    back: 'Permite exponer un método como un atributo de solo lectura o con lógica calculada (por ejemplo `t.kelvin`).',
  },
  {
    id: 'm3-fc-7',
    topic: '3.2',
    front: '¿Qué permite agregar `@nombre.setter` junto a `@property`?',
    back: 'Interceptar y validar cada asignación (`obj.nombre = valor`) antes de guardar el valor interno, manteniendo la sintaxis de atributo.',
  },
  {
    id: 'm3-fc-8',
    topic: '3.2',
    front: '¿Qué ocurre si intentas asignar un valor a una `@property` que no tiene setter?',
    back: 'Python lanza un `AttributeError`, por eso las `@property` sin setter funcionan como atributos de solo lectura.',
  },

  // ===== 3.3 Herencia y polimorfismo =====
  {
    id: 'm3-fc-9',
    topic: '3.3',
    front: '¿Para qué se utiliza `super()` dentro de una subclase?',
    back: 'Para invocar el constructor (`super().__init__(...)`) o un método de la clase padre sin repetir su código.',
  },
  {
    id: 'm3-fc-10',
    topic: '3.3',
    front: '¿Qué es el polimorfismo en POO?',
    back: 'La capacidad de tratar objetos de distintas clases de manera uniforme llamando al mismo nombre de método, donde cada clase ejecuta su propia versión.',
  },
  {
    id: 'm3-fc-11',
    topic: '3.3',
    front: '¿Qué diferencia hay entre `isinstance(obj, Clase)` e `issubclass(Sub, Base)`?',
    back: '`isinstance()` comprueba si un objeto es instancia de una clase (o subclase). `issubclass()` comprueba si una clase hereda de otra.',
  },
  {
    id: 'm3-fc-12',
    topic: '3.3',
    front: '¿Qué es el duck typing en Python?',
    back: 'Si distintos objetos implementan el mismo método (por ejemplo `.area()`), pueden usarse indistintamente aunque no compartan una clase padre común.',
  },

  // ===== 3.4 Métodos especiales (dunder) y operadores =====
  {
    id: 'm3-fc-13',
    topic: '3.4',
    front: '¿Qué diferencia hay entre `__str__` y `__repr__`?',
    back: '`__str__` devuelve un texto amigable para `print()` y usuarios; `__repr__` devuelve una representación precisa para desarrolladores (usada dentro de listas).',
  },
  {
    id: 'm3-fc-14',
    topic: '3.4',
    front: '¿Qué métodos especiales permiten usar `==`, `<` y `+` en tus objetos?',
    back: '`__eq__` para `==`, `__lt__` para `<` (y `sorted()`) y `__add__` para `+`.',
  },
  {
    id: 'm3-fc-15',
    topic: '3.4',
    front: '¿Qué métodos hacen que `len(obj)` y `x in obj` funcionen en una clase propia?',
    back: '`__len__(self)` habilita `len(obj)` y `__contains__(self, item)` habilita el operador `in`.',
  },
  {
    id: 'm3-fc-16',
    topic: '3.4',
    front: '¿Por qué se llaman métodos dunder?',
    back: 'Por "double underscore": llevan doble guion bajo al inicio y al final de su nombre (ej. `__init__`, `__str__`).',
  },

  // ===== 3.5 Composición, @classmethod y @staticmethod =====
  {
    id: 'm3-fc-17',
    topic: '3.5',
    front: '¿Cuál es la regla mental para elegir entre herencia y composición?',
    back: 'Usa herencia cuando sea una relación "es un" (un `Perro` es un `Animal`) y composición cuando sea "tiene un" (un `Pedido` tiene `Item`s).',
  },
  {
    id: 'm3-fc-18',
    topic: '3.5',
    front: '¿Qué primer parámetro recibe un `@classmethod` y para qué se usa?',
    back: 'Recibe la propia clase (`cls`). Se usa principalmente para crear constructores alternativos como `Punto.desde_texto("3, 4")`.',
  },
  {
    id: 'm3-fc-19',
    topic: '3.5',
    front: '¿Qué diferencia hay entre `@classmethod` y `@staticmethod`?',
    back: '`@classmethod` recibe `cls` (la clase); `@staticmethod` no recibe ni `self` ni `cls` y actúa como una función auxiliar agrupada en la clase.',
  },
  {
    id: 'm3-fc-20',
    topic: '3.5',
    front: '¿Se puede llamar un `@staticmethod` o `@classmethod` sin crear una instancia previa?',
    back: 'Sí, ambos pueden llamarse directamente sobre la clase (ej. `Punto.es_origen(0, 0)`).',
  },

  // ===== 3.6 Dataclasses y clases abstractas =====
  {
    id: 'm3-fc-21',
    topic: '3.6',
    front: '¿Qué métodos genera automáticamente `@dataclass`?',
    back: 'Genera `__init__`, `__repr__` y `__eq__` automáticamente a partir de los atributos tipados de la clase.',
  },
  {
    id: 'm3-fc-22',
    topic: '3.6',
    front: '¿Cómo se define un campo lista por defecto en una `@dataclass`?',
    back: 'Usando `field(default_factory=list)` para que cada instancia reciba su propia lista independiente.',
    code: 'notas: list[str] = field(default_factory=list)',
  },
  {
    id: 'm3-fc-23',
    topic: '3.6',
    front: '¿Qué logra `@dataclass(frozen=True)`?',
    back: 'Convierte las instancias en inmutables: intentar modificar un atributo después de crearlas lanza `FrozenInstanceError`.',
  },
  {
    id: 'm3-fc-24',
    topic: '3.6',
    front: '¿Para qué sirven `ABC` y `@abstractmethod` del módulo `abc`?',
    back: 'Impiden instanciar la clase base directamente y obligan a toda subclase concreta a implementar los métodos abstractos marcados.',
  },
];
