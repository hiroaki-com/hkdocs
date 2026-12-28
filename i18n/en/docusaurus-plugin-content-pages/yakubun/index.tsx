import React from 'react';
import type { JSX } from 'react';
import Head from '@docusaurus/Head';
import { Redirect } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

// アプリは日本の App Store だけで配信しているので、英語の紹介ページは作らず、英語のサポートへ送る
export default function YakubunEn(): JSX.Element {
  const to = useBaseUrl('/yakubun/support/');
  return (
    <>
      <Head>
        <title>Yakubun Support</title>
        <link rel="canonical" href={`https://hkdocs.com${to}`} />
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
      </Head>
      <Redirect to={to} />
    </>
  );
}
