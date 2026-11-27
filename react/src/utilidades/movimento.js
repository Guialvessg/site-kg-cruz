// Algumas pessoas ativam "reduzir movimento" no computador ou no celular
// (por tontura, enjoo etc.). Nesse caso, o site não toca os vídeos.
export function prefereMenosMovimento() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
