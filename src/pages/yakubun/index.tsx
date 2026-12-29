import React, { useRef } from 'react';
import type { JSX } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

const APP_ID = '6827465815';
const PAGE_URL = 'https://hkdocs.com/yakubun/';
const SHARE_IMAGE = 'https://hkdocs.com/img/yakubun-share-ja.jpg';
const CATCHPHRASE = ['原文の一番近くに、', '訳文を。'];
const TITLE = '訳文 - iPhone・iPad の Safari で英語サイトを翻訳し、対訳で読む・聞く';
const DESCRIPTION =
  `${CATCHPHRASE.join('')}「訳文」は、Safari で開いた英語のサイトを翻訳し、原文のすぐ近くに日本語の訳を並べる iPhone・iPad 用の機能拡張です。行間・段落・単語・全文の 4 つの表示で読み、英文を声で聞けます。翻訳は端末の中だけで行い、読んだ記事を外へ送りません。`;

// ct は、どのボタンから来たかを App Store Connect で数えるための名前
const appStoreUrl = (ct: string) =>
  `https://apps.apple.com/jp/app/apple-store/id${APP_ID}?pt=129688386&mt=8&ct=${ct}`;

// 見出しの字は Apple の端末では内蔵の明朝を使い、ほかの端末だけこの字の分のフォントを取る。見出しを変えたら、ここも直す
const HEADLINE_CHARS = [...new Set(`${CATCHPHRASE.join('')}読み方は4つから。英文を声で聞く。安全でプライベートな設計料金`)].join('');
const HEADLINE_FONT = `https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@600&display=swap&text=${encodeURIComponent(HEADLINE_CHARS)}`;

const JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: '訳文',
  alternateName: 'Yakubun',
  description: DESCRIPTION,
  operatingSystem: 'iOS 26.4, iPadOS 26.4',
  applicationCategory: 'UtilitiesApplication',
  url: PAGE_URL,
  installUrl: `https://apps.apple.com/jp/app/id${APP_ID}`,
  inLanguage: 'ja',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
  publisher: { '@type': 'Organization', name: 'HKDOCS', url: 'https://hkdocs.com/' },
});

const VIEWS = [
  { img: 'interlinear', name: '行間', desc: '各行の下に、その行の訳' },
  { img: 'word', name: '単語', desc: '英単語の上に、小さく訳' },
  { img: 'paragraph', name: '段落', desc: '段落の後に、まとめて訳' },
  { img: 'full', name: '全文', desc: '急ぐときは、訳だけ' },
];

// アイコンは 24×24 の線画。title と desc は、Phrases で改行してよい所に分けて持つ
const SAFE = [
  {
    title: ['登録不要'],
    desc: ['会員登録も', 'ログインもなし'],
    icon: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7M3 3l18 18" /></>,
  },
  {
    title: ['個人情報の', '取得なし'],
    desc: ['名前も閲覧の記録も', '集めない'],
    icon: <path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5" />,
  },
  {
    title: ['データの', '外部送信なし'],
    desc: ['翻訳は', '端末の中だけで完結'],
    icon: <><rect x="6" y="2" width="12" height="20" rx="3" /><rect x="9.5" y="11" width="5" height="4" rx="1" /><path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11" /></>,
  },
  {
    title: ['翻訳に', '生成AI不使用'],
    desc: ['Apple の', '翻訳機能で訳す'],
    icon: <path d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8zM3 3l18 18" />,
  },
];

// 日本の App Store の値段。変えたときは PRICE_DATE と一緒に直す
const PRICE_DATE = '2026 年 12 月';
const PLANS = [
  { name: '無料', price: '¥0', unit: '', terms: ['はじめの 7 日は制限なし', 'その後は 1 日 1 ページ'] },
  { name: 'Pro 月額', price: '¥300', unit: '/ 月', terms: ['ページ数の制限なし', '1 か月ごとに自動で更新'] },
  { name: 'Pro 年額', price: '¥1,500', unit: '/ 年', terms: ['ページ数の制限なし', '1 年ごとに自動で更新'] },
  { name: 'Pro 買い切り', price: '¥3,000', unit: '', terms: ['ページ数の制限なし', 'お支払いは一度だけ'] },
];

// 狭い画面でも言葉の途中で改行しないように、区切りごとに span で包む
function Phrases({ words }: { words: string[] }): JSX.Element {
  return <>{words.map((w) => <span key={w}>{w}</span>)}</>;
}

function StoreBadge({ ct }: { ct: string }): JSX.Element {
  return (
    <a className={styles.badge} href={appStoreUrl(ct)}>
      <img src={useBaseUrl('/img/yakubun-app-store-badge-ja.svg')} alt="App Store からダウンロード" width={164} height={60} />
    </a>
  );
}

function PromoVideo(): JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const open = () => {
    dialog.current?.showModal();
    // 自動再生を断る設定の端末では、再生ボタンが残るだけでよい
    video.current?.play().catch(() => {});
  };

  return (
    <>
      <button type="button" className={styles.play} onClick={open}>
        動画を見る<small>32 秒・音なし</small>
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="訳文の紹介動画"
        onClose={() => video.current?.pause()}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <video ref={video} src={useBaseUrl('/video/yakubun-lp-promo.mp4')} width={720} height={1280} preload="none" controls muted playsInline />
        <button type="button" onClick={() => dialog.current?.close()}>閉じる</button>
      </dialog>
    </>
  );
}

export default function YakubunLanding(): JSX.Element {
  const img = useBaseUrl('/img/yakubun-');

  return (
    <div className={`${styles.page} ${styles.day}`}>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={SHARE_IMAGE} />
        <meta name="twitter:image" content={SHARE_IMAGE} />
        <meta name="apple-itunes-app" content={`app-id=${APP_ID}`} />
        <link rel="stylesheet" href={HEADLINE_FONT} />
        <script type="application/ld+json">{JSON_LD}</script>
      </Head>

      <nav className={styles.nav} aria-label="訳文">
        <a className={styles.brand} href="#top">
          <img src={`${img}lp-icon.webp`} alt="" width={32} height={32} />
          訳文
        </a>
        <a className={styles.wideOnly} href="#views">読み方</a>
        <a className={styles.wideOnly} href="#pricing">料金</a>
        <Link to="/yakubun/support/">サポート</Link>
      </nav>

      <header id="top" className={styles.hero}>
        <picture className={styles.sky}>
          <source media="(min-width: 800px) and (orientation: landscape)" srcSet={`${img}lp-sakura-wide.webp`} />
          <img src={`${img}lp-sakura-tall.webp`} alt="" fetchPriority="high" />
        </picture>
        <h1 className={styles.headline}>
          <Phrases words={CATCHPHRASE} />
        </h1>
        <div className={styles.lead}>
          <p className={styles.tagline}><Phrases words={['国産でプライベートな', 'インターネット翻訳機']} /></p>
          <p className={styles.what}>iPhone・iPad の Safari 機能拡張</p>
          <div className={styles.actions}>
            <StoreBadge ct="hkdocs-lp" />
            <PromoVideo />
          </div>
          <p className={styles.free}>ダウンロード無料・アプリ内課金あり</p>
          <div className={styles.qr}>
            <img src={`${img}qr-lp.svg`} alt="App Store の「訳文」のページの QR コード" width={96} height={96} />
            <span>iPhone・iPad のカメラで<br />読み取ると App Store が開きます</span>
          </div>
        </div>
      </header>

      <main>
        <section id="views" className={`${styles.section} ${styles.dotRight}`}>
          <h2>読み方は4つから。</h2>
          <p className={styles.text}><Phrases words={['原文を残したまま、', 'すぐ近くに訳を並べます。']} /></p>
          <ul className={styles.views} tabIndex={0} aria-label="4 つの表示の見本">
            {VIEWS.map((v) => (
              <li key={v.img}>
                <img src={`${img}lp-view-${v.img}.webp`} alt={`iPhone の Safari で、メニューの「${v.name}」を押して英語の記事を訳した画面`} width={760} height={1603} loading="lazy" />
                <h3>{v.name}</h3>
                <p>{v.desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${styles.section} ${styles.dotLeft}`}>
          <h2>英文を声で聞く。</h2>
          <p className={styles.text}>英文を選んでスピーカーを押すと、端末の声で読み上げます。読んでいる語とその訳に、色が付いて動きます。</p>
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={`${img}lp-voice-still.webp`} />
            <img className={styles.voice} src={`${img}lp-voice.webp`} alt="読み上げに合わせて、読んでいる英語の語と、その訳のハイライトが動く画面" width={804} height={500} loading="lazy" />
          </picture>
        </section>

        <section className={`${styles.section} ${styles.dark}`}>
          <h2>安全で<br className={styles.narrowOnly} />プライベートな設計</h2>
          <p className={styles.text}>情報の流出や、入力した内容の使われ方が気になる時代です。「訳文」は、翻訳を iPhone・iPad の中だけで行います。記事の本文と訳文は、開発者を含めてどこにも送らず、保存もしません。個人情報も取得しません。</p>
          <ul className={styles.safe}>
            {SAFE.map((s) => (
              <li key={s.title.join('')}>
                <svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{s.icon}</svg>
                <h3><Phrases words={s.title} /></h3>
                <p><Phrases words={s.desc} /></p>
              </li>
            ))}
          </ul>
          <div className={styles.cta}><StoreBadge ct="hkdocs-lp-mid" /></div>
        </section>

        <section id="pricing" className={`${styles.section} ${styles.dotRight}`}>
          <h2>料金</h2>
          <ul className={styles.plans}>
            {PLANS.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p className={styles.price}>{p.price}{p.unit && <small> {p.unit}</small>}</p>
                <div className={styles.term}>{p.terms.map((t) => <p key={t}>{t}</p>)}</div>
              </li>
            ))}
          </ul>
          <p className={styles.maker}><Phrases words={['「訳文」は、', '日本の個人開発者が作っています。', '広告は載せず、', 'Pro の収入だけで開発を続けています。']} /></p>
          <ul className={styles.terms}>
            <li>無料の 7 日は、初めて訳した日から数えます。過ぎても、自動で有料になることはありません。</li>
            <li>使える表示と操作は、どのプランも同じです。Pro では、ページ数の制限がなくなり、金枠のアイコンも選べます。</li>
            <li>月額と年額は、解約するまで自動で更新されます。解約は、iPhone・iPad の「設定」→ 自分の名前 →「サブスクリプション」からできます。買い切りを購入しても、購読は自動では止まりません。</li>
            <li>値段は、日本の App Store の {PRICE_DATE}時点のものです。購入の前に、App Store の表示を確かめてください。</li>
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <img src={`${img}lp-icon.webp`} alt="" width={72} height={72} loading="lazy" />
        <p className={styles.closing}>{CATCHPHRASE.join('')}</p>
        <StoreBadge ct="hkdocs-lp-end" />
        <p className={styles.free}>iPhone（iOS 26.4 以降）・iPad（iPadOS 26.4 以降）の Safari で使えます</p>
        <nav aria-label="関連ページ">
          <Link to="/yakubun/support/">サポート</Link>
          <Link to="/yakubun/privacy/">プライバシーポリシー</Link>
          <a href={appStoreUrl('hkdocs-lp-end')}>更新履歴</a>
          <a href="mailto:info@hkdocs.com">info@hkdocs.com</a>
          <Link to="/">HKDocs</Link>
        </nav>
        <small>
          画面の英文は、見本用に作った記事です。日本語は「訳文」が実際に訳したものです。訳の下の薄い黄色と、読み上げの画面の色は、見やすさのために付けています。
          <br />
          iPhone、iPad、Safari、App Store は、Apple Inc. の商標です。iPhone の商標は、アイホン株式会社のライセンスにもとづき使用されています。
          <br />© 2026 HKDOCS
        </small>
      </footer>
    </div>
  );
}
