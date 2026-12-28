// 値段を変えたときは、terms の年月と一緒に直す
const en = {
  title: 'Interlinear - Bilingual Web Translator for Safari on iPhone and iPad',
  description:
    'Both languages on one page. Interlinear is a Safari extension for iPhone and iPad that translates web pages and shows the translation right next to the original, between any pair of 16 languages. Read in four views and hear the original. Translation runs on your device, and page text is never sent anywhere.',
  badge: 'Download on the App Store',
  nav: { views: 'Views', pricing: 'Pricing', support: 'Support', lang: 'Language' },
  headline: ['Both languages', 'on one page.'],
  tagline: ['Any pair of 16 languages,', 'translated on your device.'],
  what: 'A Safari extension for iPhone and iPad',
  free: 'Free to download. In-app purchases available.',
  video: { open: 'Watch the video', note: '50 seconds, no sound', label: 'Interlinear promo video', close: 'Close' },
  qr: { alt: 'QR code for Interlinear on the App Store', text: ['Scan with your iPhone or iPad camera', 'to open the App Store'] },
  views: {
    title: 'Four ways to read.',
    text: ['Keep the original,', 'with its translation right beside it.'],
    label: 'Samples of the four views',
    alt: (view: string, pair: string) => `Safari on iPhone with “${view}” selected in the menu, showing a page translated from ${pair}`,
    items: [
      { name: 'Lines', desc: 'Translation right below each line', pair: 'Spanish to English' },
      { name: 'Words', desc: 'Small translations above the words', pair: 'German to English' },
      { name: 'Para', desc: 'The translation after each paragraph', pair: 'Japanese to English' },
      { name: 'Full', desc: 'Short on time? Just the translation', pair: 'French to English' },
    ],
  },
  voice: {
    title: 'Hear the original.',
    text: 'Select some text and tap the speaker to hear it in your device’s voice. Each word is highlighted as it is spoken.',
    alt: 'A Spanish text with its English translation, with the highlight moving to each Spanish word as it is spoken',
  },
  safe: {
    title: ['Private', 'by design.'],
    text: 'Translation runs on your iPhone or iPad. The text you read and its translation are never sent to anyone, including the developer, and never stored. To improve the app, it sends usage statistics that don’t identify you, and crash reports. You can turn off the statistics at any time.',
    items: [
      { title: ['No account'], desc: ['Nothing to sign up for,', 'no login'] },
      { title: ['No ads'], desc: ['Not in the app,', 'not in the extension'] },
      { title: ['Page text', 'never sent'], desc: ['Translated entirely', 'on your device'] },
      { title: ['Translated', 'without gen AI'], desc: ['Uses the translation', 'built in by Apple'] },
    ],
  },
  pricing: {
    title: 'Pricing',
    plans: [
      { name: 'Free', price: '$0', unit: '', terms: ['No limit for the first 7 days', 'Then 1 page every day'] },
      { name: 'Pro Monthly', price: '$1.99', unit: '/ month', terms: ['No limit on pages', 'Renews every month'] },
      { name: 'Pro Yearly', price: '$9.99', unit: '/ year', terms: ['No limit on pages', 'Renews every year'] },
      { name: 'Pro Lifetime', price: '$24.99', unit: '', terms: ['No limit on pages', 'Pay once'] },
    ],
    maker: ['Interlinear is made by', 'an independent developer in Japan.', 'It shows no ads,', 'and Pro is what keeps it going.'],
    terms: [
      'The 7 days start with the first page you translate. You are never charged unless you choose a plan.',
      'Every plan has the same views and controls. Pro removes the page limit and adds a gold-framed app icon.',
      'Monthly and Yearly renew automatically until you cancel. To cancel, open Settings on your iPhone or iPad, tap your name, then Subscriptions. Buying Lifetime does not cancel a subscription.',
      'Prices are for the U.S. App Store as of December 2026 and vary by country or region. Check the price on the App Store before you buy.',
    ],
  },
  footer: {
    requires: 'Works in Safari on iPhone (iOS 26.4 or later) and iPad (iPadOS 26.4 or later)',
    label: 'Related pages',
    privacy: 'Privacy Policy',
    history: 'Version history',
    notes: [
      'Languages: English, Japanese, Korean, Chinese (Simplified), Chinese (Traditional), Spanish, Portuguese (Brazil), French, German, Italian, Russian, Turkish, Polish, Vietnamese, Indonesian, and Thai. The Words view is available for some language pairs. The app is not available in mainland China.',
      'The pages shown are samples written for this site. Their translations are what Interlinear actually produced. The pale yellow behind the translations and the highlight color in the read-aloud sample were added to make them easier to see.',
      'Apple, iPhone, iPad, Safari, and App Store are trademarks of Apple Inc.',
    ],
  },
};
export default en;
