let numeroSecreto = Math.floor(Math.random() * 100) + 1;

function tentar() {
    let palpite = Number(document.getElementById("palpite").value);
    let mensagem = document.getElementById("mensagem");

    if (palpite === numeroSecreto) {
        mensagem.innerHTML = "🎉 Parabéns! Você acertou!";
    } else if (palpite > numeroSecreto) {
        mensagem.innerHTML = "📉 Tente um número menor";
    } else {
        mensagem.innerHTML = "📈 Tente um número maior";
    }
}