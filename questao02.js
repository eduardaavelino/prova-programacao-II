// Aluna: Maria Eduarda Avelino Bonfim

// Crie uma função em Javascript, chamada “minhaIndexOf(arr,valor,inicio)” 
// que se comporte conforme o método descrito. Faça um programa que use esta função 
// e que demonstre que ela se comporta como deveria, conforme receba parâmetros válidos ou inválidos.

function minhaIndexOf(arr, valor, inicio = 0) {
    if (inicio < 0) {
        inicio = 0;
    }

    for (let i = inicio; i < arr.length; i++) {
        if (arr[i] === valor) {
            return i;
        }
    }
    return -1;
}

let numeros = [10, 20, 30, 40, 50];

console.log(minhaIndexOf(numeros, 30));
console.log(minhaIndexOf(numeros, 50, 3));
console.log(minhaIndexOf(numeros, 20, 2));
console.log(minhaIndexOf(numeros, 100));