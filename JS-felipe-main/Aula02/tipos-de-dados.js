// tipos de dados

//principais tipos de dados:

///String
//Representa texto. É qualquer sequência de caracteres, como "Olá" ou "123".

let nome = "matheus";
let mensagem = "ola matheus";
console.log(mensagem)
console.log(nome);

// o "typeof serve para **descobrir o tipo de um valor ou variavel"
console.log(typeof nome);


//podemos usar + para juntar strings
let saudacao = "OLA" + nome + "!";
console.log(saudacao);

//crie uma variavel chamada cidade e armazene o nome de uma cidade
// depois, exiba no console: "Eu moro em [cidade]"

let cidade = "Guarulhos";
console.log("eu moro em " + cidade + '.')
//template string
console.log(`eu moro em ${cidade}.`)

//Number
//Representa números, inteiros ou decimais, como 10, 3.14 ou -5.

let idade = 17;
let altura = 1.75;

console.log(idade);
console.log(altura);
console.log(typeof altura);


let soma = 10 + 5;
console.log(soma);

// crie uma variavel chamada `ano atual` e outra chamada `anoNascimento`
// calcule e exiba no console
let anoatual = 2026
let anoNascimento = 2008        
console.log(  anoatual - anoNascimento +  "anos");
//Boolean
//Representa um valor lógico: true (verdadeiro) ou false (falso).

let = maiorDeIdade = true;
let = menorDeidade = false;
console.log(maiorDeIdade);
console.log(menorDeidade)

let idade2 = 20;
let podeDirigir = idade2 >= 18;
console.log(  " voce pode dirigir ");
let idade3 = 12
let naopodeDirigir = idade3 <= 18;
console.log("Voce nao pode dirigir")


//PascalCase Cada palavra começa com letra maiúscula MinhaVariavel
//NomeCompleto
//CalcularTotal
//UsuarioService
class UsuarioSistema{
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
}

//snake-case nome_completo Todas as letras são minúsculas
///total_vendas
//data_nascimento
//calcular_media

//kebab-case As palavras são separadas por hífen (-)
// nao funciona como nome de variavel em js
//meu-site
//pagina-inicial
//menu-principal
//usuario-logado


//Object
//Estrutura que armazena dados em pares chave : valor, como { nome: "Ana", idade: 20 }.
let pessoa = {
    nome: "Felipe",
    idade4: 17,
    cidade:"sao paulo"

};
console.log(pessoa.nome);
console.log(pessoa.idade4);



//continuaçao aula03

//Array
//Lista ordenada de valores, acessados por índice, como [1, 2, 3] ou ["a", "b"].

//null
///Indica ausência intencional de valor (o valor existe, mas está vazio).

//Undefined
//Indica que a variável foi declarada, mas ainda não recebeu valor.



