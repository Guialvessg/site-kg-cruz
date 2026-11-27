// Lista de serviços. Ela alimenta DUAS partes do site:
//   - os cartões da página Início (usa: icone, titulo, resumo)
//   - as linhas da página Serviços (usa: titulo, descricao, textoBotao)
//
// Para incluir um serviço novo, copie um bloco { ... }, cole no fim da lista
// e troque os textos. Ele aparece nas duas páginas.

export const servicos = [
  {
    icone: '📄',
    titulo: 'Abertura de Empresa',
    resumo:
      'Abertura de CNPJ com orientação completa, enquadramento adequado e menos burocracia.',
    descricao:
      'Auxiliamos na abertura do CNPJ, escolha do melhor enquadramento, definição do regime tributário e organização inicial da empresa.',
    textoBotao: 'Solicitar abertura',
  },
  {
    icone: '📊',
    titulo: 'Contabilidade Mensal',
    resumo:
      'Rotina contábil, fiscal e trabalhista para manter sua empresa regular e organizada.',
    descricao:
      'Cuidamos das obrigações contábeis, fiscais e trabalhistas para manter sua empresa regular, segura e organizada.',
    textoBotao: 'Falar com contador',
  },
  {
    icone: '⚖️',
    titulo: 'Regularização Empresarial',
    resumo:
      'Alterações contratuais, licenças, alvarás e suporte em processos de legalização.',
    descricao:
      'Atuamos com alterações contratuais, baixa de empresa, licenças, alvarás e regularização de pendências empresariais.',
    textoBotao: 'Regularizar empresa',
  },
  {
    icone: '💼',
    titulo: 'Consultoria Tributária',
    resumo:
      'Análise para reduzir riscos, melhorar a gestão fiscal e escolher o melhor regime tributário.',
    descricao:
      'Analisamos a realidade da sua empresa para identificar oportunidades, reduzir riscos e melhorar a gestão tributária.',
    textoBotao: 'Solicitar consultoria',
  },
];
