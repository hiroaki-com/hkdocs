// 紹介ページ（LP）の言語。日本語と英語はサイトの言語（i18n）のページ、ほかの 14 言語は LP だけを日本語のビルドで足す（docusaurus.config.ts）。
// path の順に、言語の切り替えのメニューへ並べる。offer は、ブラウザの言語が違う人に出す案内。badge は App Store のバッジの幅（高さ 48）、fit は見出しの大きさの倍率（長い言語だけ小さくする）
export const LANGS = {
  en: { path: '/en/interlinear/', label: 'English', offer: 'View in English', og: 'en_US', badge: 144 },
  ja: { path: '/interlinear/', label: '日本語', offer: '日本語で見る', og: 'ja_JP', badge: 131 },
  ko: { path: '/interlinear/ko/', label: '한국어', offer: '한국어로 보기', og: 'ko_KR', badge: 156 },
  'zh-Hans': { path: '/interlinear/zh-hans/', label: '简体中文', offer: '查看简体中文版', og: 'zh_CN', badge: 131 },
  'zh-Hant': { path: '/interlinear/zh-hant/', label: '繁體中文', offer: '查看繁體中文版', og: 'zh_TW', badge: 131 },
  es: { path: '/interlinear/es/', label: 'Español', offer: 'Ver en español', og: 'es_ES', badge: 144 },
  'pt-BR': { path: '/interlinear/pt-br/', label: 'Português (Brasil)', offer: 'Ver em português', og: 'pt_BR', badge: 144 },
  fr: { path: '/interlinear/fr/', label: 'Français', offer: 'Voir en français', og: 'fr_FR', badge: 152 },
  de: { path: '/interlinear/de/', label: 'Deutsch', offer: 'Auf Deutsch ansehen', og: 'de_DE', badge: 144 },
  it: { path: '/interlinear/it/', label: 'Italiano', offer: 'Vedi in italiano', og: 'it_IT', badge: 144 },
  ru: { path: '/interlinear/ru/', label: 'Русский', offer: 'Смотреть на русском', og: 'ru_RU', badge: 144, fit: 0.77 },
  tr: { path: '/interlinear/tr/', label: 'Türkçe', offer: 'Türkçe görüntüle', og: 'tr_TR', badge: 182 },
  pl: { path: '/interlinear/pl/', label: 'Polski', offer: 'Zobacz po polsku', og: 'pl_PL', badge: 144, fit: 0.88 },
  vi: { path: '/interlinear/vi/', label: 'Tiếng Việt', offer: 'Xem bằng tiếng Việt', og: 'vi_VN', badge: 144 },
  id: { path: '/interlinear/id/', label: 'Bahasa Indonesia', offer: 'Lihat dalam bahasa Indonesia', og: 'id_ID', badge: 144, fit: 0.93 },
  th: { path: '/interlinear/th/', label: 'ไทย', offer: 'ดูเป็นภาษาไทย', og: 'th_TH', badge: 144 },
} satisfies Record<string, { path: string; label: string; offer: string; og: string; badge: number; fit?: number }>;

export type Lang = keyof typeof LANGS;
export const EXTRA = (Object.keys(LANGS) as Lang[]).filter((l) => l !== 'ja' && l !== 'en');

// ブラウザの言語の並びから、いちばん合う LP の言語を選ぶ。どれも無ければ英語
export const bestLang = (prefs: readonly string[]): Lang => {
  for (const p of prefs) {
    const [code, ...rest] = p.toLowerCase().split('-');
    if (code === 'zh') return rest.includes('hant') || (!rest.includes('hans') && rest.some((r) => ['tw', 'hk', 'mo'].includes(r))) ? 'zh-Hant' : 'zh-Hans';
    if (code === 'pt') return 'pt-BR';
    if (Object.hasOwn(LANGS, code)) return code as Lang;
  }
  return 'en';
};
