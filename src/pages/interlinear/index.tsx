import React from 'react';
import type { JSX } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Landing from './_Landing';
import en from './_copy/en';
import ja from './_copy/ja';

// サイトの言語（日本語・英語）のページ。ほかの 14 言語のページは docusaurus.config.ts で足す
export default function Interlinear(): JSX.Element {
  const lang = useDocusaurusContext().i18n.currentLocale === 'en' ? 'en' : 'ja';
  return <Landing lang={lang} t={lang === 'en' ? en : ja} />;
}
