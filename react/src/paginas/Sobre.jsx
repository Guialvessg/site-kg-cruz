import BarraDeCores from '../componentes/BarraDeCores.jsx';
import ChamadaContato from '../componentes/ChamadaContato.jsx';
import FaixaDestaques from '../componentes/FaixaDestaques.jsx';
import MarcaDagua from '../componentes/MarcaDagua.jsx';
import SecaoAnimada from '../componentes/SecaoAnimada.jsx';
import SecaoSolucoes from '../componentes/SecaoSolucoes.jsx';
import TopoPagina from '../componentes/TopoPagina.jsx';
import VideoRotativo from '../componentes/VideoRotativo.jsx';
import { empresa } from '../dados/empresa.js';
import { destaquesSobre, equipe, marcos, pilares } from '../dados/listas.js';
import { videosSobre } from '../dados/midias.js';
import { useTituloDaPagina } from '../utilidades/useTituloDaPagina.js';

export default function Sobre() {
  useTituloDaPagina(`Sobre | ${empresa.nome}`);

  return (
    <>
      <TopoPagina
        fundo={<VideoRotativo videos={videosSobre} />}
        subtitulo="Quem somos"
        titulo={
          <>
            Uma assessoria contábil pensada para o <strong>crescimento</strong> da sua empresa
          </>
        }
        texto="Conheça a história, a missão e os valores que guiam o trabalho da KG Cruz."
      />

      <FaixaDestaques
        destaques={destaquesSobre}
        chamada={{
          para: '/contato',
          linhas: 'Quer conversar com a gente?',
          destaque: 'Fale com a KG Cruz',
        }}
      />

      <BarraDeCores />

      <SecaoAnimada className="apresentacao">
        <div className="secao-topo">
          <h2>
            Contabilidade
            <br />
            com <strong>visão de negócio</strong>
          </h2>

          <div className="apresentacao-texto">
            <p>
              A KG Cruz Assessoria Contábil nasceu com o propósito de aproximar o empresário
              da sua contabilidade, trocando burocracia e linguagem complicada por clareza e
              atendimento próximo.
            </p>

            <p>
              Nosso objetivo é transformar obrigações fiscais em{' '}
              <strong>organização, previsibilidade e crescimento</strong> para o seu negócio.
            </p>
          </div>
        </div>
      </SecaoAnimada>

      <SecaoAnimada className="historia">
        <div className="secao-topo">
          <h2>
            Nossa
            <br />
            <strong>história</strong>
          </h2>

          <p>
            Uma trajetória construída com foco em{' '}
            <strong>clareza, segurança e proximidade</strong>.
          </p>
        </div>

        <div className="linha-tempo">
          {marcos.map((marco) => (
            <div className="marco" key={marco.rotulo}>
              <span className="marco-rotulo">{marco.rotulo}</span>
              <h3>{marco.titulo}</h3>
              <p>{marco.texto}</p>
            </div>
          ))}
        </div>
      </SecaoAnimada>

      <SecaoAnimada className="mvv">
        <MarcaDagua posicao="base-direita" />

        <div className="mvv-grid">
          <div className="mvv-bloco">
            <span className="subtitulo">Missão</span>
            <h3>Simplificar a contabilidade</h3>
            <p>
              Simplificar a contabilidade para o dia a dia do empresário, garantindo
              regularidade fiscal, contábil e trabalhista e oferecendo orientação clara para
              decisões de negócio.
            </p>
          </div>

          <div className="mvv-bloco">
            <span className="subtitulo">Visão</span>
            <h3>Referência em confiança</h3>
            <p>
              Ser a assessoria contábil em que o empresário confia para crescer com
              segurança, construindo relações de longo prazo.
            </p>
          </div>

          <div className="mvv-bloco">
            <span className="subtitulo">Valores</span>
            <h3>O que nos guia</h3>
            <ul>
              {pilares.map((pilar) => (
                <li key={pilar.titulo}>{pilar.titulo}</li>
              ))}
            </ul>
          </div>
        </div>
      </SecaoAnimada>

      <SecaoAnimada className="pilares">
        <div className="secao-topo">
          <h2>
            Os pilares
            <br />
            da <strong>nossa cultura</strong>
          </h2>

          <p>
            <strong>Valores que viram atitude</strong> no atendimento a cada cliente.
          </p>
        </div>

        <div className="pilares-grid">
          {pilares.map((pilar) => (
            <div
              className="pilar"
              key={pilar.titulo}
              style={{ '--fundo': pilar.fundo, '--texto': pilar.texto }}
            >
              <span className="pilar-palavra">
                {pilar.a}
                <br />
                {pilar.b}
              </span>
              <p>{pilar.frase}</p>
              <h3>{pilar.titulo}</h3>
              <span className="pilar-seta">→</span>
            </div>
          ))}
        </div>
      </SecaoAnimada>

      <SecaoAnimada className="equipe">
        <div className="secao-topo">
          <h2>
            Quem cuida
            <br />
            <strong>da sua empresa</strong>
          </h2>

          <p>
            <strong>Pessoas de verdade</strong> por trás de cada atendimento: conheça quem está
            à frente da KG Cruz.
          </p>
        </div>

        <div className="equipe-grid">
          {equipe.map((pessoa, indice) => (
            <div className="pessoa" key={indice}>
              <div className="pessoa-foto">
                {pessoa.foto ? (
                  <img src={`/images/equipe/${pessoa.foto}`} alt={pessoa.nome} loading="lazy" />
                ) : (
                  <span className="pessoa-vazia" aria-hidden="true">
                    KG
                  </span>
                )}
              </div>
              <h3>{pessoa.nome}</h3>
              <p>{pessoa.cargo}</p>
            </div>
          ))}
        </div>
      </SecaoAnimada>

      <SecaoSolucoes />

      <ChamadaContato subtitulo="Fale conosco" titulo="Vamos conversar sobre a sua empresa?">
        Entre em contato com a KG Cruz Assessoria Contábil e descubra como podemos ajudar no
        seu negócio.
      </ChamadaContato>
    </>
  );
}
