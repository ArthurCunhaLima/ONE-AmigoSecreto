//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let listaDeNomes = []

function adicionarAmigo() {
    const nome = document.getElementById("amigo").value;
    const resultado = document.getElementById("resultado");
    const temNome = listaDeNomes.includes(nome);
    if (nome == "" || temNome){
        resultado.innerHTML = "O nome não pode ser vazio ou repetido";
        resultado.style.color = "red";
    } else{
        listaDeNomes.push(nome)
        resultado.innerHTML = "Nome adicionado!"
        resultado.style.color = "black";
    }

}


function sortearAmigo() {
    let numeroSorteado = Math.floor((Math.random() * listaDeNomes.length));
    console.log(numeroSorteado);
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "Nome Sorteado = " + listaDeNomes[numeroSorteado];
    resultado.style.color = "green"
}

