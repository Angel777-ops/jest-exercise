const{sumArray, countWords, findMax, isDivisible } = require("../js/main");


// sumArray
describe('sumArray', () => {
  test('arreglo de números positivos', () => expect(sumArray([1, 2, 3])).toBe(6));
  test('arreglo de números negativos', () => expect(sumArray([-1, -2, -3])).toBe(-6));
  test('arreglo vacío retorna 0', () => expect(sumArray([])).toBe(0));
  test('arreglo que incluye 0', () => expect(sumArray([0, 5, 0])).toBe(5));
});

// countWords
describe('countWords', () => {
  test('cadena de texto normal', () => expect(countWords("hola mundo")).toBe(2));
  test('cadena con espacios al inicio y final', () => expect(countWords("  hola mundo  ")).toBe(2));
  test('cadena vacía retorna 0', () => expect(countWords("")).toBe(0));
  test('cadena con espacios consecutivos', () => expect(countWords("hola    mundo")).toBe(2));
});

// findMax
describe('findMax', () => {
  test('arreglo de números positivos', () => expect(findMax([1, 5, 3])).toBe(5));
  test('arreglo de números negativos', () => expect(findMax([-1, -5, -3])).toBe(-1));
  test('arreglo vacío retorna null', () => expect(findMax([])).toBeNull());
  test('todos los números iguales', () => expect(findMax([7, 7, 7])).toBe(7));
});

// isDivisible
describe('isDivisible', () => {
  test('números divisibles', () => expect(isDivisible(10, 2)).toBe(true));
  test('números no divisibles', () => expect(isDivisible(10, 3)).toBe(false));
  test('divisor cero retorna mensaje de error', () => expect(isDivisible(10, 0)).toBe('No se puede dividir entre cero'));
  test('números negativos como entrada', () => expect(isDivisible(-10, 2)).toBe(true));
});
