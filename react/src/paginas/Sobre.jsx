import CarrosselFotos from '../componentes/CarrosselFotos.jsx';
import ChamadaContato from '../componentes/ChamadaContato.jsx';
import MarcaDagua from '../componentes/MarcaDagua.jsx';
import SecaoAnimada from '../componentes/SecaoAnimada.jsx';
import TopoPagina from '../componentes/TopoPagina.jsx';
import { empresa } from '../dados/empresa.js';
import { missao, valores } from '../dados/listas.js';
import { fotosSobre } from '../dados/midias.js';
import { useTituloDaPagina } from '../utilidades/useTituloDaPagina.js';

export default function Sobre() {
  useTituloDaPagina(`Sobre | ${empresa.nome}`);

  return (
    <>
      <TopoPagina
        fundo={<CarrosselFotos fotos={fotosSobre} />}
        subtitulo="Quem somos"
        titulo="Uma assessoria contábil pensada para o crescimento da sua empresa"
        texto="Conheça a história, a missão e os valores que guiam o trabalho da KG Cruz."
      />

      <SecaoAnimada className="sobre">
        <MarcaDagua posicao="base-direita" />

        <div className="sobre-text">
          <span className="subtitulo">Nossa história</span>
          <h2>Contabilidade com visão de negócio.</h2>

          <p>
            A KG Cruz Assessoria Contábil nasceu com o propósito de aproximar o empresário
            da sua contabilidade, trocando burocracia e linguagem complicada por clareza e
            atendimento próximo.
          </p>

          <p>
            Ao longo do tempo, ampliamos nossos serviços para acompanhar empresas em
            diferentes fases — desde a abertura do CNPJ até a consultoria tributária de
            negócios já consolidados — sempre com foco em segurança fiscal e crescimento
            sustentável.
          </p>
        </div>

        <div className="sobre-box">
          <h3>Nossa missão</h3>
          <ul>
            {missao.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </SecaoAnimada>

      <SecaoAnimada className="publico">
        <span className="subtitulo">O que nos guia</span>
        <h2>Nossos valores</h2>

        <div className="publico-grid">
          {valores.map((valor) => (
            <div className="publico-card" key={valor.titulo}>
              <h3>{valor.titulo}</h3>
              <p>{valor.texto}</p>
            </div>
          ))}
        </div>
      </SecaoAnimada>

      <ChamadaContato subtitulo="Fale conosco" titulo="Vamos conversar sobre a sua empresa?">
        Entre em contato com a KG Cruz Assessoria Contábil e descubra como podemos ajudar no
        seu negócio.
      </ChamadaContato>
    </>
  );
}
