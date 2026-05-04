let amigos = [];

function adicionar () {
    let amigo = document.getElementById("nome-amigo");
    if (amigo.value == '') {
        alert("Digite o nome do amigo");
        return;
    }
    if (amigos.includes(amigo.value)) {
        alert("Amigo já adicionado");
        return;
    }
    let lista = document.getElementById("lista-amigos");
    amigos.push(amigo.value);
    console.log(lista);
    

    if (lista.textContent == '') {
        lista.textContent = amigo.value;
    } else {
        lista.textContent = lista.textContent + ',' + amigo.value;
    } 

    document.getElementById("nome-amigo").value = "";
}  

function sortear () {
    if (amigos.length < 4) {
        alert("minimo de 4 amigos para sortear");
        return;
    }
      embaralhar(amigos);
      let sorteio = document.getElementById("lista-sorteio");
      
      
      for (let i = 0; i < amigos.length; i++) { // percorre a lista de amigos
        

        if (i == amigos.length -1) { // se for o ultimo elemento da lista, ele vai sortear o primeiro elemento da lista
         sorteio.innerHTML = sorteio.innerHTML + amigos[i] + "-->" + amigos[0] + "<br>";
        }else {
         sorteio.innerHTML = sorteio.innerHTML + amigos[i] + "-->" + amigos[i + 1] + "<br>";

      }
    }

}

function embaralhar (lista) {
    for (let indice = lista.length; indice; indice--) {
       const indiceAleatorio = Math.floor(Math.random() * indice);// gera um indice aleatorio entre 0 e o indice atual

       //atribuicao por destructuring
    [lista[indice -1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice -1]];// troca o elemento do indice atual com o elemento do indice aleatorio


}
}

function reiniciar () {
    amigos = [];
    document.getElementById("lista-amigos").innerHTML = "";
    document.getElementById("lista-sorteio").innerHTML = "";
}