// A "moldura" que todas as páginas compartilham:
// cabeçalho + conteúdo da página + rodapé + botão flutuante do WhatsApp.
import { useLayoutEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Cabecalho from './Cabecalho.jsx';
import Rodape from './Rodape.jsx';
import WhatsAppFlutuante from './WhatsAppFlutuante.jsx';

export default function Layout() {
  const location = useLocation();
  const tipoDeNavegacao = useNavigationType();

  // Como o React troca de página sem recarregar, a rolagem ficaria onde estava.
  // Aqui voltamos ao topo a cada clique em um link ("POP" é o botão Voltar do
  // navegador; nesse caso não mexemos na rolagem).
  useLayoutEffect(() => {
    if (tipoDeNavegacao !== 'POP') {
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
