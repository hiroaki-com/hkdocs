import React, { JSX } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type { CalculatorId } from './_CalculatorNav';

const APP_ID = '6838596154';

// iPhone・iPad アプリ「ダーツ計算アプリ」の App Store への案内。ct は流入元のページを数える印。
export default function AppPromo({ page }: { page: 'top' | CalculatorId }): JSX.Element {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const badgeSrc = useBaseUrl('/img/yakubun-app-store-badge-ja.svg');
  const en = currentLocale === 'en';
  const ct = `hkdocs-darts-${page}${en ? '-en' : ''}`;
  const href = `https://apps.apple.com/${en ? '' : 'jp/'}app/apple-store/id${APP_ID}?pt=129688386&mt=8&ct=${ct}`;

  return (
    <aside
      aria-label={en ? 'iPhone and iPad app' : 'iPhone・iPad 用アプリのご案内'}
      style={{ margin: page === 'top' ? '0 auto 2rem' : '2.5rem auto 0', textAlign: 'center', fontSize: '0.9em' }}
    >
      <Head>
        <meta name="apple-itunes-app" content={`app-id=${APP_ID}`} />
      </Head>
      <p style={{ margin: '0 0 0.75rem', fontWeight: 'bold' }}>
        {en ? 'Available on iPhone and iPad' : 'iPhone・iPad アプリ 配信中'}
      </p>
      {/* 別タブで開き、途中のゲームを失わせない */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={en ? 'button button--primary' : undefined}
        style={{ display: 'inline-block' }}
      >
        {en ? 'Get it on the App Store' : (
          <img src={badgeSrc} alt="App Store からダウンロード" height={40} style={{ display: 'block' }} />
        )}
      </a>
      <p style={{ margin: '0.5rem 0 0' }}>
        <Link to="/darts/app/" target="_blank" rel="noopener noreferrer">
          {en ? 'How to use the app and FAQ' : 'アプリの使い方・よくある質問'}
        </Link>
      </p>
    </aside>
  );
}
