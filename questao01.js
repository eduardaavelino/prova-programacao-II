// Aluna: Maria Eduarda Avelino Bonfim

// Faça um programa que teste essa função criada com valores válidos e inválidos,
// mostrando que seu código funciona conforme os requisitos da função
// (funcionalidades ou “coisas que se deseja que a função faça”), descritos aqui.

function minhaSlice(arr, inicio, fim) {
    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] !== "number") {
            return null;
        }
    }

    if (typeof inicio !== "number" || typeof fim !== "number") {
        return [];
    }

    inicio = Math.floor(inicio);
    fim = Math.floor(fim);

    if (inicio < 0) {
        inicio = arr.length + inicio;
    }

    if (fim < 0) {
        fim = arr.length + fim;
    }

    let resultado = [];

    for (let i = inicio; i < fim; i++) {

        resultado.push(arr[i]);
    }

    return resultado;
}

let numeros = [1, 2, 3, 4, 5];

console.log(minhaSlice(numeros, 0, 2));
console.log(minhaSlice(numeros, -2, 5));
console.log(minhaSlice(numeros, 1.5, 4));
console.log(minhaSlice(["a", 2, 3], 0, 2));
console.log(minhaSlice(numeros, "a", 3));