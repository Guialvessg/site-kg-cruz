// Vários vídeos empilhados; só um fica visível, e ele troca a cada 9 segundos.
import { useEffect, useState } from 'react';
import VideoDeFundo from './VideoDeFundo.jsx';
import { prefereMenosMovimento } from '../utilidades/movimento.js';

const TEMPO_DE_CADA_VIDEO = 9000; // em milissegundos (9000 = 9 segundos)

export default function VideoRotativo({ videos }) {
  const [indiceAtual, setIndiceAtual] = useState(0);

  useEffect(() => {
    if (prefereMenosMovimento() || videos.length <= 1) return;

    const relogio = setInterval(() => {
      // O "%" (resto da divisão) faz a contagem voltar a 0 depois do último.
      setIndiceAtual((indice) => (indice + 1) % videos.length);
    }, TEMPO_DE_CADA_VIDEO);

    // Limpeza: para o relógio quando o visitante sai da página.
    return () => clearInterval(relogio);
  }, [videos.length]);

  return (
    <div className="hero-video-rotator">
      {videos.map((item, indice) => (
        <VideoDeFundo
          key={item.video}
          video={item.video}
          capa={item.capa}
          className={indice === indiceAtual ? 'hero-video is-active' : 'hero-video'}
        />
      ))}
    </div>
  );
}
