// A seção "Segmentos de atuação" inteira (título + carrossel).
// Usada nas páginas Início e Serviços.
import { segmentos } from '../dados/listas.js';
import CarrosselSegmentos from './CarrosselSegmentos.jsx';
import SecaoAnimada from './SecaoAnimada.jsx';

export default function SecaoSegmentos() {
  return (
    <SecaoAnimada className="segmentos" id="segmentos">
      <div className="secao-topo">
        <h2>
          <strong>Segmentos</strong>
          <br />
          de atuação
        </h2>

        <p>
          <strong>Contabilidade com visão de negócio</strong> para empresas de diferentes
          áreas, com atendimento próximo e linguagem clara.
        </p>
      </div>

      <CarrosselSegmentos segmentos={segmentos} />
    </SecaoAnimada>
  );
}
