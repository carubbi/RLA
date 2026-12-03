<img src="../imgs/UNIFOR_logo1b.png" width="400">

# Raciocínio Lógico Algorítmico: Aula 11
Orientador: Prof. Me Ricardo Carubbi

## Matrizes em TypeScript

### Objetivo da aula
Compreender matrizes como vetores de vetores tipados, acessando elementos por
linha e coluna e aplicando laços aninhados em algoritmos de leitura, soma,
média, busca, transposição e multiplicação.

## 1. De vetor para matriz
Um vetor usa um índice:

```typescript
// Declaracao de variaveis
let vetor: number[];

// Inicializacao
vetor = [10, 20, 30];
// Saida
console.log(vetor[1]);
```

Uma matriz usa dois índices:

```typescript
// Declaracao de variaveis
let matriz: number[][];

// Inicializacao
matriz = [
    [1, 2, 3],
    [4, 5, 6]
];

// Saida
console.log(matriz[1][2]);
```

O tipo `number[][]` indica uma estrutura cujas linhas são vetores `number[]`.
O primeiro índice representa a linha; o segundo, a coluna.

## 2. Linhas, colunas e índices

![Matriz com m linhas e n colunas. As setas indicam i para o índice da linha e j para o índice da coluna.](imgs/matriz_matematica.png)

*Representação de linhas e colunas. Fonte IME-USP.*

Na figura, `m` representa a quantidade de linhas e `n` representa a
quantidade de colunas. A posição de cada elemento é identificada por
`i` (linha) e `j` (coluna).

Na notação matemática da figura, a contagem começa em `1`. Em TypeScript,
os índices dos vetores começam em `0`. A tabela mostra como isso se aplica à
matriz `2 × 3` da seção anterior.

| | coluna 0 | coluna 1 | coluna 2 |
| --- | --- | --- | --- |
| linha 0 | 1 | 2 | 3 |
| linha 1 | 4 | 5 | 6 |

- `matriz.length` informa a quantidade de linhas (`2`).
- `matriz[0].length` informa a quantidade de colunas da primeira linha (`3`).

O elemento da segunda linha e terceira coluna, escrito `a₂,₃` na notação
da figura, é acessado como `matriz[1][2]` em TypeScript. Na tabela, seu
valor é `6`. O código abaixo altera esse valor para `9` e imprime o resultado.

```typescript
// Processamento
matriz[1][2] = 9;
// Saida
console.log(matriz[1][2]);
```

## 3. Percurso com laços aninhados
O laço externo percorre as linhas; o interno percorre as colunas.

```typescript
// Declaracao de variaveis
let matriz: number[][];
let i: number;
let j: number;

// Inicializacao
matriz = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// Processamento
for (i = 0; i < matriz.length; i++) {
    for (j = 0; j < matriz[i].length; j++) {
        // Saida
        console.log("Linha " + i + ", coluna " + j + ": " + matriz[i][j]);
    }
}
```

## 4. Matriz vazia e preenchimento
Antes de preencher uma posição, é preciso criar sua linha.

```typescript
// Declaracao de variaveis
let matriz: number[][];
let i: number;
let j: number;

// Inicializacao
matriz = [];

// Processamento
for (i = 0; i < 3; i++) {
    matriz[i] = [];

    for (j = 0; j < 3; j++) {
        matriz[i][j] = i * 10 + j;
    }
}

// Saida
// A matriz preenchida fica em matriz.
```

Sem `matriz[i] = []`, a linha ainda não existe.

## 5. Leitura em uma única entrada

```typescript
// Declaracao de variaveis
let entrada: string | null;
let dados: string[];
let matriz: number[][];
let nLinhas: number;
let nColunas: number;
let indice: number;
let i: number;
let j: number;

// Inicializacao
nLinhas = 3;
matriz = [];
indice = 0;
entrada = prompt("Digite os valores separados por espaco:");

// Processamento
if (entrada !== null) {
    dados = entrada.split(" ");
    nColunas = Math.trunc(dados.length / nLinhas);

    for (i = 0; i < nLinhas; i++) {
        matriz[i] = [];

        for (j = 0; j < nColunas; j++) {
            matriz[i][j] = parseInt(dados[indice]);
            indice++;
        }
    }
}

// Saida
// A matriz lida fica em matriz se a entrada for fornecida.
```

A quantidade total de valores precisa ser compatível com o número de linhas.

## 6. Função para gerar uma matriz

```typescript
function gerarMatriz(entrada: string, nLinhas: number): number[][] {
    // Declaracao de variaveis
    let dados: string[];
    let matriz: number[][];
    let nColunas: number;
    let indice: number;
    let i: number;
    let j: number;

    // Inicializacao
    dados = entrada.split(" ");
    nColunas = Math.trunc(dados.length / nLinhas);
    matriz = [];
    indice = 0;

    // Processamento
    for (i = 0; i < nLinhas; i++) {
        matriz[i] = [];

        for (j = 0; j < nColunas; j++) {
            matriz[i][j] = parseInt(dados[indice]);
            indice++;
        }
    }

    // Saida
    return matriz;
}
```

O parâmetro textual permanece `string`; a verificação de `null` ocorre antes
da chamada.

## 7. Soma e média

```typescript
// Declaracao de variaveis
let matriz: number[][];
let soma: number;
let media: number;
let quantidade: number;
let i: number;
let j: number;

// Inicializacao
matriz = [
    [8, 7, 9],
    [6, 10, 5]
];
quantidade = 0;
soma = 0;

// Processamento
for (i = 0; i < matriz.length; i++) {
    for (j = 0; j < matriz[i].length; j++) {
        soma = soma + matriz[i][j];
        quantidade++;
    }
}

media = soma / quantidade;
// Saida
console.log("Soma: " + soma);
console.log("Media: " + media);
```

## 8. Maior valor e posição
Inicializamos o maior com o primeiro elemento existente.

```typescript
// Declaracao de variaveis
let matriz: number[][];
let maior: number;
let linhaMaior: number;
let colunaMaior: number;
let i: number;
let j: number;

// Inicializacao
matriz = [
    [12, 45, 7],
    [89, 23, 14],
    [5, 91, 30]
];
maior = matriz[0][0];
linhaMaior = 0;
colunaMaior = 0;

// Processamento
for (i = 0; i < matriz.length; i++) {
    for (j = 0; j < matriz[i].length; j++) {
        if (matriz[i][j] > maior) {
            maior = matriz[i][j];
            linhaMaior = i;
            colunaMaior = j;
        }
    }
}

// Saida
console.log("Maior valor: " + maior);
console.log("Linha: " + linhaMaior);
console.log("Coluna: " + colunaMaior);
```

## 9. Busca em matriz
A busca percorre cada posição e registra a linha e a coluna.

```typescript
// Declaracao de variaveis
let matriz: number[][];
let procurado: number;
let encontrado: boolean;
let linhaEncontrada: number;
let colunaEncontrada: number;
let i: number;
let j: number;

// Inicializacao
matriz = [
    [12, 45, 7],
    [89, 23, 14],
    [5, 91, 30]
];
procurado = 23;
encontrado = false;
linhaEncontrada = -1;
colunaEncontrada = -1;

// Processamento
for (i = 0; i < matriz.length; i++) {
    for (j = 0; j < matriz[i].length; j++) {
        if (matriz[i][j] === procurado) {
            encontrado = true;
            linhaEncontrada = i;
            colunaEncontrada = j;
        }
    }
}

// Saida
if (encontrado) {
    console.log("Valor encontrado");
    console.log("Linha: " + linhaEncontrada);
    console.log("Coluna: " + colunaEncontrada);
} else {
    console.log("Valor nao encontrado");
}
```

## 10. Soma por linha ou coluna
Para somar uma linha, fixamos `i` e variamos `j`. Para somar uma coluna,
fixamos `j` e variamos `i`. Com a matriz da seção anterior, o índice `2`
seleciona a terceira linha ou a terceira coluna, conforme o índice fixado.

```typescript
// Declaracao de variaveis
let somaLinha: number;
let somaColuna: number;

// Soma da linha de índice 2
i = 2;
somaLinha = 0;
for (j = 0; j < matriz[i].length; j++) {
    somaLinha = somaLinha + matriz[i][j];
}

// Soma da coluna de índice 2
j = 2;
somaColuna = 0;
for (i = 0; i < matriz.length; i++) {
    somaColuna = somaColuna + matriz[i][j];
}
```

A soma da terceira linha é `126` e a da terceira coluna é `51`.

## 11. Exercício de indexação por cores

![Matriz 6 × 6 com uma coluna azul, dois elementos vermelhos, seis elementos roxos e um bloco verde 2 × 2.](imgs/colorIndex.png)

Use a matriz da figura e percorra as posições destacadas de todas as cores.
Guarde os elementos azuis, vermelhos e roxos em vetores. Guarde os verdes
em uma matriz `2 × 2`, preservando as duas linhas do bloco. Ao final,
exiba as quatro estruturas no console.

| Variável | Resultado esperado |
| --- | --- |
| `azuis` | `[2, 12, 22, 32, 42, 52]` |
| `vermelhos` | `[3, 4]` |
| `roxos` | `[20, 22, 24, 40, 42, 44]` |
| `verdes` | `[[44, 45], [54, 55]]` |

```typescript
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
```

A coluna azul tem índice `2`. A seleção vermelha está na linha `0`.
Para os roxos, os índices avançam de dois em dois. No bloco verde, subtrair
`4` dos índices da matriz original faz a cópia começar em `verdes[0][0]`.

## 12. Exercícios Beecrowd

Nos exemplos a seguir, a matriz de teste é preenchida no próprio código.
As funções recebem os dados por parâmetro e retornam um número. O exemplo
formata o resultado com uma casa decimal.

### 12.1 Beecrowd 1181 — Linha na Matriz

Dada uma matriz `12 × 12` de números reais, um índice de linha de `0` a `11`
e uma operação `S` (soma) ou `M` (média), calcule o resultado usando apenas
os elementos da linha indicada. Exiba o resultado com uma casa decimal.

![Matriz 12 × 12 com a linha de índice 2 destacada em verde.](imgs/BEE_1181.png)

A linha fica fixa em `matriz[linha][j]`. O índice `j` percorre as colunas,
e a média usa a quantidade de elementos dessa linha.

```typescript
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
```

### 12.2 Beecrowd 1187 — Área Superior

Dada uma matriz `12 × 12` de números reais e uma operação `S` (soma) ou
`M` (média), calcule o resultado usando apenas os elementos estritamente
acima das diagonais principal e secundária. Exiba o resultado com uma casa
decimal.

![Matriz 12 × 12 com a área superior em verde e as diagonais em amarelo.](imgs/BEE%20_187.png)

Na linha `i`, a diagonal principal está na coluna `i` e a secundária está
na coluna `ultimaColuna - i`. A área superior contém as posições que
satisfazem `j > i && j < ultimaColuna - i`. `nTermos` conta apenas os
elementos que passam nesse teste.

```typescript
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
```

## 13. Matriz transposta
Na transposta, linhas tornam-se colunas.

```typescript
function calcularTransposta(matriz: number[][]): number[][] {
    // Declaracao de variaveis
    let transposta: number[][];
    let i: number;
    let j: number;

    // Inicializacao
    transposta = [];

    // Processamento
    for (j = 0; j < matriz[0].length; j++) {
        transposta[j] = [];

        for (i = 0; i < matriz.length; i++) {
            transposta[j][i] = matriz[i][j];
        }
    }

    // Saida
    return transposta;
}
```

Uma matriz `2 × 3` produz uma transposta `3 × 2`.

## 14. Multiplicação de matrizes
Para multiplicar `a × b`, a quantidade de colunas de `a` deve ser igual à
quantidade de linhas de `b`.

```typescript
function multiplicarMatrizes(a: number[][], b: number[][]): number[][] {
    // Declaracao de variaveis
    let resultado: number[][];
    let i: number;
    let j: number;
    let k: number;
    let soma: number;

    // Inicializacao
    resultado = [];

    // Processamento
    for (i = 0; i < a.length; i++) {
        resultado[i] = [];

        for (j = 0; j < b[0].length; j++) {
            soma = 0;

            for (k = 0; k < a[i].length; k++) {
                soma = soma + a[i][k] * b[k][j];
            }

            resultado[i][j] = soma;
        }
    }

    // Saida
    return resultado;
}
```

Esse algoritmo usa três laços porque cada elemento do resultado depende de
uma linha, de uma coluna e do percurso compartilhado por ambas.

## 15. Erros comuns

- esquecer de criar cada linha com `matriz[i] = []`;
- trocar os índices de linha e coluna;
- usar o mesmo limite nos dois laços sem verificar as dimensões;
- acessar `matriz[0]` quando a matriz está vazia;
- calcular a média sem contar os elementos;
- omitir `number[][]` nos parâmetros e retornos;
- ignorar o possível `null` de `prompt()`.

## 16. Fechamento
Nesta aula, aprendemos a:

1. declarar matrizes `number[][]`;
2. acessar posições por linha e coluna;
3. preencher e percorrer matrizes com laços aninhados;
4. calcular soma, média, maior valor e posição;
5. buscar elementos;
6. transpor e multiplicar matrizes.

## Saiba mais
- TypeScript Handbook - Arrays: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#arrays
- MDN - Array: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array
