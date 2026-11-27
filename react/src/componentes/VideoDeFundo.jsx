import { useEffect, useRef } from 'react';
import { prefereMenosMovimento } from '../utilidades/movimento.js';

export default function VideoDeFundo({ video, capa, className = 'hero-video' }) {
  const elemento = useRef(null);

  useEffect(() => {
    // Navegadores só tocam vídeo sozinho se ele estiver sem som.
    // Garantimos isso direto no elemento antes de dar o "play".
    elemento.current.muted = true;

    if (prefereMenosMovimento()) {
      elemento.current.pause();
    } else {
      // Se o navegador bloquear (ex.: economia de dados), a capa continua na tela.
      elemento.current.play().catch(() => {});
    }
  }, []);

  return (
    <video
      ref={elemento}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      poster={capa}
    >
      <source src={video} type="video/mp4" />
    </video>
  );
}
