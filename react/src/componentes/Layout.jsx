// A "moldura" que todas as páginas compartilham:
// cabeçalho + conteúdo da página + rodapé + botão flutuante do WhatsApp.
import { useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Cabecalho from './Cabecalho.jsx';
import Rodape from './Rodape.jsx';
import WhatsAppFlutuante from './WhatsAppFlutuante.jsx';

export default function Layout() {
  const location = useLocation();
  const tipoDeNavegacao = useNavigationType();
  const primeiraVez = useRef(true);
  const caminhoAnterior = useRef(location.pathname);

  // Como o React troca de página sem recarregar, a rolagem precisa ser cuidada aqui:
  // - link com "#" (ex.: /servicos#abertura): rola até aquele ponto da página
  // - qualquer outro link: volta ao topo
  // - botão Voltar do navegador ("POP"): não mexemos, o navegador cuida
  useLayoutEffect(() => {
    const ehPrimeiraVez = primeiraVez.current;
    const mudouDePagina = caminhoAnterior.current !== location.pathname;
    primeiraVez.current = false;
    caminhoAnterior.current = location.pathname;

    if (tipoDeNavegacao === 'POP' && !ehPrimeiraVez) return;

    const alvo = location.hash ? document.getElementById(location.hash.slice(1)) : null;

    if (alvo) {
      // Na mesma página a rolagem é suave; ao chegar de outra página, é direta.
      alvo.scrollIntoView({ behavior: mudouDePagina || ehPrimeiraVez ? 'instant' : 'smooth' });
    } else if (!ehPrimeiraVez) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [location.key, tipoDeNavegacao]);

  return (
    <>
      <Cabecalho />
      {/* Outlet = o lugar onde entra a página da rota atual. */}
      <Outlet />
      {/* No site original, só a página Contato mostra o e-mail no rodapé. */}
      <Rodape mostrarEmail={location.pathname.startsWith('/contato')} />
      <WhatsAppFlutuante />
    </>
  );
}
