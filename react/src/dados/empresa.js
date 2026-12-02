// Informações da empresa usadas em várias partes do site.
// Mudou o telefone ou o e-mail? Altere só aqui, e o site inteiro acompanha.

export const empresa = {
  nome: 'KG Cruz Assessoria Contábil',
  nomeCabecalho: 'KG CRUZ ASSESSORIA CONTÁBIL',
  descricaoRodape:
    'Assessoria contábil estratégica para empresas que buscam segurança, organização fiscal e crescimento sustentável.',
  cidade: 'São Paulo – SP',
  whatsappTexto: '(11) 95295-8968',
  whatsappLink: 'https://wa.me/5511952958968',
  email: 'kgcruzcontabilidade@gmail.com',
  anoDireitos: 2026,
};

// Links do menu (aparecem no cabeçalho e no rodapé).
//   comSubmenu: true  -> no cabeçalho, abre o menu com a lista de serviços
//   botao: true       -> no cabeçalho, aparece como botão dourado
export const menu = [
  { texto: 'Início', caminho: '/' },
  { texto: 'Serviços', caminho: '/servicos', comSubmenu: true },
  { texto: 'Sobre', caminho: '/sobre' },
  { texto: 'Contato', caminho: '/contato', botao: true },
];
