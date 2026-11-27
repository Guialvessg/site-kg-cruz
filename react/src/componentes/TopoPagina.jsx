// O topo das páginas internas (Serviços, Sobre e Contato).
import MarcaDagua from './MarcaDagua.jsx';

// "fundo" recebe o que vai atrás do texto: um carrossel de fotos ou um vídeo.
export default function TopoPagina({ fundo, subtitulo, titulo, texto }) {
  return (
    <section className="pagina-hero">
      {fundo}
      <div className="pagina-hero-overlay"></div>

      <MarcaDagua posicao="topo-esquerda" />

      <span className="subtitulo">{subtitulo}</span>
      <h2>{titulo}</h2>
      <p>{texto}</p>
    </section>
  );
}
