// Alterna os vídeos do topo da página: um de cada vez, trocando a cada 9 segundos.
// Usado nas páginas Início, Serviços e Sobre (todas têm um ".hero-video-rotator").
const videosDoTopo = document.querySelectorAll('.hero-video-rotator .hero-video');

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // Quem pediu menos movimento no aparelho não vê os vídeos andando.
  videosDoTopo.forEach((video) => video.pause());
} else if (videosDoTopo.length > 1) {
  let indiceAtual = 0;

  setInterval(() => {
    videosDoTopo[indiceAtual].classList.remove('is-active');
    indiceAtual = (indiceAtual + 1) % videosDoTopo.length;
    videosDoTopo[indiceAtual].classList.add('is-active');
  }, 9000);
}
