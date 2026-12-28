import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - Tradutor web bilíngue para o Safari no iPhone e no iPad',
  description:
    'Dois idiomas em uma página. O Interlinear é uma extensão do Safari para iPhone e iPad que traduz páginas da web e mostra a tradução ao lado do original, entre qualquer par de 16 idiomas. Leia em quatro visualizações e ouça o original. A tradução é feita no aparelho, e o texto da página nunca é enviado.',
  badge: 'Baixar na App Store',
  nav: { views: 'Visualizações', pricing: 'Preços', support: 'Suporte', lang: 'Idioma' },
  headline: ['Dois idiomas', 'em uma página.'],
  tagline: ['Qualquer par de 16 idiomas,', 'traduzido no seu aparelho.'],
  what: 'Uma extensão do Safari para iPhone e iPad',
  free: 'Download gratuito. Oferece compras dentro do app.',
  video: { open: 'Assistir ao vídeo', note: '50 segundos, sem som, em inglês', label: 'Vídeo de apresentação do Interlinear', close: 'Fechar' },
  qr: { alt: 'QR code do Interlinear na App Store', text: ['Escaneie com a câmera do iPhone ou iPad', 'para abrir a App Store'] },
  views: {
    title: 'Quatro formas de ler.',
    text: ['O original continua ali,', 'com a tradução logo ao lado.'],
    label: 'Exemplos das quatro visualizações',
    alt: (view, pair) => `Safari no iPhone com “${view}” selecionado no menu e uma página traduzida (${pair})`,
    items: [
      { name: 'Linhas', desc: 'A tradução de cada linha, logo abaixo', pair: 'Espanhol → português' },
      { name: 'Palavras', desc: 'Traduções pequenas acima das palavras', pair: 'Inglês → português' },
      { name: 'Parágrafo', desc: 'A tradução depois de cada parágrafo', pair: 'Japonês → português' },
      { name: 'Tudo', desc: 'Com pressa? Só a tradução', pair: 'Francês → português' },
    ],
  },
  voice: {
    title: 'Ouça o original.',
    text: 'Selecione um texto e toque no alto-falante para ouvi-lo na voz do aparelho. Cada palavra é destacada durante a leitura.',
    alt: 'Um texto em inglês com a tradução em português: cada palavra lida em inglês e a tradução dela são destacadas',
  },
  safe: {
    title: ['Privado', 'desde a concepção.'],
    text: 'A tradução é feita no seu iPhone ou iPad. O texto que você lê e a tradução nunca são enviados ao desenvolvedor nem a ninguém, e nunca são armazenados. Para melhorar, o app envia estatísticas de uso que não identificam você e relatórios de falhas. Você pode desativar as estatísticas a qualquer momento.',
    items: [
      { title: ['Sem conta'], desc: ['Sem cadastro', 'e sem login'] },
      { title: ['Sem anúncios'], desc: ['Nem no app', 'nem na extensão'] },
      { title: ['O texto nunca', 'é enviado'], desc: ['Tudo é traduzido', 'no seu aparelho'] },
      { title: ['Traduz sem', 'IA generativa'], desc: ['Usa a tradução', 'integrada da Apple'] },
    ],
  },
  pricing: {
    title: 'Preços',
    plans: [
      { name: 'Grátis', terms: ['Sem limite nos primeiros 7 dias', 'Depois, 1 página por dia'] },
      { name: 'Pro mensal', terms: ['Sem limite de páginas', 'Renovação todo mês'] },
      { name: 'Pro anual', terms: ['Sem limite de páginas', 'Renovação todo ano'] },
      { name: 'Pro vitalício', terms: ['Sem limite de páginas', 'Um pagamento único'] },
    ],
    maker: ['O Interlinear é feito por', 'um desenvolvedor independente no Japão.', 'Ele não mostra anúncios', 'e se mantém graças ao Pro.'],
    terms: [
      'Os 7 dias começam na primeira página que você traduzir. Nada será cobrado, a menos que você escolha um plano.',
      'Todos os planos têm as mesmas visualizações e controles. O Pro remove o limite de páginas e adiciona um ícone com moldura dourada.',
      'Os planos mensal e anual são renovados automaticamente até você cancelar. Para cancelar, abra os Ajustes no iPhone ou iPad, toque no seu nome e depois em Assinaturas. Comprar o plano vitalício não cancela uma assinatura.',
      'Os preços variam conforme o país ou a região. Confira o preço na App Store antes de comprar.',
    ],
  },
  footer: {
    requires: 'Funciona no Safari no iPhone (iOS 26.4 ou posterior) e no iPad (iPadOS 26.4 ou posterior)',
    label: 'Páginas relacionadas',
    privacy: 'Política de privacidade (em inglês)',
    history: 'Histórico de versões',
    notes: [
      'Idiomas: inglês, japonês, coreano, chinês (simplificado), chinês (tradicional), espanhol, português (Brasil), francês, alemão, italiano, russo, turco, polonês, vietnamita, indonésio e tailandês. A visualização Palavras está disponível para alguns pares de idiomas. O app não está disponível na China continental.',
      'As páginas mostradas são exemplos escritos para este site. As traduções são as que o Interlinear realmente produziu. O amarelo-claro atrás das traduções e a cor na amostra de leitura em voz alta foram adicionados para facilitar a visualização.',
      'Apple, iPhone, iPad, Safari e App Store são marcas comerciais da Apple Inc.',
    ],
  },
};
export default copy;
