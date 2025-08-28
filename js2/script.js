


// getElementById -> Traz UM elemento pelo ID
// getElementByClassName -> Traz TODOS os elementos com essa classe
// getElementByTagName -> Traz TODOS os elementos com essa TAG
// getElementByName -> Traz TODOS os elementos com esse NAME

// querySelector -> Traz UM elemento, o PRIMEIRO que encontrar
// querySelectorAll -> Traz TODOS os elementos que encontrar

// Alterando textos & HTML no JavaScript

// console.log(element.textContent)  // SÓ HTML

// console.log(element.innerText)    // LEVA EM CONTA O CSS

// console.log(element.innerHTML)    // TRÁS TUDO e aceita colocar tags HTML

const elemento = document.querySelector(".teste");

// elemento.innerHTML = "Testando a inclusão de tags --> <b>Olá mundo</b>";

console.log(elemento.textContent);
console.log(elemento.innerText);
console.log(elemento.innerHTML);

//alterando o estilo via JS

const botao = document.querySelector(".botao");

botao.style.fontSize = "20px";
botao.style.backgroundColor = "blue";
botao.style.color = "white";
botao.style.padding = "10px 40px";


//Eventos

const input = document.querySelector("#input");
const mudar = document.querySelector ("#paragrafo");

function cliqueiNoBotao() {
    console.log(`Texto digitado: ${input.value}`);  
    mudar.textContent = `Texto alterado para: ${input.value}`;
    
}
function digitouNoInput() {
    console.log(input.value);
}