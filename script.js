// Configurações iniciais
const MAX_TENTATIVAS = 10;

let numeroSecreto;
let tentativasRestantes;
let jogoAtivo = true;

// Elementos do DOM
const inputPalpite = document.getElementById('inputPalpite');
const btnChutar = document.getElementById('btnChutar');
const btnReiniciar = document.getElementById('btnReiniciar');
const mensagemEl = document.getElementById('mensagem');
const restantesEl = document.getElementById('restantes');
const maxTentEl = document.getElementById('maxTentativas');

// Inicializa o jogo
function iniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1; // 1..100
  tentativasRestantes = MAX_TENTATIVAS;
  jogoAtivo = true;
  inputPalpite.value = '';
  mensagemEl.textContent = 'Boa sorte — faça seu primeiro palpite!';
  mensagemEl.className = 'mensagem';
  restantesEl.textContent = tentativasRestantes;
  maxTentEl.textContent = MAX_TENTATIVAS;
  inputPalpite.disabled = false;
  btnChutar.disabled = false;
  // Para debug: console.log('Número secreto:', numeroSecreto);
}

// Função que roda ao clicar em "Chutar"
function chutar() {
  if (!jogoAtivo) return;

  const valor = inputPalpite.value;
  const palpite = Number(valor);

  // Validação básica
  if (!valor || isNaN(palpite)) {
    mensagemEl.textContent = 'Digite um número válido.';
    mensagemEl.className = 'mensagem error';
    return;
  }
  if (palpite < 1 || palpite > 100) {
    mensagemEl.textContent = 'O palpite deve ser entre 1 e 100.';
    mensagemEl.className = 'mensagem warning';
    return;
  }

  // Processa tentativa
  tentativasRestantes--;
  restantesEl.textContent = tentativasRestantes;

  if (palpite === numeroSecreto) {
    mensagemEl.textContent = `🎉 Você acertou! O número era ${numeroSecreto}.`;
    mensagemEl.className = 'mensagem success';
    encerrarJogo();
    return;
  }

  // Se errou, dar dica
  if (palpite < numeroSecreto) {
    mensagemEl.textContent = '🔼 O número secreto é MAIOR.';
    mensagemEl.className = 'mensagem warning';
  } else {
    mensagemEl.textContent = '🔽 O número secreto é MENOR.';
    mensagemEl.className = 'mensagem warning';
  }

  // Verifica se acabou as tentativas
  if (tentativasRestantes <= 0) {
    mensagemEl.textContent = `💥 Você perdeu! O número secreto era ${numeroSecreto}.`;
    mensagemEl.className = 'mensagem error';
    encerrarJogo();
  }
}

// Finaliza o jogo (desabilita entrada)
function encerrarJogo() {
  jogoAtivo = false;
  inputPalpite.disabled = true;
  btnChutar.disabled = true;
}

// Reinicia ao clicar no botão
btnReiniciar.addEventListener('click', () => iniciarJogo());
btnChutar.addEventListener('click', () => chutar());

// Permitir apertar Enter para chutar
inputPalpite.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') chutar();
});

// Inicializa na carga da página
iniciarJogo();
