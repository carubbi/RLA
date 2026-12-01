// Aula 11 - Beecrowd 1181 (Linha na Matriz)

function calcularLinha(matriz: number[][], linha: number, operacao: "S" | "M"): number {
    // Declaracao de variaveis
    let soma: number;
    let j: number;

    // Inicializacao
    soma = 0;

    // Processamento
    for (j = 0; j < matriz[linha].length; j++) {
        soma += matriz[linha][j];
    }

    // Saida
    if (operacao === "S") {
        return soma;
    }

    return soma / matriz[linha].length;
}

// Exemplo com uma matriz 12 × 12 preenchida de 1 a 144.
// Declaracao de variaveis
let ordem: number;
let matriz: number[][];
let valor: number;
let i: number;
let j: number;
let resposta: string;

// Inicializacao
ordem = 12;
matriz = [];
valor = 1;

// Processamento
for (i = 0; i < ordem; i++) {
    matriz[i] = [];

    for (j = 0; j < ordem; j++) {
        matriz[i][j] = valor;
        valor++;
    }
}

resposta = calcularLinha(matriz, 2, "S").toFixed(1);

// Saida
console.log(resposta); // 366.0
