// Lista de serviços. Ela alimenta QUATRO partes do site:
//   - o menu "Serviços" do cabeçalho (usa: id, tituloMenu ou titulo)
//   - os cartões "Nossas soluções" (usa: id, cartao)
//   - os blocos grandes da página Serviços (usa: id, titulo, descricao, inclui, foto, cor, textoBotao)
//   - o botão de cada bloco, que abre o WhatsApp com a mensagem pronta (usa: mensagem)
//
// Para incluir um serviço novo, copie um bloco { ... }, cole no fim da lista
// e troque os textos. Ele aparece em todos os lugares.
//   id         -> nome curto, sem espaços nem acentos (vira o link /servicos#id)
//   tituloMenu -> (opcional) texto mais curto para o menu do cabeçalho
//   foto       -> arquivo em static/images/cidades/ (foto larga do bloco grande)
//   cor        -> cor do quadradinho, do número e da borda da foto
//   inclui     -> lista "o que está incluso" (RASCUNHO, ainda não confirmada)
//   mensagem   -> texto que já vem escrito no WhatsApp (\n = quebra de linha,
//                 *texto* = negrito no WhatsApp)
//   cartao     -> como ele aparece nos cartões "Nossas soluções"
//                 (foto: arquivo em static/images/cartoes/)

export const servicos = [
  {
    id: 'abertura',
    titulo: 'Abertura, Alteração ou Baixa de Empresa',
    tituloMenu: 'Abertura, Alteração ou Baixa',
    descricao:
      'Auxiliamos em todo o ciclo da empresa: abertura do CNPJ, escolha do melhor enquadramento e regime tributário, alterações contratuais e baixa quando for preciso encerrar.',
    inclui: [
      'Abertura do CNPJ e registros necessários',
      'Escolha do enquadramento e do regime tributário',
      'Alterações contratuais (endereço, sócios, atividade)',
      'Baixa de empresa',
    ],
    foto: 'abertura-empresa-aberta.jpg',
    cor: '#1a1a1a',
    textoBotao: 'Solicitar atendimento',
    mensagem:
      'Olá! Vim pelo site da KG Cruz Assessoria Contábil e gostaria de atendimento para *abertura, alteração ou baixa de empresa*.\n\nPara agilizar, já deixo algumas informações:\n• Meu nome:\n• O que preciso (abrir, alterar ou dar baixa):\n• Atividade da empresa:\n• Cidade:\n\nAguardo o retorno. Obrigado(a)!',
    cartao: { titulo: 'Abertura', subtitulo: 'alteração e baixa', foto: 'abertura-empresa-aberta.jpg', cor: '#1a1a1a' },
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
    foto: 'contabilidade-relatorio-mensal.jpg',
    cor: '#6b5210',
    textoBotao: 'Falar com contador',
    mensagem:
      'Olá! Vim pelo site da KG Cruz Assessoria Contábil e gostaria de um orçamento de *contabilidade mensal*.\n\nPara agilizar, já deixo algumas informações:\n• Meu nome:\n• Nome da empresa:\n• Regime tributário (se souber):\n• Quantidade de funcionários:\n• Faturamento mensal aproximado:\n\nAguardo o retorno. Obrigado(a)!',
    cartao: {
      titulo: 'Contabilidade',
      subtitulo: 'mensal',
      foto: 'contabilidade-relatorio-mensal.jpg',
      cor: '#6b5210',
    },
  },
  {
    id: 'imposto-renda',
    titulo: 'Imposto de Renda',
    descricao:
      'Cuidamos da sua declaração de Imposto de Renda com conferência dos documentos e orientação para você declarar com segurança.',
    inclui: [
      'Declaração de Imposto de Renda Pessoa Física',
      'Conferência de documentos e informações',
      'Orientação para evitar a malha fina',
      'Retificação de declarações já enviadas',
    ],
    foto: 'imposto-renda-contadora.jpg',
    cor: '#8a6d12',
    textoBotao: 'Declarar meu Imposto de Renda',
    mensagem:
      'Olá! Vim pelo site da KG Cruz Assessoria Contábil e gostaria de ajuda com o *Imposto de Renda*.\n\nPara agilizar, já deixo algumas informações:\n• Meu nome:\n• Tipo de declaração (pessoa física ou empresa):\n• Ano que preciso declarar:\n• Já enviei declarações antes? (sim ou não):\n\nAguardo o retorno. Obrigado(a)!',
    cartao: { titulo: 'Imposto', subtitulo: 'de renda', foto: 'imposto-renda-contadora.jpg', cor: '#8a6d12' },
  },
  {
    id: 'regularizacao',
    titulo: 'Regularização Empresarial',
    descricao:
      'Atuamos para colocar a empresa em dia: licenças, alvarás, certidões e regularização de pendências empresariais.',
    inclui: [
      'Licenças e alvarás',
      'Certidões e documentos da empresa',
      'Regularização de pendências',
      'Orientação para manter tudo em dia',
    ],
    foto: 'regularizacao-mesa-documentos.jpg',
    cor: '#a07f19',
    textoBotao: 'Regularizar empresa',
    mensagem:
      'Olá! Vim pelo site da KG Cruz Assessoria Contábil e gostaria de atendimento para *regularização empresarial*.\n\nPara agilizar, já deixo algumas informações:\n• Meu nome:\n• Nome da empresa ou CNPJ:\n• Situação (pendências, alvarás, licenças etc.):\n• Cidade:\n\nAguardo o retorno. Obrigado(a)!',
    cartao: { titulo: 'Regularização', subtitulo: 'empresarial', foto: 'regularizacao-mesa-documentos.jpg', cor: '#a07f19' },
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
    foto: 'consultoria-reuniao.jpg',
    cor: '#d4af37',
    textoBotao: 'Solicitar consultoria',
    mensagem:
      'Olá! Vim pelo site da KG Cruz Assessoria Contábil e gostaria de uma *consultoria tributária*.\n\nPara agilizar, já deixo algumas informações:\n• Meu nome:\n• Empresa e atividade:\n• Regime tributário atual:\n• O que gostaria de melhorar (pagar menos imposto, organizar a empresa etc.):\n\nAguardo o retorno. Obrigado(a)!',
    cartao: { titulo: 'Consultoria', subtitulo: 'tributária', foto: 'consultoria-reuniao.jpg', cor: '#d4af37' },
  },
];
