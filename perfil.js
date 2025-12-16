// 1. Declara variables para tu nombre, edad y hobby
const nombreCompleto = 'Iván Verdugo';
let edad = 37;
let hobby = 'Trekking';
// 2. Usa console.log y Template Literals para presentarte
// 2.1 Usando concatenación
console.log(
  'Hola, mi nombre es ' +
    nombreCompleto +
    ', mi edad es ' +
    edad +
    ' y me divierto haciendo ' +
    hobby
);
// 2.2 Usando interpolación
console.log(
  `Hola, mi nombre es ${nombreCompleto}, mi edad es ${edad} y me divierto haciendo ${hobby}`
);
// 3. Intenta cambiar una variable const y observa el error
// nombreCompleto = 'Juan Pérez';
// const nombreCompleto = 'Juan Pérez';
