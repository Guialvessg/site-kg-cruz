// Listas menores de textos. Cada item vira um bloco na tela.

// Faixa de destaques da página Início.
export const destaques = [
  { titulo: '+ Segurança', texto: 'Regularidade fiscal e contábil.' },
  { titulo: '+ Organização', texto: 'Processos empresariais mais claros.' },
  { titulo: '+ Estratégia', texto: 'Decisões baseadas em dados.' },
];

// Faixa de destaques da página Serviços.
export const destaquesServicos = [
  { titulo: '+ Clareza', texto: 'Linguagem simples, sem complicação.' },
  { titulo: '+ Prazos', texto: 'Obrigações sempre em dia.' },
  { titulo: '+ Suporte', texto: 'Atendimento direto e próximo.' },
];

// Faixa de destaques da página Sobre.
export const destaquesSobre = [
  { titulo: '+ Proximidade', texto: 'Atendimento consultivo.' },
  { titulo: '+ Transparência', texto: 'Comunicação direta e clara.' },
  { titulo: '+ Compromisso', texto: 'Prazos e obrigações em dia.' },
];

// Cartões "Segmentos de atuação" (páginas Início e Serviços).
// ATENÇÃO: esta lista é um RASCUNHO, ainda não confirmada.
// foto: arquivo em static/images/cartoes/
export const segmentos = [
  { nome: 'Comércio e varejo', foto: 'comercio-loja-roupas.jpg' },
  { nome: 'Serviços', foto: 'servicos-equipe-reuniao.jpg' },
  { nome: 'Tecnologia', foto: 'tecnologia-programador.jpg' },
  { nome: 'Saúde e bem-estar', foto: 'saude-medica.jpg' },
  { nome: 'Construção civil', foto: 'construcao-obra-guindastes.jpg' },
  { nome: 'Indústria', foto: 'industria-fabrica.jpg' },
  { nome: 'Alimentação', foto: 'alimentacao-restaurante.jpg' },
  { nome: 'Profissionais liberais', foto: 'profissional-escritorio.jpg' },
];

// Caixa "Por que escolher a KG Cruz?" (página Início).
export const motivos = [
  'Atendimento direto e consultivo',
  'Organização fiscal e contábil',
  'Suporte para empresas em crescimento',
  'Comunicação clara e objetiva',
];

// "Como funciona" (página Serviços). RASCUNHO, ainda não confirmado.
export const etapas = [
  { titulo: 'Conversa inicial', texto: 'Entendemos o momento da sua empresa e o que você precisa.' },
  { titulo: 'Diagnóstico', texto: 'Analisamos a situação fiscal, contábil e trabalhista.' },
  { titulo: 'Execução', texto: 'Cuidamos das obrigações e da documentação, com os prazos em dia.' },
  { titulo: 'Acompanhamento', texto: 'Seguimos por perto para orientar as decisões do dia a dia.' },
];

// "Nossa história" (página Sobre).
// ATENÇÃO: RASCUNHO. Troque "rotulo" por anos reais quando tiver as datas.
export const marcos = [
  {
    rotulo: 'O começo',
    titulo: 'Um propósito claro',
    texto:
      'A KG Cruz nasceu para aproximar o empresário da sua contabilidade, trocando burocracia e linguagem complicada por clareza e atendimento próximo.',
  },
  {
    rotulo: 'A evolução',
    titulo: 'Mais serviços, mais fases',
    texto:
      'Ampliamos os serviços para acompanhar empresas em diferentes fases, da abertura do CNPJ até a consultoria tributária de negócios já consolidados.',
  },
  {
    rotulo: 'Hoje',
    titulo: 'Segurança e crescimento',
    texto:
      'Atendemos com foco em segurança fiscal e crescimento sustentável, sempre de forma próxima e consultiva.',
  },
];

// "Os pilares da nossa cultura" (página Sobre).
// palavra: o nome em maiúsculas (uma linha só). fundo e texto: cores do cartão.
export const pilares = [
  {
    palavra: 'TRANSPARÊNCIA',
    titulo: 'Transparência',
    frase: 'Comunicação direta e sem jargões, para você entender cada decisão sobre a sua empresa.',
    fundo: '#050505',
    texto: '#ffffff',
  },
  {
    palavra: 'COMPROMISSO',
    titulo: 'Compromisso',
    frase: 'Prazos e obrigações cumpridos com atenção, evitando riscos e multas desnecessárias.',
    fundo: '#3a2f1a',
    texto: '#ffffff',
  },
  {
    palavra: 'PROXIMIDADE',
    titulo: 'Proximidade',
    frase: 'Atendimento consultivo, acompanhando de perto a realidade de cada cliente.',
    fundo: '#8a6d12',
    texto: '#ffffff',
  },
  {
    palavra: 'ATUALIZAÇÃO',
    titulo: 'Atualização constante',
    frase: 'Acompanhamos as mudanças na legislação para manter a sua empresa em conformidade.',
    fundo: '#d4af37',
    texto: '#050505',
  },
];

// "Quem cuida da sua empresa" (página Sobre). RASCUNHO.
// Para colocar a foto de uma pessoa, troque foto: null pelo nome do arquivo,
// por exemplo foto: 'socio-1.jpg' (salve o arquivo em static/images/equipe/).
export const equipe = [
  { nome: 'Nome do sócio(a)', cargo: 'Sócio(a) fundador(a)', foto: null },
  { nome: 'Nome do sócio(a)', cargo: 'Sócio(a)', foto: null },
  { nome: 'Nome do sócio(a)', cargo: 'Sócio(a)', foto: null },
];
