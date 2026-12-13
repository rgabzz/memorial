document.documentElement.classList.add('js');

// Animação de entrada e destaque do ano atual no menu
const links = document.querySelectorAll('nav a');
const aparecer = new IntersectionObserver((itens) => {
  itens.forEach((item) => item.isIntersecting && item.target.classList.add('visivel'));
});
const marcar = new IntersectionObserver((itens) => {
  itens.forEach((item) => {
    if (!item.isIntersecting) return;
    links.forEach((a) => a.classList.toggle('ativo', a.hash === '#' + item.target.id));
  });
}, { rootMargin: '-30% 0px -60% 0px' });
document.querySelectorAll('.ano').forEach((secao) => {
  aparecer.observe(secao);
  marcar.observe(secao);
});

// Visor de fotos
const visor = document.querySelector('#visor');
const botoes = [...document.querySelectorAll('.abrir')];
let atual = 0;

function mostrar(indice) {
  atual = (indice + botoes.length) % botoes.length;
  const foto = botoes[atual].querySelector('img');
  visor.querySelector('img').src = foto.src;
  visor.querySelector('img').alt = foto.alt;
  visor.querySelector('p').textContent = botoes[atual].nextElementSibling.textContent;
}

botoes.forEach((botao, i) => botao.addEventListener('click', () => {
  mostrar(i);
  visor.showModal();
}));
visor.querySelectorAll('[data-passo]').forEach((b) =>
  b.addEventListener('click', () => mostrar(atual + Number(b.dataset.passo))));
visor.querySelector('[data-fechar]').addEventListener('click', () => visor.close());
visor.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') mostrar(atual - 1);
  if (e.key === 'ArrowRight') mostrar(atual + 1);
});
