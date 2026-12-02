// Uma <section> que surge suavemente quando entra na tela.
// Para animar qualquer seção nova, basta usar <SecaoAnimada> no lugar de <section>.
import { useEffect, useRef, useState } from 'react';

export default function SecaoAnimada({ className, id, children }) {
  // "ref": um jeito de apontar para o elemento real que está na tela.
  const secao = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    function mostrarAoRolar() {
      // Ao trocar de página, a seção some um instante antes de o ouvinte ser desligado.
      if (!secao.current) return;

      const posicao = secao.current.getBoundingClientRect().top;

      if (posicao < window.innerHeight - 100) {
        setVisivel(true);
      }
    }

    window.addEventListener('scroll', mostrarAoRolar);
    mostrarAoRolar();

    return () => window.removeEventListener('scroll', mostrarAoRolar);
  }, []);

  // As classes "reveal" e "ativo" são as mesmas do style.css.
  const classes = `${className} reveal${visivel ? ' ativo' : ''}`;

  return (
    <section ref={secao} className={classes} id={id}>
      {/* "children" é tudo o que for escrito dentro de <SecaoAnimada>. */}
      {children}
    </section>
  );
}
