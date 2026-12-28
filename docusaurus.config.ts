import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type * as PluginContentBlog from '@docusaurus/plugin-content-blog';
import { EXTRA, LANGS } from './src/pages/interlinear/_langs';

// 数式表示のためのRemark/Rehypeプラグイン
const math = require('remark-math');
const katex = require('rehype-katex');

// Copyright 年数: 開始年〜現在年（ビルド時評価で自動更新）。同一年なら単年表示。
const startYear = 2025;
const currentYear = new Date().getFullYear();
const copyrightYears =
  currentYear > startYear ? `${startYear} - ${currentYear}` : `${startYear}`;

const config: Config = {
  title: 'HKDocs',
  tagline: 'My Knowledge Imprint',
  favicon: 'img/favicon.ico',

  future: {
    // v4: true は 3.10 で fasterByDefault も有効化し @docusaurus/faster(Rspack) を要求するため、
    // webpack を維持する目的で faster のみ無効化して展開（他フラグは v4 既定=true のまま）。
    // Rspack/SWC への切替は v4 GA 時にまとめて実施（YAGNI）。
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
      useCssCascadeLayers: true,
      siteStorageNamespacing: true,
      mdx1CompatDisabledByDefault: true,
      fasterByDefault: false,
    },
  },

  markdown: {
    mermaid: true,
    // v4 (mdx1CompatDisabledByDefault) に完全準拠。全 .md/.mdx の <!-- --> コメントは
    // {/* */} へ移行済み（truncate マーカー含む）。mdx1Compat の互換保持は不要。
    hooks: {
      // 3.9 で onBrokenMarkdownLinks（トップレベル）が非推奨→ここへ移設
      onBrokenMarkdownLinks: 'warn',
    },
  },

  trailingSlash: true,
  url: 'https://hkdocs.com/',
  baseUrl: '/',

  organizationName: 'hiroaki-com',
  projectName: 'hkdocs',

  onBrokenLinks: 'throw',

  // 国際化（i18n）設定
  i18n: {
    defaultLocale: 'ja',
    locales: ['ja', 'en'],
    localeConfigs: {
      ja: {
        label: '日本語',
        htmlLang: 'ja-JP',
      },
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
    },
  },

  themes: ['@docusaurus/theme-mermaid'],

  clientModules: ['./src/clientModules/appStoreClick.ts'],

  presets: [
    [
      'classic',
      {
        gtag: {
          trackingID: 'G-NKX9CMSK0S',
          anonymizeIP: true,
        },
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/hiroaki-com/hkdocs',
          remarkPlugins: [math],
          rehypePlugins: [katex],
          showLastUpdateTime: true,
        },
        blog: {
          blogSidebarTitle: 'All posts',
          blogSidebarCount: 'ALL',
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/hiroaki-com/hkdocs',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
          remarkPlugins: [math],
          rehypePlugins: [katex],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          // 更新日時シグナルを付与（changefreq/priority はGoogleがほぼ無視するため出力しない）
          lastmod: 'date',
          changefreq: null,
          priority: null,
          // 薄いページ（タグ/著者/ページネーション/検索）と検索対象外の日記を除外し、実質コンテンツへクロールを集中。
          // tags/page/authors は常に /blog|/docs 配下にネストするため /**/ で ja・en 両方に効くが、
          // ルート直下の /diary/・/search/ は /**/ が先頭でマッチしないため ja・en を明示的に列挙する。
          ignorePatterns: [
            '/**/tags/**',
            '/**/authors/**',
            '/**/page/**',
            '/search/**',
            '/en/search/**',
            '/diary/**',
            '/en/diary/**',
            // 英語のサポートへの転送だけのページ
            '/en/yakubun/',
          ],
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    // Interlinear の紹介ページだけの 14 言語。i18n の locales に足すと、サイトの全ページがその言語でも作られるため、日本語のビルドにページとして足す
    (context) => ({
      name: 'interlinear-landing',
      contentLoaded({ actions }) {
        if (context.i18n.currentLocale !== 'ja') return;
        for (const lang of EXTRA) {
          const t = `src/pages/interlinear/_copy/${lang}.ts`;
          actions.addRoute({
            path: LANGS[lang].path,
            exact: true,
            component: '@site/src/pages/interlinear/_Landing.tsx',
            modules: { t: `@site/${t}` },
            props: { lang },
            metadata: { sourceFilePath: t },
          });
        }
      },
    }),
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [{ from: '/ai-tools', to: '/links/' }],
      },
    ],
    [
      '@docusaurus/plugin-content-blog',
      {
        id: 'diary', // 2つ目のブログとして'diary'を定義
        routeBasePath: 'diary',
        path: './diary',
        blogTitle: 'Diary',
        blogDescription: '体調など雑多な日常の記録',
        showReadingTime: false,
        authorsMapPath: '../blog/authors.yml',
        blogSidebarTitle: 'All posts',
        blogSidebarCount: 'ALL',
      } satisfies PluginContentBlog.Options,
    ],
  ],

  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css',
      type: 'text/css',
      integrity:
        'sha384-nH0MfJ44wi1dd7w6jinlyBgljjS8EJAh2JBoRad8a3VDw2K69vfaaqm4WnR+gXtA',
      crossorigin: 'anonymous',
    },
    {
      href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap',
      rel: 'stylesheet',
    },
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    image: 'img/hkdocs-social-card.jpg',
    announcementBar: { // i18n化のため、日本語と英語を以下で定義。参照：https://docusaurus.io/blog/releases/2.4#translations
      id: 'site_release_20261106',
      content:
        process.env.DOCUSAURUS_CURRENT_LOCALE === 'en'
          ? '📱 Released <a href="https://hkdocs.com/en/blog/2026/11/06/release-yakubun/">Yakubun</a>, a Safari extension for iPhone that shows Japanese translations alongside English pages, entirely on-device. | 🚀 June 1, 2025 ~ 🚀 Our site source code is available on <a target="_blank" rel="noopener noreferrer" href="https://github.com/hiroaki-com/hkdocs/blob/develop/README.en.md#hkdocs">GitHub (OSS)</a>.'
          : '📱 英語の記事をiPhoneの中だけで対訳にするSafari機能拡張 <a href="https://hkdocs.com/yakubun/">訳文</a> をリリースしました。 ／ 🚀 当サイトのソースコードは全て <a target="_blank" rel="noopener noreferrer" href="https://github.com/hiroaki-com/hkdocs?tab=readme-ov-file#hkdocs">GitHubで公開(OSS)</a> しております。',
      backgroundColor: '#73a8e6',
      textColor: '#fcf3f0',
      isCloseable: true,
    },
    navbar: {
      title: 'HKDocs',
      logo: {
        alt: 'Hk Docs Logo',
        src: 'img/logo.svg',
      },
      hideOnScroll: true,
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Tech',
        },
        { to: '/blog', label: 'ブログ', position: 'left' },
        {
          type: 'dropdown',
          label: 'その他',
          position: 'left',
          items: [
            { to: '/diary', label: '日記' },
            { to: '/news', label: 'ニュース' },
            { to: '/links', label: '技術資料集' },
            { to: '/browser-memo', label: 'ブラウザメモ' },
            { to: '/darts', label: 'Darts' },
            { to: '/profile', label: 'プロフィール' },
          ],
        },
        {
          href: 'https://github.com/hiroaki-com/hkdocs',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
        {
          href: 'https://x.com/hkdocs',
          position: 'right',
          className: 'header-x-link',
          target: '_blank',
          rel: 'noopener noreferrer',
          'aria-label': 'Follow on 𝕏',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'コンテンツ',
          items: [
            { label: 'Tech', to: '/docs/intro' },
            { label: 'ブログ', to: '/blog' },
            { label: '日記', to: 'diary' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'ニュース', to: '/news' },
            { label: '技術資料集', to: '/links' },
            { label: 'ブラウザメモ', to: '/browser-memo' },
            { label: 'Darts', to: '/darts' },
            { label: 'プロフィール', to: '/profile' },
          ],
        },
        {
          title: 'SNS',
          items: [
            {
              label: '𝕏',
              href: 'https://x.com/hkdocs',
              props: { target: '_blank', rel: 'noopener noreferrer' },
            },
            { label: 'GitHub', href: 'https://github.com/hiroaki-com/hkdocs' },
          ],
        },
        {
          title: 'Legal',
          items: [
            { label: 'プライバシーポリシー', to: '/legal/privacy-policy' },
            { label: '特定商取引法に基づく表記', to: '/legal/tokusho' },
          ],
        },
      ],
      copyright: `Copyright © ${copyrightYears} hkdocs. All Rights Reserved.<br>The code is licensed under MIT, and the content is licensed under <a href="http://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 5,
    },
    algolia: {
      appId: 'S30V6IHD5V',
      apiKey: 'adbade7d0089113887a2a706a77f72f8',
      indexName: 'hkcom',
      placeholder: 'サイト内検索',
      contextualSearch: true,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
