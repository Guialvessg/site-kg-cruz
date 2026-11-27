// Configuração do Vite, a ferramenta que roda o site durante o desenvolvimento
// e que gera a versão final para publicar.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Ensina o Vite a entender JSX (o "HTML dentro do JavaScript" do React).
  plugins: [react()],

  // Usa a pasta static/ do site Flask como pasta de arquivos públicos.
  // Assim as duas versões compartilham o mesmo CSS, as mesmas fotos e os
  // mesmos vídeos. Aqui, "/images/logo.png" aponta para "static/images/logo.png".
  publicDir: '../static',
});
