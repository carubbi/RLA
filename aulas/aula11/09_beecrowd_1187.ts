// Aula 11 - Beecrowd 1187 (Área Superior)

function calcularAreaSuperior(matriz: number[][], operacao: "S" | "M"): number {
    // Declaracao de variaveis
    let ultimaColuna: number;
    let soma: number;
    let nTermos: number;
    let i: number;
    let j: number;

    // Inicializacao
    ultimaColuna = matriz[0].length - 1;
    soma = 0;
    nTermos = 0;

    // Processamento
    for (i = 0; i < matriz.length; i++) {
        for (j = 0; j < matriz[i].length; j++) {
            if (j > i && j < ultimaColuna - i) {
                soma += matriz[i][j];
                nTermos++;
            }
        }
    }

    // Saida
    if (operacao === "S") {
        return soma;
    }

    return soma / nTermos;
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

resposta = calcularAreaSuperior(matriz, "M").toFixed(1);

// Saida
console.log(resposta); // 22.5
