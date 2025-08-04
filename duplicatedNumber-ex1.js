function duplicatedNumber (value, array) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === value) {
            return true;
        } 
    }
     return false;
}

function removeDuplicates(array) {
    let resultado = [];
    for (let i = 0; i < array.length; i++) {
       if (!duplicatedNumber(array[i], resultado)) {
        resultado[resultado.length] = array[i];
       }
    }
    return resultado;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));

