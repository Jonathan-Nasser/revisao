console.log("Trabalhando com variáveis");

const idade = 44;
const myString = `Minha idade é  ${idade}`;

console.log(myString);

const produto = {
    descrição: "Camiseta",
    preço: 29.9,
    tamanho: "M"
}

console.log(produto);

const usuarios = [
    {
        nome: "Diego",
        idade: 23
    },
    {
        nome: "Gabriel",
        idade: 14
    }
    ,
    {
        nome: "Lucas",
        idade: 30
    }
]

console.log(usuarios);
console.log(usuarios[2]);

usuarios[1].nome = "Emillie";
console.log(usuarios);
console.log(usuarios[1].idade);

const notaDoAluno = 5;
const notaDeCorte = 7;

if (notaDoAluno >= notaDeCorte) {
    console.log("Aluno aprovado");
} else {
    console.log("Aluno reprovado");
}