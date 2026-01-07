// Questão 1 nível 1

 // Declare três variáveis usando `let`: `nome` (seu nome), `idade` (sua idade) e `cidade` (sua cidade). Em seguida, exiba no console uma frase no formato: "Meu nome é [nome], tenho [idade] anos e moro em [cidade]."

let nome = "Meu nome é Tiago";
// let idade = "tenho 38 anos";
let cidade = "Moro em Aquiraz";

console.log(nome);  // Meu nome é Tiago
//console.log(idade)// Tenho 38 anos 
console.log(cidade); // Moro em Aquiraz

// Questão 2  nível 1

 //Crie uma variável para cada tipo primitivo do JavaScript (String, Number, Boolean, Undefined, Null) e use `typeof` para exibir o tipo de cada uma no console.



let texto = "Olá mundo!";
let dia = 28;
let domingo = false;
let feriado 
let meuNulo 

console.log( typeof texto);
console.log( typeof dia);
console.log(typeof domingo);
console.log(typeof feriado);
console.log(typeof meuNulo);

// Questão 3 nível 1

// Crie duas variáveis numéricas `a` e `b` com valores de sua escolha. Calcule e exiba no console: a soma, a subtração, a multiplicação, a divisão e o resto da divisão entre elas.

let a = 10;
let b = 5;

let soma = a + b;
let subtracao = a - b; 
let multiplicacao = a * b; 
let divisao = a / b; 
let resto = a % b;

console.log(soma); // 15
console.log(subtracao);  // 5
console.log(multiplicacao);  // 50
console.log(divisao);  // 2
console.log(resto);   // 0

// Questão 4 nível1

 // Crie uma função chamada `saudacao` que receba um nome como parâmetro e retorne a string "Olá, [nome]! Bem-vindo(a)!".

function saudacao (nome){
  return `Olá,${nome}!bem vindo(a)!`;
   
}
console.log(saudacao("Fernando")); // Olá,Fernando!bem vindo(a)!

// Questão 5 nível 1

 // Escreva um código que verifique se o número 15 é maior que 10. Use `if/else` para exibir "Maior que 10" ou "Menor ou igual a 10".

  let numero = 15 
  if (numero  > 10 ){
}else(numero >= 10)
console.log("Maior que 10"); // Maior que 10
console.log("Maior ou igual a 10"); // Maior ou igual a 10

// Questão 6 nível 1

 // Crie uma função chamada `dobrar` que receba um número como parâmetro e retorne o dobro desse número.

function dobrar (numero){
  return numero * 2;
}
 console.log(dobrar(5));  // 10

 //  Questão 7 nível 1

  // Declare um array chamado `frutas` com 5 frutas de sua escolha. Exiba no console a primeira e a última fruta do array.

 const frutas = [ "abacate", "goiaba","acerola", "banana", "abacaxi"];

 console.log(frutas[0]); // abacate
 console.log(frutas[4]); // abacaxi

 // Questão 8 nível 1

 // Crie um objeto chamado `pessoa` com as propriedades: `nome`, `idade` e `profissao`. Exiba cada propriedade no console.
  
 const pessoa = {
   nome: "Tiago",
   idade : 38, 
   profissão : "Programador "
 };
 console.log(pessoa.nome);
 console.log(pessoa.idade); //38
 console.log(pessoa.profissao); // undefined

    // Questão 9 nível 1

    // perador ternário para verificar se uma variável `numero` (valor 7) é par ou ímpar. Armazene o resultado ("Par" ou "Ímpar") em uma variável e exiba no console.Use o o

 let num = 7;
 let resultado = num % 2 === 0 ? "par " : "impa";

 console.log(resultado); // impa

 // Questão 10 - Nível 1 

 // Crie uma função usando Arrow Function chamada `quadrado` que receba um número e retorne seu quadrado (número elevado a 2).

const quadrado = (numero) => {
     return 2 * 2;
}
  
console.log(quadrado(2)); // 4

 // Questão 11 - Nível 1

 // Declare duas variáveis booleanas `temCarteira` e `maiorDeIdade`. Use os operadores lógicos para verificar se a pessoa pode dirigir (ambas devem ser `true`).

 let temCartdeira = true ;
 let MaiorDeIdade =true ;
 let podeDirigir = temCartdeira && MaiorDeIdade;
 console.log(podeDirigir); // true

 // Questão 12 nível 1

 //  Crie uma função chamada `soma` que receba dois números como parâmetros e retorne a soma deles.

function somaValores ( valor1,valor2){
   return valor1 + valor2;
     
 }
console.log(somaValores (4,6)); // 10 

// Questão 13 - Nível 1 ⭐

// Escreva um código usando `switch` que receba um número de 1 a 7 e exiba o dia da semana correspondente (1 = Domingo, 2 = Segunda, etc.).
 
function DiaSenana(dia) {
       
     switch(dia){
        case 1:
            return "domingo";
        case 2:
            return "segunda";
        case 3 :   
            return  "terça" ; 
        case 4: 
            return "quarta";
        case 5: 
            return "quinta" ;
        case 6 :
            return "sexta"; 
        case 7:
            return   "sábado";
            default:
                return "Dia válido, incira um número de 1 a 7." ;     
    }
    
}
 const dia1 = "1 = domingo";
 const dia2 = "2 = segunda";
 const dia3 = "3 = terça";
 const dia4 = "4 = quarta";
 const dia5 = "5 = quinta";
 const dia6 = "6 =sexta";
 const dia7 = "7 =sábado";
 
 console.log(dia1); // 1 = domingo
 console.log(dia2); // 2 = segunda
 console.log(dia3); // 3 = terça
 console.log(dia4); // 4 = quarta
 console.log(dia5); // 5 = quinta
 console.log(dia6); // 6 =sexta
 console.log(dia7); // 7 =sábado

 // # Questão 14 - Nível 1 ⭐

// Crie uma constante chamada `PI` com o valor 3.14159 e uma função que calcule a área de um círculo dado o raio (Área = PI \* raio²).

const pi = 3.14159;
function calculerAreaCirculo (raio){
  return pi* (raio**2);
}
console.log(calculerAreaCirculo(10)); // 314.159

 // ### Questão 15 - Nível 1 ⭐

 //Verifique se a string "JavaScript" é igual a "javascript" usando `==` e `===`. Exiba os resultados e explique a diferença em um comentário.

 let palavra1 = "JavaScript" ;
 let palavra2 =  "javascript";

const comparacao1 = palavra1 == palavra2;
const comparacao2 = palavra1 === palavra2;

console.log(comparacao1); // false 
console.log(comparacao2); // false 

// Na palavra 1 a palavra comtém um "S" maiúsculo e na palavra 2 comtém um "s" minúsculo.

 //Questão 16 - Nível 1 ⭐

 // Crie uma função chamada `ehPositivo` que receba um número e retorne `true` se for positivo ou `false` se for negativo ou zero.

 function ehPositivo(numero){
       return numero = 15 > 10;
 }
 console.log(ehPositivo (15 > 10)); // true

  // Questão 17 - Nível 1 ⭐

  // Declare uma variável `temperatura` com valor 25. Use `if/else` para exibir "Está quente" se for maior que 30, ou "Está agradável" caso contrário.

  
  let temperatura1 = 25;

  function verifiqueTemperatura(valor){
    if( valor >= 25){
      return "Está agradável";
    }else{ 
      return "Está quente";
    } 
  }

  console.log( verifiqueTemperatura("Está agradável")); // Está quente

   // Questão 18 - Nível 1 ⭐

   //Crie uma função anônima armazenada em uma constante chamada `subtrair` que receba dois números e retorne a subtração do primeiro pelo segundo.
const subtrair = (a, b) => {
  return a -b
}
console.log(subtrair(12,10)); //  2

 // Questão 19 - Nível 1 ⭐

  // Crie um array chamado `notas` com 4 valores numéricos. Acesse e exiba no console o segundo e o terceiro elemento do array.

const notas = [7.2 , 8.0,  9.0, 5.5];

const nota0 = 7.2;
const nota1 = 8.0;
const nota2 = 9.0;
const nota3 = 5.5;
console.log(nota1,nota2); // 8 e 9

// Questão 20 - Nível 1 ⭐

 // Escreva uma função chamada `apresentar` que receba `nome` e `idade` como parâmetros e retorne: "Me chamo [nome] e tenho [idade] anos."

 function apresentar(nome,idade) {
   return `Me chamo ${nome} e tenho ${idade}anos.`;
 }
console.log(apresentar('Tiago',38)); // Me chamo Tiago e tenho 38anos.
