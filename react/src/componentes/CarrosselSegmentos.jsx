// Cartões com foto. No computador passam sozinhos em loop (animação do CSS).
// No celular (tela de toque) viram uma faixa que se arrasta com o dedo.
import { empresa } from '../dados/empresa.js';

export default function CarrosselSegmentos({ segmentos }) {
  return (
    <>
      <div className="carrossel">
        <div className="carrossel-trilho">
          {/* A lista é desenhada 2 vezes: a segunda cópia faz o loop parecer infinito. */}
          {[0, 1].map((copia) =>
            segmentos.map((segmento) => {
              const mensagem = `Olá, gostaria de falar sobre contabilidade para o segmento: ${segmento.nome}`;

              return (
                <a
                  key={`${copia}-${segmento.nome}`}
                  className="cartao-segmento"
                  href={`${empresa.whatsappLink}?text=${encodeURIComponent(mensagem)}`}
                  target="_blank"
                  // A cópia não deve ser lida por leitores de tela nem receber foco do teclado.
                  aria-hidden={copia === 1 ? 'true' : undefined}
                  tabIndex={copia === 1 ? -1 : undefined}
                >
                  <img src={`/images/cartoes/${segmento.foto}`} alt="" loading="lazy" />
                  <span>{segmento.nome}</span>
                </a>
              );
            }),
          )}
        </div>
      </div>

      {/* Só aparece em telas de toque (o CSS esconde nas demais). */}
      <p className="carrossel-dica">Deslize para o lado para ver todos →</p>
    </>
  );
}
