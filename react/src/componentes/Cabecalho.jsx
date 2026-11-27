import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { empresa, menu } from '../dados/empresa.js';

export default function Cabecalho() {
  // "Estado": um valor que, quando muda, faz o React redesenhar o componente.
  const [rolou, setRolou] = useState(false);

  // Quando a página rola mais de 80px, o cabeçalho fica semitransparente.
  useEffect(() => {
    function verificarRolagem() {
      setRolou(window.scrollY > 80);
    }

    window.addEventListener('scroll', verificarRolagem);
    verificarRolagem();

    // Limpeza: desliga o "ouvinte" se o componente sair da tela.
    return () => window.removeEventListener('scroll', verificarRolagem);
  }, []);

  return (
    <header className={rolou ? 'scrolled' : ''}>
      <div className="logo-area">
        <img src="/images/logo-kg-cruz.png" alt="Logo KG Cruz" />
        <h1>{empresa.nomeCabecalho}</h1>
      </div>

      <nav>
        {/* .map() cria um link para cada item da lista "menu". */}
        {menu.map((item) => (
          <Link key={item.caminho} to={item.caminho}>
            {item.texto}
          </Link>
        ))}
      </nav>
    </header>
  );
}
