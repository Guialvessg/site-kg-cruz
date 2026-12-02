// Lista de serviços. Ela alimenta TRÊS partes do site:
//   - o menu "Serviços" do cabeçalho (usa: id, titulo)
//   - os cartões "Nossas soluções" da página Início (usa: id, cartao)
//   - as linhas da página Serviços (usa: id, titulo, descricao, textoBotao)
//
// Para incluir um serviço novo, copie um bloco { ... }, cole no fim da lista
// e troque os textos. Ele aparece nos três lugares.
//   id    -> nome curto, sem espaços nem acentos (vira o link /servicos#id)
//   cartao -> como ele aparece no cartão da página Início
//             (foto: arquivo em static/images/cartoes/, cor: cor da borda)

export const servicos = [
  {
    id: 'abertura',
    titulo: 'Abertura de Empresa',
    descricao:
      'Auxiliamos na abertura do CNPJ, escolha do melhor enquadramento, definição do regime tributário e organização inicial da empresa.',
    textoBotao: 'Solicitar abertura',
    cartao: { titulo: 'Abertura', subtitulo: 'de empresa', foto: 'nova-york.jpg', cor: '#1a1a1a' },
  },
  {
    id: 'contabilidade',
    titulo: 'Contabilidade Mensal',
    descricao:
      'Cuidamos das obrigações contábeis, fiscais e trabalhistas para manter sua empresa regular, segura e organizada.',
    textoBotao: 'Falar com contador',
    cartao: { titulo: 'Contabilidade', subtitulo: 'mensal', foto: 'skyline-noite.jpg', cor: '#6b5210' },
  },
  {
    id: 'regularizacao',
    titulo: 'Regularização Empresarial',
    descricao:
      'Atuamos com alterações contratuais, baixa de empresa, licenças, alvarás e regularização de pendências empresariais.',
    textoBotao: 'Regularizar empresa',
    cartao: { titulo: 'Regularização', subtitulo: 'empresarial', foto: 'dubai.jpg', cor: '#a07f19' },
  },
  {
    id: 'consultoria',
    titulo: 'Consultoria Tributária',
    descricao:
      'Analisamos a realidade da sua empresa para identificar oportunidades, reduzir riscos e melhorar a gestão tributária.',
    textoBotao: 'Solicitar consultoria',
    cartao: { titulo: 'Consultoria', subtitulo: 'tributária', foto: 'sao-paulo.jpg', cor: '#d4af37' },
  },
];
