/* 
  ========================
  Alcance o Scope (var, let y const)
  ========================
*/

// Var tiene alcance de función
function saludar() {
  var saludo = 'Hola';
  console.log(saludo);
}

saludar();

// var no funciona acá (fuera de la función)
// console.log(saludo);

// Let tiene alcance de bloque
function saludar2() {
  let saludo = 'Hola';

  if (saludo === 'Hola') {
    let b = 'mundo';
    console.log(saludo + ' ' + b);
  }

  // Variable b no existe acá
  // console.log(saludo + ' ' + b);
}

saludar2();

// Var y alcance de bloque?
function saludar3() {
  var saludo = 'Hola';

  if (saludo === 'Hola') {
    var b = 'mundo';
    // console.log(saludo + ' ' + b);
  }

  // Variable b no existe acá
  console.log('Var no tiene alcance de bloque ⬇︎');
  console.log(saludo + ' ' + b);
}

saludar3();

/* 
  ====================================
  Let no permite re-declarar variables
  ====================================
*/

var a = 5;
var a = 3; // no hay problema re-declarando con var

// let a = 5;
// let a = 3; // SyntaxError: Identifier 'a' has already been declared

// Redeclarar la variable con var en otro scope (alcance) tambien cambia el valor de la variable externa
var nombreImportante = 'Juanín';
console.log(nombreImportante);

{
  var nombreImportante = 'Josefa';
  console.log(nombreImportante);
}

console.log(nombreImportante);

// ====================================

let otroNombreImportante = 'Antonino';
console.log(otroNombreImportante); // Antonino

{
  let otroNombreImportante = 'Gigio';
  console.log(otroNombreImportante); // Gigio
}

console.log(otroNombreImportante); // Antonino
