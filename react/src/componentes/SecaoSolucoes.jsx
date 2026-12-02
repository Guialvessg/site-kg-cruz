// A seção "Nossas soluções" inteira (título + cartões dos serviços).
// Usada nas páginas Início e Sobre.
import { Link } from 'react-router-dom';
import { servicos } from '../dados/servicos.js';
import SecaoAnimada from './SecaoAnimada.jsx';

export default function SecaoSolucoes() {
  return (
    <SecaoAnimada className="solucoes" id="solucoes">
      <div className="solucoes-decoracao" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="secao-topo">
        <h2>
          Nossas
          <br />
          <strong>soluções</strong>
        </h2>

        <div className="solucoes-aviso">
          <p>Não sabe exatamente o que precisa?</p>
          <Link className="botao-servico" to="/contato">
            Entre em contato
          </Link>
        </div>
      </div>

      <div className="solucoes-grid">
        {servicos.map((servico) => (
          <Link
            className="solucao"
            key={servico.id}
            to={`/servicos#${servico.id}`}
            style={{ '--cor': servico.cartao.cor }}
          >
            <span className="solucao-quadro"></span>
            <h3>{servico.cartao.titulo}</h3>
            <p>{servico.cartao.subtitulo}</p>
            <img src={`/images/cartoes/${servico.cartao.foto}`} alt="" loading="lazy" />
          </Link>
        ))}
      </div>
    </SecaoAnimada>
  );
}
