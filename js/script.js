function calcularCursos() {
    let natureza = Number(document.getElementById("natureza").value);
    let humanas = Number(document.getElementById("humanas").value);
    let linguagens = Number(document.getElementById("linguagens").value);
    let matematica = Number(document.getElementById("matematica").value);
    let redacao = Number(document.getElementById("redacao").value);

    let media = (natureza + humanas + linguagens + matematica + redacao) / 5;

    if (media >= 750) {
        alert("Você pode concorrer a: Medicina, Engenharia Aeronáutica e Direito");
    } 
    else if (media >= 600) {
        alert("Você pode concorrer a: Engenharia Civil, Administração e Psicologia");
    } 
    else if (media >= 450) {
        alert("Você pode concorrer a: Pedagogia, Letras e Ciências Sociais");
    } 
    else {
        alert("Infelizmente, sua nota está abaixo da nota de corte mínima");
    }
}