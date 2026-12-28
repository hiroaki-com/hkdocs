import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - Traduttore web bilingue per Safari su iPhone e iPad',
  description:
    'Due lingue in una pagina. Interlinear è un’estensione di Safari per iPhone e iPad che traduce le pagine web e mostra la traduzione accanto all’originale, tra qualsiasi coppia di 16 lingue. Leggi con quattro viste e ascolta l’originale. La traduzione avviene sul dispositivo e il testo della pagina non viene mai inviato.',
  badge: 'Scarica su App Store',
  nav: { views: 'Viste', pricing: 'Prezzi', support: 'Supporto', lang: 'Lingua' },
  headline: ['Due lingue', 'in una pagina.'],
  tagline: ['Qualsiasi coppia di 16 lingue,', 'tradotta sul tuo dispositivo.'],
  what: 'Un’estensione di Safari per iPhone e iPad',
  free: 'Download gratuito. Offre acquisti in-app.',
  video: { open: 'Guarda il video', note: '50 secondi, senza audio, in inglese', label: 'Video di presentazione di Interlinear', close: 'Chiudi' },
  qr: { alt: 'Codice QR di Interlinear su App Store', text: ['Inquadralo con la fotocamera di iPhone o iPad', 'per aprire App Store'] },
  views: {
    title: 'Quattro modi di leggere.',
    text: ['L’originale resta al suo posto,', 'con la traduzione proprio accanto.'],
    label: 'Esempi delle quattro viste',
    alt: (view, pair) => `Safari su iPhone con “${view}” selezionato nel menu e una pagina tradotta (${pair})`,
    items: [
      { name: 'Righe', desc: 'La traduzione di ogni riga, subito sotto', pair: 'Spagnolo → italiano' },
      { name: 'Parole', desc: 'Piccole traduzioni sopra le parole', pair: 'Inglese → italiano' },
      { name: 'Paragrafo', desc: 'La traduzione dopo ogni paragrafo', pair: 'Giapponese → italiano' },
      { name: 'Tutto', desc: 'Vai di fretta? Solo la traduzione', pair: 'Francese → italiano' },
    ],
  },
  voice: {
    title: 'Ascolta l’originale.',
    text: 'Seleziona un testo e tocca l’altoparlante per sentirlo con la voce del dispositivo. Ogni parola letta viene evidenziata.',
    alt: 'Un testo inglese con la traduzione in italiano: ogni parola inglese letta e la sua traduzione vengono evidenziate a turno',
  },
  safe: {
    title: ['Privato', 'fin dalla progettazione.'],
    text: 'La traduzione avviene sul tuo iPhone o iPad. Il testo che leggi e la traduzione non vengono mai inviati allo sviluppatore né ad altri, e non vengono mai salvati. Per migliorare, l’app invia statistiche di utilizzo che non ti identificano e rapporti sugli arresti anomali. Puoi disattivare le statistiche in qualsiasi momento.',
    items: [
      { title: ['Nessun account'], desc: ['Niente registrazione,', 'niente accesso'] },
      { title: ['Nessuna', 'pubblicità'], desc: ['Né nell’app', 'né nell’estensione'] },
      { title: ['Testo mai', 'inviato'], desc: ['Tutto tradotto', 'sul tuo dispositivo'] },
      { title: ['Traduce senza', 'IA generativa'], desc: ['Usa la traduzione', 'integrata di Apple'] },
    ],
  },
  pricing: {
    title: 'Prezzi',
    plans: [
      { name: 'Gratis', terms: ['Nessun limite per i primi 7 giorni', 'Poi 1 pagina al giorno'] },
      { name: 'Pro mensile', terms: ['Pagine senza limite', 'Si rinnova ogni mese'] },
      { name: 'Pro annuale', terms: ['Pagine senza limite', 'Si rinnova ogni anno'] },
      { name: 'Pro a vita', terms: ['Pagine senza limite', 'Un pagamento unico'] },
    ],
    maker: ['Interlinear è realizzato da', 'uno sviluppatore indipendente in Giappone.', 'Non mostra pubblicità', 'e si sostiene grazie a Pro.'],
    terms: [
      'I 7 giorni iniziano dalla prima pagina che traduci. Non ti verrà addebitato nulla a meno che tu non scelga un piano.',
      'Tutti i piani hanno le stesse viste e gli stessi comandi. Pro toglie il limite di pagine e aggiunge un’icona con cornice dorata.',
      'I piani mensile e annuale si rinnovano automaticamente finché non li annulli. Per annullare, apri Impostazioni su iPhone o iPad, tocca il tuo nome e poi Abbonamenti. L’acquisto del piano a vita non annulla un abbonamento.',
      'I prezzi variano in base al Paese o all’area geografica. Controlla il prezzo su App Store prima di acquistare.',
    ],
  },
  footer: {
    requires: 'Funziona in Safari su iPhone (iOS 26.4 o versioni successive) e iPad (iPadOS 26.4 o versioni successive)',
    label: 'Pagine correlate',
    privacy: 'Informativa sulla privacy (in inglese)',
    history: 'Cronologia versioni',
    notes: [
      'Lingue: inglese, giapponese, coreano, cinese (semplificato), cinese (tradizionale), spagnolo, portoghese (Brasile), francese, tedesco, italiano, russo, turco, polacco, vietnamita, indonesiano e thailandese. La vista Parole è disponibile per alcune coppie di lingue. L’app non è disponibile nella Cina continentale.',
      'Le pagine mostrate sono esempi scritti per questo sito. Le traduzioni sono quelle prodotte realmente da Interlinear. Il giallo chiaro dietro le traduzioni e il colore nell’esempio di lettura ad alta voce sono stati aggiunti per renderli più visibili.',
      'Apple, iPhone, iPad, Safari e App Store sono marchi di Apple Inc.',
    ],
  },
};
export default copy;
