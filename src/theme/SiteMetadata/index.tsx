import React from 'react';
import type { JSX } from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useLocation } from '@docusaurus/router';
import SearchMetadata from '@theme/SearchMetadata';
import SiteMetadata from '@theme-original/SiteMetadata';
import { LANGS, type Lang } from '@site/src/pages/interlinear/_langs';

const ALL = Object.keys(LANGS) as Lang[];

// Docusaurus は、どのページにもサイトの言語（日本語・英語）の hreflang を付ける。
// Interlinear の紹介ページは 16 言語あるので、そこだけ、既定のタグの代わりに 16 言語分を出す
export default function SiteMetadataWrapper(): JSX.Element {
  const { url } = useDocusaurusContext().siteConfig;
  const { pathname } = useLocation();
  const lang = ALL.find((l) => LANGS[l].path === pathname);
  if (!lang) return <SiteMetadata />;
  return (
    <>
      <SearchMetadata locale={lang} tag="default" />
      <Head>
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="og:url" content={url + pathname} />
        <link rel="canonical" href={url + pathname} />
        {ALL.map((l) => <link key={l} rel="alternate" href={url + LANGS[l].path} hrefLang={l} />)}
        <link rel="alternate" href={url + LANGS.en.path} hrefLang="x-default" />
        <meta property="og:locale" content={LANGS[lang].og} />
        {ALL.filter((l) => l !== lang).map((l) => <meta key={l} property="og:locale:alternate" content={LANGS[l].og} />)}
      </Head>
    </>
  );
}
