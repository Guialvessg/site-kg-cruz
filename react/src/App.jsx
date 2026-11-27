// As rotas do site. É o equivalente às linhas @app.route do app.py.
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './componentes/Layout.jsx';
import Inicio from './paginas/Inicio.jsx';
import Servicos from './paginas/Servicos.jsx';
import Sobre from './paginas/Sobre.jsx';
import Contato from './paginas/Contato.jsx';

// Para criar uma página nova:
// 1. crie o arquivo dela em src/paginas/
// 2. importe o arquivo aqui em cima
// 3. adicione uma linha <Route> abaixo
// 4. adicione o link no menu, em src/dados/empresa.js
export default function App() {
  return (
    <Routes>
      {/* Todas as rotas aqui dentro ganham o mesmo cabeçalho e rodapé. */}
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/contato" element={<Contato />} />
        {/* "*" = qualquer endereço que não existe: volta para o Início. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
