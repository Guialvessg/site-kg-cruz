import { Link } from 'react-router-dom';
import ChamadaContato from '../componentes/ChamadaContato.jsx';
import MarcaDagua from '../componentes/MarcaDagua.jsx';
import SecaoAnimada from '../componentes/SecaoAnimada.jsx';
import VideoRotativo from '../componentes/VideoRotativo.jsx';
import { empresa } from '../dados/empresa.js';
import { destaques, motivos } from '../dados/listas.js';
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

          <h2>Contabilidade inteligente para empresas que querem crescer com segurança.</h2>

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

        <div className="hero-card">
          <h3>Atendimento consultivo</h3>
          <p>Mais clareza, segurança e estratégia para a rotina da sua empresa.</p>
        </div>
      </section>

      <SecaoAnimada className="destaques">
        {destaques.map((destaque) => (
          <div key={destaque.titulo}>
            <h3>{destaque.titulo}</h3>
            <p>{destaque.texto}</p>
          </div>
        ))}
      </SecaoAnimada>

      <SecaoAnimada className="servicos" id="servicos">
        <span className="subtitulo">O que fazemos</span>
        <h2>Nossos serviços</h2>

        <div className="cards">
          {servicos.map((servico) => (
            <div className="card" key={servico.titulo}>
              <div className="card-icon">{servico.icone}</div>
              <h3>{servico.titulo}</h3>
              <p>{servico.resumo}</p>
            </div>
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
