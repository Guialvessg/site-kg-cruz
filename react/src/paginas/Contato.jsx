import ChamadaContato from '../componentes/ChamadaContato.jsx';
import FormularioProposta from '../componentes/FormularioProposta.jsx';
import TopoPagina from '../componentes/TopoPagina.jsx';
import VideoDeFundo from '../componentes/VideoDeFundo.jsx';
import { empresa } from '../dados/empresa.js';
import { videoContato } from '../dados/midias.js';
import { useTituloDaPagina } from '../utilidades/useTituloDaPagina.js';

export default function Contato() {
  useTituloDaPagina(`Contato | ${empresa.nome}`);

  return (
    <>
      <TopoPagina
        fundo={<VideoDeFundo video={videoContato.video} capa={videoContato.capa} />}
        subtitulo="Fale conosco"
        titulo={
          <>
            Vamos cuidar da <strong>contabilidade</strong> da sua empresa
          </>
        }
        texto="Fale direto com a KG Cruz Assessoria Contábil pelo WhatsApp, telefone ou e-mail."
      />

      <ChamadaContato subtitulo="Nossos canais" titulo="Como falar com a gente">
        WhatsApp: {empresa.whatsappTexto}
        <br />
        E-mail: {empresa.email}
        <br />
        {empresa.cidade}
      </ChamadaContato>

      <FormularioProposta />
    </>
  );
}
