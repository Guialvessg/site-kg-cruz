import { Link } from 'react-router-dom';
import { empresa, linkWhatsapp, menu } from '../dados/empresa.js';
import MarcaDagua from './MarcaDagua.jsx';

// "mostrarEmail" é uma "prop": uma informação que quem usa o componente entrega
// a ele, parecido com um parâmetro de função em Python.
export default function Rodape({ mostrarEmail }) {
  return (
    <footer className="footer">
      <MarcaDagua posicao="rodape" />

      <div className="footer-container">
        <div className="footer-col">
          <h3>{empresa.nome}</h3>
          <p>{empresa.descricaoRodape}</p>
        </div>

        <div className="footer-col">
          <h4>Links rápidos</h4>
          {menu.map((item) => (
            <Link key={item.caminho} to={item.caminho}>
              {item.texto}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <h4>Contato</h4>
          <p>{empresa.cidade}</p>
          <p>WhatsApp: {empresa.whatsappTexto}</p>
          {mostrarEmail && <p>{empresa.email}</p>}

          <a className="footer-whatsapp" href={linkWhatsapp()} target="_blank">
            Falar no WhatsApp
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        © {empresa.anoDireitos} {empresa.nome} — Todos os direitos reservados.
      </div>
    </footer>
  );
}
