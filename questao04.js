// Aluna: Maria Eduarda Avelino Bonfim

// Faça um programa que leia duas matrizes numéricas de entrada e realize o dot product delas, 
// testando se possuem, realmente, valores numéricos.

const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function perguntar(msg) {
    return new Promise(resolve => {
        rl.question(msg, resposta => {
            resolve(resposta);
        });
    });
}

async function lerMatriz(nome) {
    let linhas = Number(await perguntar("Quantidade de linhas da matriz " + nome + ": "));
    let colunas = Number(await perguntar("Quantidade de colunas da matriz " + nome + ": "));

    let matriz = [];

    for(let i = 0; i < linhas; i++) {
        let valores = await perguntar("Digite a linha " + (i + 1) + " separada por virgula: ");
        valores = valores.split(",");

        let linha = [];

        for(let j = 0; j < valores.length; j++) {
            let numero = Number(valores[j]);

            if(isNaN(numero)) {
                console.log("Erro: valor não é número");
                return null;
            }

            linha.push(numero);
        }

        matriz.push(linha);
    }

    return matriz;
}

function produtoMatrizes(A, B) {
    let resultado = [];
    for(let i = 0; i < A.length; i++) {
        resultado[i] = [];

        for(let j = 0; j < B[0].length; j++) {
            let soma = 0;

            for(let k = 0; k < B.length; k++) {
                soma += A[i][k] * B[k][j];
            }

            resultado[i][j] = soma;
        }
    }

    return resultado;
}

async function main() {
    let A = await lerMatriz("A");
    let B = await lerMatriz("B");

    if(A == null || B == null) {
        console.log("Matriz inválida");
    } else {
        console.log("Resultado do produto:");
        console.log(produtoMatrizes(A, B));
    }

    rl.close();
}

main();