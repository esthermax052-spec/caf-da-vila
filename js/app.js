const nome = "esther"; // string: texto
let idade = "19"; // number: número
const estudante = false; // boolean: verdadeiro ou falso
const endereco = null; // null: nenhum valor

console.log(nome);

console.log(typeof nome); //string
console.log(typeof idade); //number
console.log(typeof estudante); //boolean

const soma = 10 + 5;
const subtracao = 10 - 5;
const multiplicacao = 10*5;
const divisao = 10/ 5;

console.log(soma, subtracao, multiplicacao, divisao)

console.log(idade >= 18); //maior ou igual
console.log(idade === 18); //exatamente igual
console.log(idade !== 20); //diferente


const nota = 10;

if (nota <= 5 || nota > 9 ) {
    console.log("aluno aprovado");
} else {
    console.log("aluno reprovado");
}