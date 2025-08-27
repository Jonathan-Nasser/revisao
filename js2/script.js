
// getElementById -> Traz UM elemento pelo ID
// getElementByClassName -> Traz TODOS os elementos com essa classe
// getElementByTagName -> Traz TODOS os elementos com essa TAG
// getElementByName -> Traz TODOS os elementos com esse NAME

// querySelector -> Traz UM elemento, o PRIMEIRO que encontrar
// querySelectorAll -> Traz TODOS os elementos que encontrar


// console.log(element.textContent)  // SÓ HTML

// console.log(element.innerText)    // LEVA EM CONTA O CSS

// console.log(element.innerHTML)    // TRÁS TUDO

const elemento = document.querySelector(".teste");

console.log(elemento.textContent);
console.log(elemento.innerText);
console.log(elemento.innerHTML);






