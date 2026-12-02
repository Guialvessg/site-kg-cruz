import { Link } from 'react-router-dom';
import BarraDeCores from '../componentes/BarraDeCores.jsx';
import ChamadaContato from '../componentes/ChamadaContato.jsx';
import FaixaDestaques from '../componentes/FaixaDestaques.jsx';
import MarcaDagua from '../componentes/MarcaDagua.jsx';
import SecaoAnimada from '../componentes/SecaoAnimada.jsx';
import SecaoSegmentos from '../componentes/SecaoSegmentos.jsx';
import SecaoSolucoes from '../componentes/SecaoSolucoes.jsx';
import VideoRotativo from '../componentes/VideoRotativo.jsx';
import { empresa } from '../dados/empresa.js';
import { destaques, motivos } from '../dados/listas.js';
import { videosInicio } from '../dados/midias.js';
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

      <FaixaDestaques
        destaques={destaques}
        chamada={{
          para: '/#segmentos',
          linhas: 'Atendemos empresas de vários segmentos.',
          destaque: 'Veja se o seu está aqui',
        }}
      />

      <BarraDeCores />

      <SecaoSegmentos />

      <SecaoSolucoes />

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
