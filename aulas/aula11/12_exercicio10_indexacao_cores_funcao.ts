// Aula 11 - Indexação por cores

// Declaracao de variaveis
let matriz: number[][];
let azuis: number[];
let vermelhos: number[];
let roxos: number[];
let verdes: number[][];
let i: number;
let j: number;

// Inicializacao
matriz = [
    [0, 1, 2, 3, 4, 5],
    [10, 11, 12, 13, 14, 15],
    [20, 21, 22, 23, 24, 25],
    [30, 31, 32, 33, 34, 35],
    [40, 41, 42, 43, 44, 45],
    [50, 51, 52, 53, 54, 55]
];

azuis = [];
vermelhos = [];
roxos = [];
verdes = [];

// Processamento
for (i = 0; i < matriz.length; i++) {
    azuis[i] = matriz[i][2];
}

for (j = 3; j <= 4; j++) {
    vermelhos[j - 3] = matriz[0][j];
}

for (i = 2; i <= 4; i += 2) {
    for (j = 0; j <= 4; j += 2) {
        roxos[roxos.length] = matriz[i][j];
    }
}

for (i = 4; i <= 5; i++) {
    verdes[i - 4] = [];

    for (j = 4; j <= 5; j++) {
        verdes[i - 4][j - 4] = matriz[i][j];
    }
}

// Saida
console.log("Azuis:", azuis);
console.log("Vermelhos:", vermelhos);
console.log("Roxos:", roxos);
console.log("Verdes:", verdes);
