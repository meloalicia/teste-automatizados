function rotateRight(array, k) {
  if (k < 1 || k > array.length) {
    return null;
  }

  let resultado = [];

  for (let i = array.length - k; i < array.length; i++) {
    resultado[resultado.length] = array[i];
  }

  for (let i = 0; i < array.length - k; i++) {
    resultado[resultado.length] = array[i];
  }

  return resultado;
}
console.log(rotateRight([1, 2, 3, 4, 5], 6)); 
console.log(rotateRight([10, 20, 30], 1));
console.log(rotateRight([1, 2], 0));

