import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - Traducteur web bilingue pour Safari sur iPhone et iPad',
  description:
    'Deux langues sur une page. Interlinear est une extension Safari pour iPhone et iPad qui traduit les pages web et affiche la traduction à côté de l’original, entre toutes les paires de 16 langues. Lisez avec quatre affichages et écoutez l’original. La traduction se fait sur l’appareil et le texte des pages n’est jamais envoyé.',
  badge: 'Télécharger dans l’App Store',
  nav: { views: 'Affichages', pricing: 'Tarifs', support: 'Assistance', lang: 'Langue' },
  headline: ['Deux langues', 'sur une page.'],
  tagline: ['Toute paire parmi 16 langues,', 'traduite sur votre appareil.'],
  what: 'Une extension Safari pour iPhone et iPad',
  free: 'Téléchargement gratuit. Achats intégrés proposés.',
  video: { open: 'Voir la vidéo', note: '50 secondes, sans son, en anglais', label: 'Vidéo de présentation d’Interlinear', close: 'Fermer' },
  qr: { alt: 'Code QR d’Interlinear dans l’App Store', text: ['Scannez avec l’appareil photo de l’iPhone ou de l’iPad', 'pour ouvrir l’App Store'] },
  views: {
    title: 'Quatre façons de lire.',
    text: ['L’original reste en place,', 'avec la traduction juste à côté.'],
    label: 'Exemples des quatre affichages',
    alt: (view, pair) => `Safari sur iPhone avec « ${view} » sélectionné dans le menu et une page traduite (${pair})`,
    items: [
      { name: 'Lignes', desc: 'La traduction de chaque ligne, juste en dessous', pair: 'Espagnol → français' },
      { name: 'Mots', desc: 'De petites traductions au-dessus des mots', pair: 'Anglais → français' },
      { name: 'Paragraphe', desc: 'La traduction après chaque paragraphe', pair: 'Japonais → français' },
      { name: 'Tout', desc: 'Peu de temps ? La traduction seule', pair: 'Italien → français' },
    ],
  },
  voice: {
    title: 'Écoutez l’original.',
    text: 'Sélectionnez du texte et touchez le haut-parleur pour l’entendre avec la voix de l’appareil. Chaque mot lu est surligné.',
    alt: 'Un texte anglais avec sa traduction en français : chaque mot anglais lu et sa traduction sont surlignés tour à tour',
  },
  safe: {
    title: ['Privé', 'par conception.'],
    text: 'La traduction se fait sur votre iPhone ou iPad. Le texte que vous lisez et sa traduction ne sont jamais envoyés au développeur ni à personne, et ne sont jamais conservés. Pour s’améliorer, l’app envoie des statistiques d’utilisation qui ne vous identifient pas et des rapports de plantage. Ces statistiques sont désactivables à tout moment.',
    items: [
      { title: ['Sans compte'], desc: ['Ni inscription', 'ni connexion'] },
      { title: ['Sans publicité'], desc: ['Ni dans l’app', 'ni dans l’extension'] },
      { title: ['Texte jamais', 'envoyé'], desc: ['Tout est traduit', 'sur votre appareil'] },
      { title: ['Traduit sans', 'IA générative'], desc: ['Avec la traduction', 'intégrée d’Apple'] },
    ],
  },
  pricing: {
    title: 'Tarifs',
    plans: [
      { name: 'Gratuit', terms: ['Sans limite les 7 premiers jours', 'Puis 1 page par jour'] },
      { name: 'Pro mensuel', terms: ['Pages illimitées', 'Renouvelé chaque mois'] },
      { name: 'Pro annuel', terms: ['Pages illimitées', 'Renouvelé chaque année'] },
      { name: 'Pro à vie', terms: ['Pages illimitées', 'Un paiement unique'] },
    ],
    maker: ['Interlinear est conçu par', 'un développeur indépendant au Japon.', 'Sans publicité,', 'il vit grâce à Pro.'],
    terms: [
      'Les 7 jours commencent à la première page traduite. Rien ne vous sera facturé, sauf si vous choisissez une formule.',
      'Toutes les formules offrent les mêmes affichages et réglages. Pro supprime la limite de pages et ajoute une icône à cadre doré.',
      'Les formules mensuelle et annuelle se renouvellent automatiquement jusqu’à résiliation. Pour résilier, ouvrez Réglages sur l’iPhone ou l’iPad, touchez votre nom, puis Abonnements. L’achat de la formule à vie ne résilie pas un abonnement.',
      'Les prix varient selon le pays ou la région. Vérifiez le prix dans l’App Store avant d’acheter.',
    ],
  },
  footer: {
    requires: 'Fonctionne dans Safari sur iPhone (iOS 26.4 ou ultérieur) et iPad (iPadOS 26.4 ou ultérieur)',
    label: 'Pages associées',
    privacy: 'Politique de confidentialité (en anglais)',
    history: 'Historique des versions',
    notes: [
      'Langues : anglais, japonais, coréen, chinois (simplifié), chinois (traditionnel), espagnol, portugais (Brésil), français, allemand, italien, russe, turc, polonais, vietnamien, indonésien et thaï. L’affichage Mots est disponible pour certaines paires de langues. L’app n’est pas disponible en Chine continentale.',
      'Les pages présentées sont des exemples écrits pour ce site. Les traductions sont celles qu’Interlinear a réellement produites. Le jaune pâle derrière les traductions et la couleur de l’exemple de lecture à voix haute ont été ajoutés pour les rendre plus visibles.',
      'Apple, iPhone, iPad, Safari et App Store sont des marques d’Apple Inc.',
    ],
  },
};
export default copy;
