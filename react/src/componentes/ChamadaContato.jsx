// A faixa de contato com o botão verde do WhatsApp.
// Usada nas páginas Início, Sobre e Contato, com textos diferentes.
import { empresa, linkWhatsapp } from '../dados/empresa.js';
import MarcaDagua from './MarcaDagua.jsx';
import SecaoAnimada from './SecaoAnimada.jsx';

export default function ChamadaContato({ id, subtitulo, titulo, children }) {
  return (
    <SecaoAnimada className="contato" id={id}>
      <MarcaDagua posicao="topo-esquerda" />

      <div className="contato-box">
        <span className="subtitulo">{subtitulo}</span>

        <h2>{titulo}</h2>

        <p>{children}</p>

        <a className="botao-whatsapp" href={linkWhatsapp()} target="_blank">
          <img src="/images/whatsapp.png" alt="WhatsApp" />
          Chamar no WhatsApp
        </a>
      </div>
    </SecaoAnimada>
  );
}
