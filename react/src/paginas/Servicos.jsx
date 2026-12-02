import BarraDeCores from '../componentes/BarraDeCores.jsx';
import ChamadaContato from '../componentes/ChamadaContato.jsx';
import FaixaDestaques from '../componentes/FaixaDestaques.jsx';
import SecaoAnimada from '../componentes/SecaoAnimada.jsx';
import SecaoSegmentos from '../componentes/SecaoSegmentos.jsx';
import TopoPagina from '../componentes/TopoPagina.jsx';
import VideoRotativo from '../componentes/VideoRotativo.jsx';
import { empresa } from '../dados/empresa.js';
import { destaquesServicos, etapas } from '../dados/listas.js';
import { videosServicos } from '../dados/midias.js';
import { servicos } from '../dados/servicos.js';
import { useTituloDaPagina } from '../utilidades/useTituloDaPagina.js';

export default function Servicos() {
  useTituloDaPagina(`Serviços | ${empresa.nome}`);

  return (
    <>
      <TopoPagina
        fundo={<VideoRotativo videos={videosServicos} />}
        subtitulo="Nossos Serviços"
        titulo={
          <>
            Soluções contábeis <strong>completas</strong> para a sua empresa
          </>
        }
        texto="Atendimento estratégico para abertura, organização, regularização e crescimento empresarial."
      />

      <FaixaDestaques
        destaques={destaquesServicos}
        chamada={{
          para: '/contato',
          linhas: 'Não sabe qual serviço escolher?',
          destaque: 'Fale com a gente',
        }}
      />

      <BarraDeCores />

      <section className="servicos-lista">
        <div className="secao-topo">
          <h2>
            Nossos
            <br />
            <strong>serviços</strong>
          </h2>

          <p>
            <strong>Do primeiro CNPJ à consultoria tributária:</strong> cada serviço pensado
            para acompanhar a sua empresa em todas as fases.
          </p>
        </div>

        {servicos.map((servico, indice) => (
          <article
            className="servico-destaque"
            id={servico.id}
            key={servico.id}
            style={{ '--cor': servico.cor }}
          >
            <div className="servico-destaque-texto">
              <span className="solucao-quadro"></span>
              <span className="servico-numero">0{indice + 1}</span>
              <h3>{servico.titulo}</h3>
              <p>{servico.descricao}</p>

              <ul className="servico-inclui">
                {servico.inclui.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <a className="botao-servico" href={empresa.whatsappLink} target="_blank">
                {servico.textoBotao}
              </a>
            </div>

            <div className="servico-destaque-foto">
              <img src={`/images/cidades/${servico.foto}`} alt="" loading="lazy" />
            </div>
          </article>
        ))}
      </section>

      <SecaoAnimada className="etapas">
        <div className="secao-topo">
          <h2>
            Como
            <br />
            <strong>funciona</strong>
          </h2>

          <p>
            <strong>Um caminho simples</strong> para colocar a contabilidade da sua empresa em
            ordem.
          </p>
        </div>

        <div className="etapas-grid">
          {etapas.map((etapa, indice) => (
            <div className="etapa" key={etapa.titulo}>
              <span className="etapa-numero">0{indice + 1}</span>
              <h3>{etapa.titulo}</h3>
              <p>{etapa.texto}</p>
            </div>
          ))}
        </div>
      </SecaoAnimada>

      <SecaoSegmentos />

      <ChamadaContato subtitulo="Fale conosco" titulo="Pronto para escolher o serviço certo?">
        Conte para a KG Cruz Assessoria Contábil o momento da sua empresa e receba uma
        orientação personalizada.
      </ChamadaContato>
    </>
  );
}
