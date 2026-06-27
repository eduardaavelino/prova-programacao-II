// Aluna: Maria Eduarda Avelino Bonfim

// Faça uma função em Javascript chamada "minhaFlat(arr)" que receba como
// parâmetro um Array que pode conter outros Arrays aninhados em múltiplos níveis
// (ex: [1, [2, [3, 4], 5], 6]). A sua função deve retornar um único Array unidimensional
// contendo todos os elementos originais (ex: [1, 2, 3, 4, 5, 6]), "achatando" a
// estrutura.


function minhaFlat(arr) {
    if (!Array.isArray(arr)) {
        return null;
    }

    let resultado = [];

    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            resultado = resultado.concat(minhaFlat(arr[i]));
        } else {
            resultado.push(arr[i]);
        }
    }
    return resultado;
}

// testes
console.log(minhaFlat([1, [2, [3, 4], 5], 6]));
console.log(minhaFlat([1, [2, 3], [4, [5, 6]]]));
console.log(minhaFlat("não é array"));