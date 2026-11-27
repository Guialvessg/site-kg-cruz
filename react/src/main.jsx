// Ponto de partida: o primeiro arquivo que roda.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

// Pega a <div id="root"> do index.html e desenha o site dentro dela.
createRoot(document.getElementById('root')).render(
  // StrictMode ajuda a encontrar erros durante o desenvolvimento.
  <StrictMode>
    {/* BrowserRouter permite trocar de página sem recarregar o site. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
