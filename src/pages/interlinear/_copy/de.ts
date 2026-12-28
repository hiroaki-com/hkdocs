import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - Zweisprachiger Web-Übersetzer für Safari auf iPhone und iPad',
  description:
    'Zwei Sprachen auf einer Seite. Interlinear ist eine Safari-Erweiterung für iPhone und iPad, die Webseiten übersetzt und die Übersetzung direkt neben dem Original zeigt, zwischen allen Paaren aus 16 Sprachen. Lies in vier Ansichten und hör dir das Original an. Die Übersetzung läuft auf deinem Gerät, der Seitentext wird nie gesendet.',
  badge: 'Laden im App Store',
  nav: { views: 'Ansichten', pricing: 'Preise', support: 'Support', lang: 'Sprache' },
  headline: ['Zwei Sprachen', 'auf einer Seite.'],
  tagline: ['Jedes Paar aus 16 Sprachen,', 'übersetzt auf deinem Gerät.'],
  what: 'Eine Safari-Erweiterung für iPhone und iPad',
  free: 'Kostenlos laden. Mit In-App-Käufen.',
  video: { open: 'Video ansehen', note: '50 Sekunden, ohne Ton, auf Englisch', label: 'Vorstellungsvideo zu Interlinear', close: 'Schließen' },
  qr: { alt: 'QR-Code zu Interlinear im App Store', text: ['Mit der Kamera von iPhone oder iPad scannen,', 'um den App Store zu öffnen'] },
  views: {
    title: 'Vier Arten zu lesen.',
    text: ['Das Original bleibt stehen,', 'die Übersetzung steht direkt daneben.'],
    label: 'Beispiele der vier Ansichten',
    alt: (view, pair) => `Safari auf dem iPhone mit „${view}“ im Menü ausgewählt und einer übersetzten Seite (${pair})`,
    items: [
      { name: 'Zeilen', desc: 'Die Übersetzung jeder Zeile direkt darunter', pair: 'Französisch → Deutsch' },
      { name: 'Wörter', desc: 'Kleine Übersetzungen über den Wörtern', pair: 'Englisch → Deutsch' },
      { name: 'Absatz', desc: 'Die Übersetzung nach jedem Absatz', pair: 'Japanisch → Deutsch' },
      { name: 'Volltext', desc: 'Keine Zeit? Nur die Übersetzung', pair: 'Koreanisch → Deutsch' },
    ],
  },
  voice: {
    title: 'Hör dir das Original an.',
    text: 'Wähle Text aus und tippe auf den Lautsprecher: Die Stimme deines Geräts liest ihn vor. Jedes gesprochene Wort wird markiert.',
    alt: 'Ein englischer Text mit deutscher Übersetzung: Das gerade gesprochene englische Wort und seine Übersetzung werden nacheinander markiert',
  },
  safe: {
    title: ['Privat', 'von Grund auf.'],
    text: 'Die Übersetzung läuft auf deinem iPhone oder iPad. Der Text, den du liest, und seine Übersetzung werden weder an den Entwickler noch an andere gesendet und nie gespeichert. Zur Verbesserung sendet die App Nutzungsstatistiken, die dich nicht identifizieren, und Absturzberichte. Die Statistiken kannst du jederzeit ausschalten.',
    items: [
      { title: ['Kein Konto'], desc: ['Keine Registrierung,', 'keine Anmeldung'] },
      { title: ['Keine Werbung'], desc: ['Weder in der App', 'noch in der Erweiterung'] },
      { title: ['Text wird', 'nie gesendet'], desc: ['Komplett auf deinem', 'Gerät übersetzt'] },
      { title: ['Übersetzt ohne', 'generative KI'], desc: ['Mit der integrierten', 'Übersetzung von Apple'] },
    ],
  },
  pricing: {
    title: 'Preise',
    plans: [
      { name: 'Kostenlos', terms: ['Die ersten 7 Tage ohne Limit', 'Danach 1 Seite pro Tag'] },
      { name: 'Pro monatlich', terms: ['Keine Seitenbegrenzung', 'Verlängert sich jeden Monat'] },
      { name: 'Pro jährlich', terms: ['Keine Seitenbegrenzung', 'Verlängert sich jedes Jahr'] },
      { name: 'Pro lebenslang', terms: ['Keine Seitenbegrenzung', 'Einmalige Zahlung'] },
    ],
    maker: ['Interlinear kommt von', 'einem unabhängigen Entwickler in Japan.', 'Es zeigt keine Werbung', 'und finanziert sich über Pro.'],
    terms: [
      'Die 7 Tage beginnen mit der ersten Seite, die du übersetzt. Dir wird nichts berechnet, solange du kein Angebot wählst.',
      'Alle Angebote haben dieselben Ansichten und Bedienelemente. Pro hebt die Seitenbegrenzung auf und bietet zusätzlich ein App-Symbol mit Goldrahmen.',
      '„Monatlich“ und „Jährlich“ verlängern sich automatisch, bis du kündigst. Zum Kündigen öffne auf dem iPhone oder iPad die Einstellungen, tippe auf deinen Namen und dann auf „Abonnements“. Der Kauf von „Lebenslang“ kündigt kein Abo.',
      'Die Preise unterscheiden sich je nach Land oder Region. Prüfe den Preis vor dem Kauf im App Store.',
    ],
  },
  footer: {
    requires: 'Funktioniert in Safari auf dem iPhone (iOS 26.4 oder neuer) und iPad (iPadOS 26.4 oder neuer)',
    label: 'Weitere Seiten',
    privacy: 'Datenschutzrichtlinie (auf Englisch)',
    history: 'Versionsverlauf',
    notes: [
      'Sprachen: Englisch, Japanisch, Koreanisch, Chinesisch (vereinfacht), Chinesisch (traditionell), Spanisch, Portugiesisch (Brasilien), Französisch, Deutsch, Italienisch, Russisch, Türkisch, Polnisch, Vietnamesisch, Indonesisch und Thailändisch. Die Ansicht „Wörter“ gibt es für einige Sprachpaare. Auf dem chinesischen Festland ist die App nicht verfügbar.',
      'Die gezeigten Seiten sind Beispiele, die für diese Website geschrieben wurden. Die Übersetzungen hat Interlinear tatsächlich so ausgegeben. Das helle Gelb hinter den Übersetzungen und die Farbe im Vorlesebeispiel wurden zur besseren Erkennbarkeit ergänzt.',
      'Apple, iPhone, iPad, Safari und App Store sind Marken der Apple Inc.',
    ],
  },
};
export default copy;
