let estadoAtual = 'vermelho';  

const semaforo = {
    vermelho: document.getElementById('vermelho'),
    amarelo: document.getElementById('amarelo'),
    verde: document.getElementById('verde')
};

const botao = document.getElementById('botao');

function alterarCor() {
    
    semaforo.vermelho.style.opacity = 0.3;
    semaforo.amarelo.style.opacity = 0.3;
    semaforo.verde.style.opacity = 0.3;

    if (estadoAtual === 'vermelho') {
        semaforo.verde.style.opacity = 1;
        estadoAtual = 'verde';
    } else if (estadoAtual === 'verde') {
        semaforo.amarelo.style.opacity = 1;
        estadoAtual = 'amarelo';
    } else if (estadoAtual === 'amarelo') {
        semaforo.vermelho.style.opacity = 1;
        estadoAtual = 'vermelho';
    }
}

botao.addEventListener('click', alterarCor);
