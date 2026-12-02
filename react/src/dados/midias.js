// Vídeos e fotos de fundo. Os arquivos ficam na pasta static/ do projeto.

// Monta o par "vídeo + imagem de capa" a partir do nome do arquivo.
// A capa aparece enquanto o vídeo ainda está carregando.
function video(nome) {
  return {
    video: `/videos/${nome}.mp4`,
    capa: `/images/cidades/${nome}.jpg`,
  };
}

// Vídeos que se alternam no topo da página Início, nesta ordem.
// Pode adicionar quantos quiser: o rodízio se ajusta sozinho.
export const videosInicio = [
  video('cidade-moderna-noturna'),
  video('por-do-sol-cidade'),
  video('arranha-ceus-noturno'),
  video('janelas-iluminadas'),
];

// Vídeo do topo da página Contato.
export const videoContato = video('londres-noturna');

// Vídeos que se alternam no topo das páginas Serviços e Sobre.
export const videosServicos = [
  video('londres-tower-bridge'),
  video('xangai-arranha-ceus'),
  video('nova-york-anoitecer'),
];

export const videosSobre = [
  video('sydney-porto'),
  video('rio-praia'),
  video('singapura-noite'),
];
