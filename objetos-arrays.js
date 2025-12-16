// 1. Array: Lista ordenada de items
const frutas = ['plátano', 'naranja', 'manzana', 'uva'];
console.log(frutas.length); // 4 elementos dentro del array frutas

// ['plátano', 'naranja', 'manzana', 'uva']
// [   0     ,     1    ,     2    ,   3  ]

// 2. Objetos: Representan algo de la vida real
const estudiante = {
  // pares clave: valor
  nombre: 'Juan Pérez',
  edad: 15,
  estaCondicional: false,
  curso: '8A',
};

console.log(estudiante.estaCondicional);
console.log(
  `El estudiante ${estudiante.nombre}, alumno del curso ${estudiante.curso}, situación condicional: ${estudiante.estaCondicional}`
);

// 3. Array de Objetos (lista de objetos)
const estudiantes = [
  {
    nombre: 'Juan Perez',
    curso: '8A',
    edad: 15,
  },
  {
    nombre: 'Pepito Moreno',
    curso: '8B',
    edad: 14,
  },
  {
    nombre: 'Alexa Johnson',
    curso: '8B',
    edad: 15,
  },
];
