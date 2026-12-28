import React, { useEffect, useRef, useState } from 'react';
import type { JSX } from 'react';
import Head from '@docusaurus/Head';
import base from '../yakubun/index.module.css';
import styles from './index.module.css';
import { LANGS, bestLang, type Lang } from './_langs';
import type { Copy } from './_copy';

const APP_ID = '6840257113';

// 安全性の 4 つのカードのアイコン（24×24 の線画。文の順と同じ）
const ICONS = [
  <React.Fragment key="account"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7M3 3l18 18" /></React.Fragment>, // 登録不要
  <React.Fragment key="ads"><path d="M4 10v4h3l8 4V6l-8 4zM18 9.5a4 4 0 0 1 0 5" /><path d="M3 3l18 18" /></React.Fragment>, // 広告なし
  <React.Fragment key="device"><rect x="6" y="2" width="12" height="20" rx="3" /><rect x="9.5" y="11" width="5" height="4" rx="1" /><path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11" /></React.Fragment>, // 端末の中だけ
  <path key="ai" d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8zM3 3l18 18" />, // 生成 AI 不使用
];

// 見本の画像の名前（文の順と同じ）
const VIEWS = ['interlinear', 'word', 'paragraph', 'full'];

// 中国本土を除く全地域で配信しているので、国コードを付けず、利用者の国のストアへ送る
const appStoreUrl = (ct: string) =>
  `https://apps.apple.com/app/apple-store/id${APP_ID}?pt=129688386&mt=8&ct=hkdocs-interlinear-${ct}`;

// サイトの言語のページは、サイトの設定（docusaurus.config.ts の htmlLang）と同じ値にする
const HTML_LANG: Partial<Record<Lang, string>> = { ja: 'ja-JP', en: 'en-US' };

// ct の末尾。どのボタン・どの言語から来たかを App Store Connect で数える（日本語だけ末尾なし）
const ctOf = (lang: Lang) => (lang === 'ja' ? '' : `-${lang}`);

// 明朝にあたる書体を内蔵しない端末のために、見出しの字の分だけフォントを取る（日本語は Apple の端末では内蔵の明朝を使う）
const SERIF: Partial<Record<Lang, string>> = { ja: 'JP', ko: 'KR', 'zh-Hans': 'SC', 'zh-Hant': 'TC', th: 'Thai' };
const headlineFont = (t: Copy, name: string) => {
  const chars = [...t.headline, t.views.title, t.voice.title, ...t.safe.title, t.pricing.title].join('');
  return `https://fonts.googleapis.com/css2?family=Noto+Serif+${name}:wght@600&display=swap&text=${encodeURIComponent([...new Set(chars)].join(''))}`;
};

// 漢字・タイ文字の言語は、語の間に空白を置かない
const SPACELESS = ['ja', 'zh-Hans', 'zh-Hant', 'th'];

const jsonLd = (t: Copy, lang: Lang) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Interlinear',
    description: t.description,
    operatingSystem: 'iOS 26.4, iPadOS 26.4',
    applicationCategory: 'UtilitiesApplication',
    url: `https://hkdocs.com${LANGS[lang].path}`,
    installUrl: `https://apps.apple.com/app/id${APP_ID}`,
    inLanguage: lang,
    offers: { '@type': 'Offer', price: '0', priceCurrency: lang === 'ja' ? 'JPY' : 'USD' },
    publisher: { '@type': 'Organization', name: 'HKDOCS', url: 'https://hkdocs.com/' },
  });

// 区切りの後ろの空白。漢字・タイ文字の言語では、英数字で終わる区切りの後ろにだけ置く
const gapOf = (lang: Lang) => (phrase: string) => (!SPACELESS.includes(lang) || /[!-~]$/.test(phrase) ? ' ' : '');

// 狭い画面でも言葉の途中で改行しないように、区切りごとに span で包む
function Phrases({ words, gap }: { words: string[]; gap: (phrase: string) => string }): JSX.Element {
  return <>{words.map((w) => <React.Fragment key={w}><span>{w}</span>{gap(w)}</React.Fragment>)}</>;
}

const BADGE: Partial<Record<Lang, string>> = { en: 'app-store-badge-en', ja: 'yakubun-app-store-badge-ja' };

function StoreBadge({ t, lang, place }: { t: Copy; lang: Lang; place: string }): JSX.Element {
  return (
    <a className={base.badge} href={appStoreUrl(place + ctOf(lang))}>
      <img src={`/img/${BADGE[lang] ?? `interlinear-app-store-badge-${lang}`}.svg`} alt={t.badge} width={LANGS[lang].badge} height={48} />
    </a>
  );
}

function PromoVideo({ t }: { t: Copy['video'] }): JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const open = () => {
    dialog.current?.showModal();
    // 自動再生を断る設定の端末では、再生ボタンが残るだけでよい
    video.current?.play().catch(() => {});
  };

  return (
    <>
      <button type="button" className={base.play} onClick={open}>
        {t.open}<small>{t.note}</small>
      </button>
      <dialog
        ref={dialog}
        className={base.dialog}
        aria-label={t.label}
        onClose={() => video.current?.pause()}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <video ref={video} src="/video/interlinear-lp-promo.mp4" width={720} height={1280} preload="none" controls muted playsInline />
        <button type="button" onClick={() => dialog.current?.close()}>{t.close}</button>
      </dialog>
    </>
  );
}

// 言語の切り替え。スクリプトなしで開き、検索エンジンもリンクをたどれる
function LangMenu({ lang, label }: { lang: Lang; label: string }): JSX.Element {
  return (
    <details className={styles.langs}>
      <summary aria-label={`${label}: ${LANGS[lang].label}`}>
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.5 4 5.600 4 9s-1.400 6.500-4 9c-2.600-2.500-4-5.600-4-9s1.400-6.500 4-9z" /></svg>
        <span className={base.wideOnly}>{LANGS[lang].label}</span>
      </summary>
      <ul>
        {(Object.keys(LANGS) as Lang[]).map((l) => (
          <li key={l}><a href={LANGS[l].path} hrefLang={l} lang={l} aria-current={l === lang ? 'page' : undefined}>{LANGS[l].label}</a></li>
        ))}
      </ul>
    </details>
  );
}

// ブラウザの言語がページと違う人に案内する言語。自動では移さない（共有されたリンクの言語を変えず、検索エンジンにも全部のページを見せるため）。
// ほかの言語の LP から来た人は、自分で選んだので出さない。選んだ言語を端末に残さなくて済むように、来た元のページで見分ける
function useOffer(lang: Lang): Lang | null {
  const [offer, setOffer] = useState<Lang | null>(null);
  useEffect(() => {
    const from = document.referrer && new URL(document.referrer);
    const chosen = from && from.origin === location.origin && Object.values(LANGS).some((l) => l.path === from.pathname);
    const best = bestLang(navigator.languages);
    setOffer(chosen || best === lang ? null : best);
  }, [lang]);
  return offer;
}

export default function Landing({ lang, t }: { lang: Lang; t: Copy }): JSX.Element {
  // サポートとプライバシーは日本語と英語だけにあるので、ほかの言語からは英語のページへ送る
  const root = lang === 'ja' ? '/interlinear' : '/en/interlinear';
  const home = lang === 'ja' ? '/' : '/en/';
  const img = '/img/interlinear-';
  const share = `https://hkdocs.com/img/interlinear-share-${lang}.jpg`;
  const gap = gapOf(lang);
  const offer = useOffer(lang);
  const serif = SERIF[lang];
  const { fit = 1 } = LANGS[lang] as { fit?: number };

  return (
    <div className={`${base.page} ${styles.page} ${serif ? '' : styles.latin} ${offer ? styles.offered : ''}`} style={{ '--fit': fit } as React.CSSProperties}>
      <Head>
        <html lang={HTML_LANG[lang] ?? lang} />
        <title>{t.title}</title>
        <meta name="description" content={t.description} />
        <meta property="og:title" content={t.title} />
        <meta property="og:description" content={t.description} />
        <meta property="og:image" content={share} />
        <meta name="twitter:image" content={share} />
        <meta name="apple-itunes-app" content={`app-id=${APP_ID}`} />
        {serif && <link rel="stylesheet" href={headlineFont(t, serif)} />}
        <script type="application/ld+json">{jsonLd(t, lang)}</script>
      </Head>

      {/* メニューより前に置く。開いた言語の一覧が、案内の上に重なる */}
      {offer && <a className={styles.offer} href={LANGS[offer].path} hrefLang={offer} lang={offer}>{LANGS[offer].offer} →</a>}
      <nav className={base.nav} aria-label="Interlinear">
        <a className={base.brand} href="#top">
          <img src={`${img}lp-icon.webp`} alt="" width={32} height={32} />
          Interlinear
        </a>
        <a className={base.wideOnly} href="#views">{t.nav.views}</a>
        <a className={base.wideOnly} href="#pricing">{t.nav.pricing}</a>
        <a href={`${root}/support/`}>{t.nav.support}</a>
        <LangMenu lang={lang} label={t.nav.lang} />
      </nav>

      <header id="top" className={base.hero}>
        <picture className={base.sky}>
          <source media="(min-width: 800px) and (orientation: landscape)" srcSet={`${img}lp-hero-wide.webp`} />
          <img src={`${img}lp-hero-tall.webp`} alt="" fetchPriority="high" />
        </picture>
        <h1 className={styles.headline}><Phrases words={t.headline} gap={gap} /></h1>
        <div className={base.lead}>
          <p className={`${base.tagline} ${styles.tagline}`}><Phrases words={t.tagline} gap={gap} /></p>
          <p className={base.what}>{t.what}</p>
          <div className={base.actions}>
            <StoreBadge t={t} lang={lang} place="lp" />
            <PromoVideo t={t.video} />
          </div>
          <p className={base.free}>{t.free}</p>
          <div className={base.qr}>
            <img src={`${img}qr-lp-${lang}.svg`} alt={t.qr.alt} width={96} height={96} />
            <span>{t.qr.text[0]}{gap(t.qr.text[0])}<br />{t.qr.text[1]}</span>
          </div>
        </div>
      </header>

      <main>
        <section id="views" className={`${base.section} ${base.dotRight}`}>
          <h2>{t.views.title}</h2>
          <p className={base.text}><Phrases words={t.views.text} gap={gap} /></p>
          <ul className={base.views} tabIndex={0} aria-label={t.views.label}>
            {t.views.items.map((v, i) => (
              <li key={VIEWS[i]}>
                <img src={`${img}lp-view-${VIEWS[i]}-${lang}.webp`} alt={t.views.alt(v.name, v.pair)} width={760} height={1603} loading="lazy" />
                <h3>{v.name}</h3>
                <p>{v.desc}</p>
                <p className={styles.pair}>{v.pair}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${base.section} ${base.dotLeft}`}>
          <h2>{t.voice.title}</h2>
          <p className={base.text}>{t.voice.text}</p>
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={`${img}lp-voice-still-${lang}.webp`} />
            <img className={base.voice} src={`${img}lp-voice-${lang}.webp`} alt={t.voice.alt} width={804} height={500} loading="lazy" />
          </picture>
        </section>

        <section className={`${base.section} ${base.dark}`}>
          <h2>{t.safe.title[0]}{gap(t.safe.title[0])}<br className={base.narrowOnly} />{t.safe.title[1]}</h2>
          <p className={base.text}>{t.safe.text}</p>
          <ul className={base.safe}>
            {t.safe.items.map((s, i) => (
              <li key={s.title.join('')}>
                <svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[i]}</svg>
                <h3><Phrases words={s.title} gap={gap} /></h3>
                <p><Phrases words={s.desc} gap={gap} /></p>
              </li>
            ))}
          </ul>
          <div className={base.cta}><StoreBadge t={t} lang={lang} place="lp-mid" /></div>
        </section>

        <section id="pricing" className={`${base.section} ${base.dotRight}`}>
          <h2>{t.pricing.title}</h2>
          <ul className={base.plans}>
            {t.pricing.plans.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                {p.price && <p className={base.price}>{p.price}{p.unit && <small> {p.unit}</small>}</p>}
                <div className={base.term}>{p.terms.map((x) => <p key={x}>{x}</p>)}</div>
              </li>
            ))}
          </ul>
          <p className={base.maker}><Phrases words={t.pricing.maker} gap={gap} /></p>
          <ul className={base.terms}>
            {t.pricing.terms.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>
      </main>

      <footer className={base.footer}>
        <img src={`${img}lp-icon.webp`} alt="" width={72} height={72} loading="lazy" />
        <p className={base.closing}><Phrases words={t.headline} gap={gap} /></p>
        <StoreBadge t={t} lang={lang} place="lp-end" />
        <p className={base.free}>{t.footer.requires}</p>
        <nav aria-label={t.footer.label}>
          <a href={`${root}/support/`}>{t.nav.support}</a>
          <a href={`${root}/privacy/`}>{t.footer.privacy}</a>
          <a href={appStoreUrl(`lp-end${ctOf(lang)}`)}>{t.footer.history}</a>
          <a href="mailto:info@hkdocs.com">info@hkdocs.com</a>
          <a href={home}>HKDocs</a>
        </nav>
        <small>
          {t.footer.notes.map((n) => <React.Fragment key={n}>{n}<br /></React.Fragment>)}
          © 2026 HKDOCS
        </small>
      </footer>
    </div>
  );
}
