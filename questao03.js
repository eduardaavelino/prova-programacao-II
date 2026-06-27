// Aluna: Maria Eduarda Avelino Bonfim

// Faça um programa que leia dois Arrays de valores numéricos (Number) fornecido pelo usuário, no formato “[n,n,n]”, 
// testando se os valores do Arrays digitados são realmente numéricos (Number), retornando uma mensagem de erro 
// caso os valores não sejam válidos. Caso sejam válidos, você deverá executar uma operação de produto escalar 
// dos Arrays fornecidos. Note que você deverá criar uma função de multiplicação de vetores (que pode chamar de
// “produtoEscalarVet(a,b)”).

const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function lerArray(texto) {
    let valores = texto.replace("[", "").replace("]", "").split(",");
    let array = [];

    for (let i = 0; i < valores.length; i++) {
        let numero = Number(valores[i]);
        if (isNaN(numero)) {
            return null;
        }
        array.push(numero);
    }
    return array;
}

function produtoEscalarVet(a, b) {
    if (a.length != b.length) {
        return null;
    }

    let resultado = 0;

    for (let i = 0; i < a.length; i++) {
        resultado += a[i] * b[i];
    }
    return resultado;
}

rl.question("Digite o primeiro array: ", function(valorA) {
    rl.question("Digite o segundo array: ", function(valorB) {

        let arrayA = lerArray(valorA);
        let arrayB = lerArray(valorB);
        if (arrayA == null || arrayB == null) {
            console.log("Erro: valores inválidos");
        } else {
            console.log("Resultado:", produtoEscalarVet(arrayA, arrayB));
        }
        
        rl.close();
    });
});