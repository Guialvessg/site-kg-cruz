// A faixa clara logo abaixo do topo: três destaques + uma chamada à direita.
// Usada nas páginas Início, Serviços e Sobre, com textos diferentes.
import { Link } from 'react-router-dom';
import SecaoAnimada from './SecaoAnimada.jsx';

// "chamada" recebe { para, linhas, destaque }:
//   para -> link de destino, linhas -> texto normal, destaque -> texto sublinhado
export default function FaixaDestaques({ destaques, chamada }) {
  return (
    <SecaoAnimada className="faixa">
      <div className="faixa-destaques">
        {destaques.map((destaque) => (
          <div key={destaque.titulo}>
            <h3>{destaque.titulo}</h3>
            <p>{destaque.texto}</p>
          </div>
        ))}
      </div>

      <Link className="faixa-chamada" to={chamada.para}>
        {chamada.linhas}
        <br />
        <strong>{chamada.destaque}</strong>
      </Link>
    </SecaoAnimada>
  );
}
