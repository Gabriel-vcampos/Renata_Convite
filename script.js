// ===== VARIÁVEIS GLOBAIS =====
let isEnvelopeOpen = false;

// ===== ELEMENTOS =====
const envelope        = document.getElementById('envelope');
const sealTrigger     = document.getElementById('seal-trigger');
const envelopeScreen  = document.getElementById('envelope-screen');
const inviteCard      = document.getElementById('invite-card');
const closeInvite     = document.getElementById('close-invite');
const particleContainer = document.getElementById('particle-container');
const hintText        = document.getElementById('hint-text');

// ===== PARTÍCULAS DOURADAS =====
function createParticles() {
  const symbols = ['✦', '✧', '·', '❖', '✶', '⋆', '✵', '✴'];
  for (let i = 0; i < 80; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    // Posição e timing variados
    p.style.top    = (Math.random() * 100) + '%';
    p.style.left   = (Math.random() * -10 - 5) + '%';
    p.style.animationDelay    = (Math.random() * 20) + 's';
    p.style.animationDuration = (10 + Math.random() * 10) + 's';
    p.style.fontSize  = (0.5 + Math.random() * 1.0) + 'rem';
    p.style.opacity   = 0.4 + Math.random() * 0.5;

    particleContainer.appendChild(p);
  }
}

// ===== ABRIR ENVELOPE =====
function openEnvelope() {
  if (isEnvelopeOpen) return;
  isEnvelopeOpen = true;

  sealTrigger.classList.add('hide');
  envelope.classList.add('open');

  setTimeout(() => {
    envelopeScreen.style.display = 'none';
    inviteCard.classList.add('visible');
  }, 850);
}

// ===== FECHAR CONVITE =====
function closeInviteCard() {
  inviteCard.classList.remove('visible');

  setTimeout(() => {
    envelopeScreen.style.display = 'block';
    envelope.classList.remove('open');
    sealTrigger.classList.remove('hide');
    isEnvelopeOpen = false;
  }, 550);
}

// ===== EVENT LISTENERS =====
sealTrigger.addEventListener('click', openEnvelope);
closeInvite.addEventListener('click', closeInviteCard);

// Fecha ao clicar fora do convite
inviteCard.addEventListener('click', (e) => {
  if (e.target === inviteCard) closeInviteCard();
});

// ===== INICIALIZAÇÃO =====
createParticles();

// Mostrar dica após 2s
setTimeout(() => {
  if (hintText) hintText.classList.add('show');
}, 2000);

console.log('🎂 Convite Renata & Renato — 45 Anos carregado!');