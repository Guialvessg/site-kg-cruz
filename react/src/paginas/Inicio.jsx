import { Link } from 'react-router-dom';
import BarraDeCores from '../componentes/BarraDeCores.jsx';
import CarrosselSegmentos from '../componentes/CarrosselSegmentos.jsx';
import ChamadaContato from '../componentes/ChamadaContato.jsx';
import MarcaDagua from '../componentes/MarcaDagua.jsx';
import SecaoAnimada from '../componentes/SecaoAnimada.jsx';
import VideoRotativo from '../componentes/VideoRotativo.jsx';
import { empresa } from '../dados/empresa.js';
import { destaques, motivos, segmentos } from '../dados/listas.js';
import { videosInicio } from '../dados/midias.js';
import { servicos } from '../dados/servicos.js';
import { useTituloDaPagina } from '../utilidades/useTituloDaPagina.js';

// Em JSX, "class" do HTML vira "className", e o código JavaScript vai entre { }.
export default function Inicio() {
  useTituloDaPagina(empresa.nome);

  return (
    <>
      <section className="hero" id="inicio">
        <VideoRotativo videos={videosInicio} />
        <div className="hero-overlay"></div>

        <MarcaDagua posicao="topo-esquerda" />

        <div className="hero-text">
          <span>Assessoria Contábil Estratégica</span>

          <h2>
            Contabilidade <strong>inteligente</strong> para empresas que querem crescer com{' '}
            <strong>segurança.</strong>
          </h2>

          <p>
            Soluções contábeis, fiscais e empresariais para manter sua empresa regular,
            organizada e preparada para tomar decisões melhores.
          </p>

          <div className="hero-buttons">
            <a className="botao" href={empresa.whatsappLink} target="_blank">
              Falar com especialista
            </a>
            <Link className="botao-secundario" to="/servicos">
              Conhecer serviços
            </Link>
          </div>
        </div>
      </section>

      <SecaoAnimada className="faixa">
        <div className="faixa-destaques">
          {destaques.map((destaque) => (
            <div key={destaque.titulo}>
              <h3>{destaque.titulo}</h3>
              <p>{destaque.texto}</p>
            </div>
          ))}
        </div>

        <Link className="faixa-chamada" to="/#segmentos">
          Atendemos empresas de vários segmentos.
          <br />
          <strong>Veja se o seu está aqui</strong>
        </Link>
      </SecaoAnimada>

      <BarraDeCores />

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

      <SecaoAnimada className="sobre" id="sobre">
        <MarcaDagua posicao="base-direita" />

        <div className="sobre-text">
          <span className="subtitulo">Sobre a KG Cruz</span>
          <h2>Contabilidade com visão de negócio.</h2>

          <p>
            A KG Cruz Assessoria Contábil atua com atendimento próximo, linguagem clara e
            foco em soluções práticas para empresários.
          </p>

          <p>
            Nosso objetivo é simplificar a contabilidade e transformar obrigações fiscais em
            organização, previsibilidade e crescimento.
          </p>
        </div>

        <div className="sobre-box">
          <h3>Por que escolher a KG Cruz?</h3>
          <ul>
            {motivos.map((motivo) => (
              <li key={motivo}>{motivo}</li>
            ))}
          </ul>
        </div>
      </SecaoAnimada>

      <ChamadaContato
        id="contato"
        subtitulo="Fale conosco"
        titulo="Pronto para organizar sua empresa?"
      >
        Fale com a KG Cruz Assessoria Contábil e receba uma orientação personalizada para o
        seu negócio.
      </ChamadaContato>
    </>
  );
}
