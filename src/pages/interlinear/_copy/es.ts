import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - Traductor web bilingüe para Safari en iPhone y iPad',
  description:
    'Dos idiomas en una página. Interlinear es una extensión de Safari para iPhone y iPad que traduce páginas web y muestra la traducción junto al original, entre cualquier par de 16 idiomas. Lee con cuatro vistas y escucha el original. La traducción se hace en tu dispositivo y el texto de la página nunca se envía.',
  badge: 'Consíguelo en el App Store',
  nav: { views: 'Vistas', pricing: 'Precios', support: 'Ayuda', lang: 'Idioma' },
  headline: ['Dos idiomas', 'en una página.'],
  tagline: ['Cualquier par de 16 idiomas,', 'traducido en tu dispositivo.'],
  what: 'Una extensión de Safari para iPhone y iPad',
  free: 'Descarga gratuita. Incluye compras dentro de la app.',
  video: { open: 'Ver el vídeo', note: '50 segundos, sin sonido, en inglés', label: 'Vídeo de presentación de Interlinear', close: 'Cerrar' },
  qr: { alt: 'Código QR de Interlinear en el App Store', text: ['Escanéalo con la cámara del iPhone o iPad', 'para abrir el App Store'] },
  views: {
    title: 'Cuatro formas de leer.',
    text: ['El original sigue ahí,', 'con la traducción justo al lado.'],
    label: 'Ejemplos de las cuatro vistas',
    alt: (view, pair) => `Safari en un iPhone con «${view}» seleccionado en el menú y una página traducida (${pair})`,
    items: [
      { name: 'Líneas', desc: 'La traducción de cada línea, justo debajo', pair: 'Francés → español' },
      { name: 'Palabras', desc: 'Traducciones pequeñas sobre las palabras', pair: 'Inglés → español' },
      { name: 'Párrafo', desc: 'La traducción después de cada párrafo', pair: 'Japonés → español' },
      { name: 'Todo', desc: '¿Con prisa? Solo la traducción', pair: 'Alemán → español' },
    ],
  },
  voice: {
    title: 'Escucha el original.',
    text: 'Selecciona un texto y toca el altavoz para oírlo con la voz del dispositivo. Cada palabra se resalta al leerla.',
    alt: 'Un texto en inglés con su traducción al español: se resaltan cada palabra inglesa que se lee y su traducción',
  },
  safe: {
    title: ['Privado', 'por diseño.'],
    text: 'La traducción se hace en tu iPhone o iPad. El texto que lees y su traducción nunca se envían al desarrollador ni a nadie, y nunca se guardan. Para mejorar, la app envía estadísticas de uso que no te identifican e informes de errores. Puedes desactivar las estadísticas cuando quieras.',
    items: [
      { title: ['Sin cuenta'], desc: ['Sin registro', 'ni inicio de sesión'] },
      { title: ['Sin anuncios'], desc: ['Ni en la app', 'ni en la extensión'] },
      { title: ['El texto', 'nunca se envía'], desc: ['Todo se traduce', 'en tu dispositivo'] },
      { title: ['Traduce sin', 'IA generativa'], desc: ['Usa la traducción', 'integrada de Apple'] },
    ],
  },
  pricing: {
    title: 'Precios',
    plans: [
      { name: 'Gratis', terms: ['Sin límite los primeros 7 días', 'Después, 1 página al día'] },
      { name: 'Pro mensual', terms: ['Sin límite de páginas', 'Se renueva cada mes'] },
      { name: 'Pro anual', terms: ['Sin límite de páginas', 'Se renueva cada año'] },
      { name: 'Pro de por vida', terms: ['Sin límite de páginas', 'Un pago único'] },
    ],
    maker: ['Interlinear es obra de', 'un desarrollador independiente de Japón.', 'No muestra anuncios:', 'se mantiene gracias a Pro.'],
    terms: [
      'Los 7 días empiezan con la primera página que traduzcas. No se te cobrará nada a menos que elijas un plan.',
      'Todos los planes tienen las mismas vistas y controles. Pro quita el límite de páginas y añade un icono con marco dorado.',
      'Los planes mensual y anual se renuevan automáticamente hasta que los canceles. Para cancelar, abre Ajustes en el iPhone o iPad, toca tu nombre y luego Suscripciones. Comprar el plan de por vida no cancela una suscripción.',
      'Los precios varían según el país o la región. Consulta el precio en el App Store antes de comprar.',
    ],
  },
  footer: {
    requires: 'Funciona en Safari en iPhone (iOS 26.4 o posterior) y iPad (iPadOS 26.4 o posterior)',
    label: 'Páginas relacionadas',
    privacy: 'Política de privacidad (en inglés)',
    history: 'Historial de versiones',
    notes: [
      'Idiomas: inglés, japonés, coreano, chino (simplificado), chino (tradicional), español, portugués (Brasil), francés, alemán, italiano, ruso, turco, polaco, vietnamita, indonesio y tailandés. La vista Palabras está disponible para algunos pares de idiomas. La app no está disponible en China continental.',
      'Las páginas que se muestran son ejemplos escritos para este sitio. Las traducciones son las que Interlinear produjo realmente. El amarillo claro detrás de las traducciones y el color de la muestra de lectura en voz alta se añadieron para verlas mejor.',
      'Apple, iPhone, iPad, Safari y App Store son marcas comerciales de Apple Inc.',
    ],
  },
};
export default copy;
