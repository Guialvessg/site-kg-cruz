import CarrosselFotos from '../componentes/CarrosselFotos.jsx';
import TopoPagina from '../componentes/TopoPagina.jsx';
import { empresa } from '../dados/empresa.js';
import { fotosServicos } from '../dados/midias.js';
import { servicos } from '../dados/servicos.js';
import { useTituloDaPagina } from '../utilidades/useTituloDaPagina.js';

export default function Servicos() {
  useTituloDaPagina(`Serviços | ${empresa.nome}`);

  return (
    <>
      <TopoPagina
        fundo={<CarrosselFotos fotos={fotosServicos} />}
        subtitulo="Nossos Serviços"
        titulo="Soluções contábeis completas para sua empresa"
        texto="Atendimento estratégico para abertura, organização, regularização e crescimento empresarial."
      />

      <section className="servicos-detalhados">
        {servicos.map((servico) => (
          <div className="servico-linha" id={servico.id} key={servico.id}>
            <div className="servico-texto">
              <h3>{servico.titulo}</h3>
              <p>{servico.descricao}</p>
            </div>

            <a className="botao-servico" href={empresa.whatsappLink} target="_blank">
              {servico.textoBotao}
            </a>
          </div>
        ))}
      </section>
    </>
  );
}
