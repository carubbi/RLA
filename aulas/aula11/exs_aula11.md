<img src="../imgs/UNIFOR_logo1b.png" width="400"> 

# Raciocínio Lógico Algorítmico: Aula 11
Orientador: Prof. Me Ricardo Carubbi

# Exercícios: Matrizes

## Objetivo

Praticar o uso de matrizes `number[][]` em TypeScript usando:

- arrays bidimensionais;
- acesso por `matriz[linha][coluna]`;
- `matriz.length`;
- `matriz[i].length`;
- laços `for` aninhados;
- leitura de todos os elementos da matriz em uma única entrada;
- separação dos valores com `split(" ")`;
- conversão com `parseInt` ou `parseFloat`;
- soma, média, maior valor e busca.

## Orientação

Nos exercícios 1 a 9, siga o padrão de leitura e montagem usado na aula.

- use `for`;
- acesse posições por índice;
- use `prompt` para ler os dados de entrada;
- leia todos os elementos da matriz em um único `prompt`;
- digite os valores na ordem em que aparecem ao percorrer a matriz em ordem por linhas;
- separe os valores da entrada com `split(" ")`;
- informe apenas `nLinhas` no código e deduza `nColunas` usando `dados.length / nLinhas`;
- evite `map`, `filter`, `reduce`, `forEach` e `push`;
- separe entrada, processamento e saída.

Na indexação por cores e nos dois exercícios Beecrowd, use os dados
definidos no código.

## 1. Criando e exibindo uma matriz 2x3

Leia todos os elementos de uma matriz 2x3 usando um único `prompt`.

Digite os valores separados por espaço, em ordem por linhas.

No código, use `nLinhas = 2` e deduza `nColunas`.

Exemplo de entrada:

```text
1 2 3 4 5 6
```

Use `split(" ")` para separar os valores da entrada.

Depois, exiba todos os valores usando dois laços `for`.

## 2. Acessando posições específicas

Leia todos os elementos de uma matriz 2x3 usando um único `prompt`.

No código, use `nLinhas = 2` e deduza `nColunas`.

Depois, exiba:

- o valor da linha `0`, coluna `0`;
- o valor da linha `0`, coluna `2`;
- o valor da linha `1`, coluna `1`;
- o valor da linha `1`, coluna `2`.

Depois, altere o valor da linha `1`, coluna `2` para `9` e exiba novamente a matriz inteira.

## 3. Lendo uma matriz 3x3

Leia uma matriz 3x3.

Todos os elementos devem ser digitados em um único `prompt`, separados por espaço.

No código, use `nLinhas = 3` e deduza `nColunas`.

Exemplo:

```text
1 2 3 4 5 6 7 8 9
```

Use `split(" ")` para separar os valores da entrada.

Depois, exiba todos os valores da matriz.

## 4. Soma de todos os elementos

Leia uma matriz 3x3 de números inteiros e calcule a soma de todos os elementos.

Todos os elementos devem ser lidos em um único `prompt` e separados com `split(" ")`.

No código, use `nLinhas = 3` e deduza `nColunas`.

Exemplo:

```text
1 2 3 4 5 6 7 8 9
```

Saída esperada:

```text
Soma: 45
```

## 5. Média geral da matriz

Leia uma matriz 2x3 de números reais e calcule a média geral dos elementos.

Todos os elementos devem ser lidos em um único `prompt` e separados com `split(" ")`.

No código, use `nLinhas = 2` e deduza `nColunas`.

Exemplo:

```text
8.0 7.0 9.0 6.0 10.0 5.0
```

Saída esperada:

```text
Media: 7.5
```

## 6. Maior valor e posição

Leia uma matriz 3x3 de números inteiros.

Todos os elementos devem ser lidos em um único `prompt` e separados com `split(" ")`.

No código, use `nLinhas = 3` e deduza `nColunas`.

Depois, encontre:

- o maior valor;
- a linha onde ele aparece;
- a coluna onde ele aparece.

Exemplo:

```text
12 45 7 89 23 14 5 91 30
```

Saída esperada:

```text
Maior valor: 91
Linha: 2
Coluna: 1
```

## 7. Busca em matriz

Leia uma matriz 3x3 de números inteiros e depois leia um valor procurado.

Todos os elementos da matriz devem ser lidos em um único `prompt` e separados com `split(" ")`.

O valor procurado também deve ser lido com `prompt`.

No código, use `nLinhas = 3` e deduza `nColunas`.

Informe se o valor aparece na matriz.

Se aparecer, informe a linha e a coluna da ocorrência encontrada.

Exemplo:

```text
Matriz:
12 45 7 89 23 14 5 91 30

Valor procurado:
23
```

Saída esperada:

```text
Valor encontrado
Linha: 1
Coluna: 1
```

## 8. Soma de cada linha

Leia uma matriz 3x3 de números inteiros.

Todos os elementos devem ser lidos em um único `prompt` e separados com `split(" ")`.

No código, use `nLinhas = 3` e deduza `nColunas`.

Depois, calcule e exiba a soma de cada linha separadamente.

Exemplo:

```text
1 2 3 4 5 6 7 8 9
```

Saída esperada:

```text
Soma da linha 0: 6
Soma da linha 1: 15
Soma da linha 2: 24
```

## 9. Soma de cada coluna

Leia uma matriz 3x3 de números inteiros.

Todos os elementos devem ser lidos em um único `prompt` e separados com `split(" ")`.

No código, use `nLinhas = 3` e deduza `nColunas`.

Use a função `gerarMatriz(entrada, nLinhas)` para criar a matriz antes de calcular as somas.

Depois, calcule e exiba a soma de cada coluna separadamente.

Exemplo:

```text
1 2 3 4 5 6 7 8 9
```

Saída esperada:

```text
Soma da coluna 0: 12
Soma da coluna 1: 15
Soma da coluna 2: 18
```

Solução de referência:

- `11_exercicio9_soma_colunas_funcao.ts`

## 10. Exercício de indexação por cores

![Matriz 6 × 6 com posições destacadas em azul, vermelho, roxo e verde.](imgs/colorIndex.png)

Use a matriz da figura, com os valores já definidos no código. Percorra
as posições por índice para preencher as quatro estruturas de resposta
na mesma execução. Guarde azuis, vermelhos e roxos em vetores `number[]`
e preserve a forma do bloco verde em uma matriz `number[][]`. Ao final,
exiba as quatro estruturas no console.

```typescript
// Declaracao de variaveis
let matriz: number[][];

// Inicializacao
matriz = [
    [0, 1, 2, 3, 4, 5],
    [10, 11, 12, 13, 14, 15],
    [20, 21, 22, 23, 24, 25],
    [30, 31, 32, 33, 34, 35],
    [40, 41, 42, 43, 44, 45],
    [50, 51, 52, 53, 54, 55]
];
```

### 10.1 Gerando a matriz por função

Como variação, crie uma função `gerarMatrizPorDimensoes` que recebe
`nLinhas` e `nColunas`. Preencha cada posição com `matriz[i][j] = i * 10 + j`.
Use `gerarMatrizPorDimensoes(6, 6)` para obter a matriz da figura.

### 10.2 Elementos azuis

Fixe `j = 2` e percorra as linhas para preencher `azuis`.

O resultado esperado é `[2, 12, 22, 32, 42, 52]`.

### 10.3 Elementos vermelhos

Fixe a linha `0` e percorra as colunas de `3` a `4` para preencher `vermelhos`.

O resultado esperado é `[3, 4]`.

### 10.4 Elementos roxos

Percorra as linhas `2` e `4` e as colunas `0`, `2` e `4` para preencher `roxos`
em ordem de linhas.

O resultado esperado é `[20, 22, 24, 40, 42, 44]`.

### 10.5 Elementos verdes

Copie as linhas `4` e `5` e as colunas `4` e `5` para `verdes`, mantendo
a disposição `2 × 2` do bloco.

O resultado esperado é `[[44, 45], [54, 55]]`.

O valor `44` pertence tanto à seleção roxa quanto à verde.

[Solução de referência](12_exercicio10_indexacao_cores_funcao.ts)

## 11. Beecrowd 1181 - Linha na Matriz

Dada uma matriz `12 × 12` de números reais, um índice de linha de `0` a `11`
e uma operação `S` (soma) ou `M` (média), calcule o resultado usando apenas
os elementos da linha indicada.

Passe `matriz`, `linha` e `operacao` para a função `calcularLinha`. Fixe
a linha e percorra suas colunas com `matriz[linha][j]`. Formate o resultado
com uma casa decimal.

Para testar, preencha a matriz por linhas com os números de `1` a `144`.
Com `linha = 2` e `operacao = "S"`, a saída esperada é `366.0`.

[Solução de referência](08_beecrowd_1181.ts)

## 12. Beecrowd 1187 - Área Superior

Resolva este desafio depois do 1181.

Dada uma matriz `12 × 12` de números reais e uma operação `S` (soma) ou
`M` (média), calcule o resultado usando apenas os elementos estritamente
acima das diagonais principal e secundária.

Passe `matriz` e `operacao` para a função `calcularAreaSuperior`. Percorra
a matriz e selecione as posições em que `j > i && j < ultimaColuna - i`.
Para calcular a média, divida a soma por `nTermos`, a quantidade de posições
selecionadas. Formate o resultado com uma casa decimal.

Use a mesma matriz de teste do 1181. Com `operacao = "M"`, a saída esperada
é `22.5`.

[Solução de referência](09_beecrowd_1187.ts)

## 13. Exercícios complementares resolvidos

Os exercícios abaixo são complementares. Eles devem ser estudados depois dos exercícios principais da aula.

### 13.1 Transposta de uma matriz

Crie uma função chamada `calcularTransposta`.

A função deve receber uma matriz e retornar sua transposta.

Exemplo:

```text
Matriz original:
1 2 3
4 5 6

Matriz transposta:
1 4
2 5
3 6
```

Solução de referência:

- `13_transposta_matriz.ts`

### 13.2 Multiplicação de matrizes

Crie uma função chamada `multiplicarMatrizes`.

A função deve receber duas matrizes e retornar o resultado da multiplicação.

Use como exemplo:

```typescript
// Inicializacao
a = [
    [1, 2, 3],
    [4, 5, 6]
];

b = [
    [7, 8],
    [9, 10],
    [11, 12]
];
```

Resultado esperado:

```text
58 64
139 154
```

Solução de referência:

- `14_multiplicacao_matrizes.ts`

## Progressão sugerida

Para estudar, resolva nesta ordem:

1. Exercícios 1, 2 e 3 para consolidar criação, acesso e leitura.
2. Exercícios 4 e 5 para praticar acumuladores.
3. Exercícios 6 e 7 para praticar comparação e busca.
4. Exercícios 8 e 9 para reforçar linha e coluna.
5. Exercício 10 para treinar indexação visual.
6. Beecrowd 1181.
7. Beecrowd 1187 como desafio.
8. Exercícios complementares de transposta e multiplicação.

## Fontes

- Categoria Iniciante do Beecrowd: https://judge.beecrowd.com/pt/problems/index/1

## Exercícios realocados após a introdução de matrizes

- `2168` Crepúsculo em Portland: compara blocos de quatro posições de uma matriz.
- `2542` Iu-Di-Oh!: armazena cartas e atributos em matrizes.
