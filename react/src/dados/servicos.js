// Lista de serviços. Ela alimenta TRÊS partes do site:
//   - o menu "Serviços" do cabeçalho (usa: id, titulo)
//   - os cartões "Nossas soluções" (usa: id, cartao)
//   - os blocos grandes da página Serviços (usa: id, titulo, descricao, inclui, foto, cor, textoBotao)
//
// Para incluir um serviço novo, copie um bloco { ... }, cole no fim da lista
// e troque os textos. Ele aparece nos três lugares.
//   id     -> nome curto, sem espaços nem acentos (vira o link /servicos#id)
//   foto   -> arquivo em static/images/cidades/ (foto larga do bloco grande)
//   cor    -> cor do quadradinho, do número e da borda da foto
//   inclui -> lista "o que está incluso" (RASCUNHO, ainda não confirmada)
//   cartao -> como ele aparece nos cartões "Nossas soluções"
//             (foto: arquivo em static/images/cartoes/)

export const servicos = [
  {
    id: 'abertura',
    titulo: 'Abertura de Empresa',
    descricao:
      'Auxiliamos na abertura do CNPJ, escolha do melhor enquadramento, definição do regime tributário e organização inicial da empresa.',
    inclui: [
      'Escolha do enquadramento e do regime tributário',
      'Abertura do CNPJ e registros necessários',
      'Licenças e alvarás',
      'Orientação para os primeiros passos',
    ],
    foto: 'paris-torre-eiffel.jpg',
    cor: '#1a1a1a',
    textoBotao: 'Solicitar abertura',
    cartao: { titulo: 'Abertura', subtitulo: 'de empresa', foto: 'rio-cristo-redentor.jpg', cor: '#1a1a1a' },
  },
  {
    id: 'contabilidade',
    titulo: 'Contabilidade Mensal',
    descricao:
      'Cuidamos das obrigações contábeis, fiscais e trabalhistas para manter sua empresa regular, segura e organizada.',
    inclui: [
      'Escrituração contábil e fiscal',
      'Apuração de impostos',
      'Folha de pagamento e obrigações trabalhistas',
      'Relatórios para acompanhar o negócio',
    ],
    foto: 'singapura-marina-bay.jpg',
    cor: '#6b5210',
    textoBotao: 'Falar com contador',
    cartao: {
      titulo: 'Contabilidade',
      subtitulo: 'mensal',
      foto: 'nova-york-estatua-liberdade.jpg',
      cor: '#6b5210',
    },
  },
  {
    id: 'regularizacao',
    titulo: 'Regularização Empresarial',
    descricao:
      'Atuamos com alterações contratuais, baixa de empresa, licenças, alvarás e regularização de pendências empresariais.',
    inclui: [
      'Alterações contratuais',
      'Baixa de empresa',
      'Licenças e alvarás',
      'Regularização de pendências',
    ],
    foto: 'londres-big-ben.jpg',
    cor: '#a07f19',
    textoBotao: 'Regularizar empresa',
    cartao: { titulo: 'Regularização', subtitulo: 'empresarial', foto: 'dubai.jpg', cor: '#a07f19' },
  },
  {
    id: 'consultoria',
    titulo: 'Consultoria Tributária',
    descricao:
      'Analisamos a realidade da sua empresa para identificar oportunidades, reduzir riscos e melhorar a gestão tributária.',
    inclui: [
      'Análise do regime tributário',
      'Planejamento tributário',
      'Identificação de riscos e oportunidades',
      'Orientação para decisões do negócio',
    ],
    foto: 'sydney-ponte.jpg',
    cor: '#d4af37',
    textoBotao: 'Solicitar consultoria',
    cartao: { titulo: 'Consultoria', subtitulo: 'tributária', foto: 'sydney-ponte.jpg', cor: '#d4af37' },
  },
];
