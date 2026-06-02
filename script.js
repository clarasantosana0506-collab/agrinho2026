let pontuacao = 0;

function resposta(tipo) {
    const resultado = document.getElementById('resultado');
    const pontos = document.getElementById('pontuacao');

    if(tipo === 'certa') {
        resultado.innerText = '✅ Parabéns! Isso ajuda o planeta!';
        resultado.style.color = 'green';
        pontuacao += 10;
    } else {
        resultado.innerText = '❌ Ops! Isso não ajuda. Tente outra vez!';
        resultado.style.color = 'red';
    }
    pontos.innerText = 'Pontuação: ' + pontuacao;
}