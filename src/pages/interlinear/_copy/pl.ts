import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - Dwujęzyczny tłumacz stron dla Safari na iPhonie i iPadzie',
  description:
    'Dwa języki na jednej stronie. Interlinear to rozszerzenie Safari na iPhone’a i iPada, które tłumaczy strony internetowe i pokazuje tłumaczenie tuż obok oryginału, dla dowolnej pary z 16 języków. Czytaj w czterech widokach i słuchaj oryginału. Tłumaczenie odbywa się na urządzeniu, a tekst strony nigdy nie jest wysyłany.',
  badge: 'Pobierz w App Store',
  nav: { views: 'Widoki', pricing: 'Cennik', support: 'Pomoc', lang: 'Język' },
  headline: ['Dwa języki', 'na jednej stronie.'],
  tagline: ['Dowolna para z 16 języków,', 'tłumaczona na urządzeniu.'],
  what: 'Rozszerzenie Safari na iPhone’a i iPada',
  free: 'Pobieranie za darmo. Zawiera zakupy w aplikacji.',
  video: { open: 'Obejrzyj film', note: '50 sekund, bez dźwięku, po angielsku', label: 'Film o aplikacji Interlinear', close: 'Zamknij' },
  qr: { alt: 'Kod QR aplikacji Interlinear w App Store', text: ['Zeskanuj aparatem iPhone’a lub iPada,', 'aby otworzyć App Store'] },
  views: {
    title: 'Cztery sposoby czytania.',
    text: ['Oryginał zostaje na miejscu,', 'a tłumaczenie jest tuż obok.'],
    label: 'Przykłady czterech widoków',
    alt: (view, pair) => `Safari na iPhonie z widokiem „${view}” wybranym w menu i przetłumaczoną stroną (${pair})`,
    items: [
      { name: 'Wiersze', desc: 'Tłumaczenie każdego wiersza tuż pod nim', pair: 'Hiszpański → polski' },
      { name: 'Słowa', desc: 'Małe tłumaczenia nad słowami', pair: 'Angielski → polski' },
      { name: 'Akapit', desc: 'Tłumaczenie po każdym akapicie', pair: 'Japoński → polski' },
      { name: 'Całość', desc: 'Mało czasu? Samo tłumaczenie', pair: 'Francuski → polski' },
    ],
  },
  voice: {
    title: 'Posłuchaj oryginału.',
    text: 'Zaznacz tekst i stuknij głośnik, aby usłyszeć go głosem urządzenia. Czytane słowo jest wyróżniane.',
    alt: 'Hiszpański tekst z polskim tłumaczeniem: kolejne czytane słowa hiszpańskie są wyróżniane kolorem',
  },
  safe: {
    title: ['Prywatność', 'od podstaw.'],
    text: 'Tłumaczenie odbywa się na twoim iPhonie lub iPadzie. Tekst, który czytasz, i jego tłumaczenie nigdy nie trafiają do twórcy ani nikogo innego i nigdy nie są zapisywane. Aby się rozwijać, aplikacja wysyła statystyki użycia, które cię nie identyfikują, oraz raporty o awariach. Statystyki możesz wyłączyć w każdej chwili.',
    items: [
      { title: ['Bez konta'], desc: ['Bez rejestracji', 'i logowania'] },
      { title: ['Bez reklam'], desc: ['Ani w aplikacji,', 'ani w rozszerzeniu'] },
      { title: ['Tekst nie jest', 'wysyłany'], desc: ['Całe tłumaczenie', 'na urządzeniu'] },
      { title: ['Tłumaczy bez', 'generatywnej AI'], desc: ['Używa tłumaczenia', 'wbudowanego przez Apple'] },
    ],
  },
  pricing: {
    title: 'Cennik',
    plans: [
      { name: 'Za darmo', terms: ['Pierwsze 7 dni bez limitu', 'Potem 1 strona dziennie'] },
      { name: 'Pro na miesiąc', terms: ['Bez limitu stron', 'Odnawia się co miesiąc'] },
      { name: 'Pro na rok', terms: ['Bez limitu stron', 'Odnawia się co rok'] },
      { name: 'Pro na zawsze', terms: ['Bez limitu stron', 'Jednorazowa płatność'] },
    ],
    maker: ['Interlinear tworzy', 'niezależny programista z Japonii.', 'Aplikacja nie ma reklam', 'i utrzymuje się dzięki Pro.'],
    terms: [
      '7 dni liczy się od pierwszej przetłumaczonej strony. Nie zapłacisz nic, dopóki nie wybierzesz planu.',
      'Widoki i funkcje są takie same we wszystkich planach. Pro znosi limit stron i dodaje ikonę w złotej ramce.',
      'Plany miesięczny i roczny odnawiają się automatycznie do momentu anulowania. Aby anulować, otwórz Ustawienia na iPhonie lub iPadzie, stuknij swoje imię, a potem Subskrypcje. Zakup planu na zawsze nie anuluje subskrypcji.',
      'Ceny różnią się w zależności od kraju lub regionu. Przed zakupem sprawdź cenę w App Store.',
    ],
  },
  footer: {
    requires: 'Działa w Safari na iPhonie (iOS 26.4 lub nowszy) i iPadzie (iPadOS 26.4 lub nowszy)',
    label: 'Powiązane strony',
    privacy: 'Polityka prywatności (po angielsku)',
    history: 'Historia wersji',
    notes: [
      'Języki: angielski, japoński, koreański, chiński (uproszczony), chiński (tradycyjny), hiszpański, portugalski (Brazylia), francuski, niemiecki, włoski, rosyjski, turecki, polski, wietnamski, indonezyjski i tajski. Widok Słowa jest dostępny dla niektórych par języków. Aplikacja nie jest dostępna w Chinach kontynentalnych.',
      'Pokazane strony to przykłady napisane na potrzeby tej witryny. Tłumaczenia to rzeczywiste wyniki działania Interlinear. Jasnożółte tło tłumaczeń i kolor w przykładzie czytania na głos dodano, aby były lepiej widoczne.',
      'Apple, iPhone, iPad, Safari i App Store są znakami towarowymi Apple Inc.',
    ],
  },
};
export default copy;
