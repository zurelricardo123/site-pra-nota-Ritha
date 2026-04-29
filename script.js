function m() {
    let nome = document.getElementById('nome').value;
    let anime = ["Hello Kitty"];
    let sugestao = desenho[Math.floor(Math.random() * desenho.length)];

    if (nome !== "") {
        document.getElementById('titulo').innerText = `Opa, ${nome}! Que tal assistir ${sugestao} hoje?`;
    }
}
