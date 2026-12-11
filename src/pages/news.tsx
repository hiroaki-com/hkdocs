import React, { JSX } from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import LinksCard from '@site/src/components/LinksCard';
import SectionHeading from '@site/src/components/SectionHeading';
import { escapeCsvField, downloadCsv } from '@site/src/lib/csv';
import styles from './news.module.css';
import Translate, { translate } from '@docusaurus/Translate';
import { Download } from 'lucide-react';
import ShareButtons from '@site/src/components/ShareButtons';
import GitHubStarLink from '@site/src/components/GitHubStarLink';

type NewsSiteData = {
  href: string;
  title: { id: string; message: string };
  description: { id: string; message: string };
};

type NewsCategoryData = {
  id: string;
  title: { id: string; message: string };
  sites: NewsSiteData[];
};

type MajorCategoryData = {
  id: string;
  title: { id: string; message: string };
  subCategories: NewsCategoryData[];
};

const newsData: MajorCategoryData[] = [
  {
    id: 'japan',
    title: { id: 'news.majorCategory.japan', message: '日本' },
    subCategories: [
      {
        id: 'japan-general-economy',
        title: { id: 'news.category.general-economy-jp', message: '総合・経済' },
        sites: [
          { href: 'https://news.yahoo.co.jp/', title: { id: 'news.site.jp.ge.yahoo.title', message: 'Yahoo! JAPANニュース' }, description: { id: 'news.site.jp.ge.yahoo.desc', message: '1996年サービス開始。LINEヤフー株式会社が運営。ジェリー・ヤンらが設立したYahoo! Inc.がルーツ。多数のコンテンツプロバイダーからのニュースを配信する、日本最大級のニュースアグリゲーター。' } },
          { href: 'https://www.nikkei.com/', title: { id: 'news.site.jp.ge.nikkei.title', message: '日本経済新聞' }, description: { id: 'news.site.jp.ge.nikkei.desc', message: '1876年、益田孝（三井物産創業者）により創刊。株式会社日本経済新聞社が運営。経済に特化した報道で知られ、日経平均株価の算出元でもある。2015年に英フィナンシャル・タイムズを買収。' } },
          { href: 'https://www.bloomberg.co.jp/', title: { id: 'news.site.jp.ge.bloomberg.title', message: 'Bloomberg Japan' }, description: { id: 'news.site.jp.ge.bloomberg.desc', message: '1981年にマイケル・ブルームバーグが米国で設立したBloomberg L.P.の日本語版。金融情報端末「ブルームバーグ・ターミナル」を中核事業とし、金融・経済へ大きな影響力を持つ。' } },
          { href: 'https://www.businessinsider.jp/', title: { id: 'news.site.jp.ge.bi.title', message: 'Business Insider Japan' }, description: { id: 'news.site.jp.ge.bi.desc', message: '2007年にヘンリー・ブロジェットが米国で設立した経済メディアの日本版で、株式会社メディアジーンが運営。ミレニアル世代を主なターゲットとし、ビジネス、金融、テクノロジーニュースを配信する。' } },
          { href: 'https://jp.reuters.com/', title: { id: 'news.site.jp.ge.reuters.title', message: 'ロイター' }, description: { id: 'news.site.jp.ge.reuters.desc', message: '1851年にポール・ジュリアス・ロイターが英国で設立した国際通信社の日本語版。トムソン・ロイターが運営。速報性の高いグローバルな取材網を持つ世界三大通信社の一つ。' } },
          { href: 'https://minkabu.jp/', title: { id: 'news.site.jp.ge.minkabu.title', message: 'みんかぶ' }, description: { id: 'news.site.jp.ge.minkabu.desc', message: '2006年に瓜生憲が設立。株式会社MINKABU THE INFONOIDが運営。AIとクラウドインプットを活用した株価予想など、個人投資家向けの金融情報に特化した独自コンテンツを提供。' } },
          { href: 'https://shikiho.toyokeizai.net/news?id=sokuho', title: { id: 'news.site.jp.ge.shikiho.title', message: '四季報オンライン' }, description: { id: 'news.site.jp.ge.shikiho.desc', message: '1895年創業の東洋経済新報社が運営。1936年創刊の投資家のバイブル『会社四季報』のWeb版。独自の取材網による企業分析や速報ニュース、詳細な財務データなどを提供する。' } },
          { href: 'https://sekai-kabuka.com/pc-index.html', title: { id: 'news.site.jp.ge.sekaikabuka.title', message: '世界の株価' }, description: { id: 'news.site.jp.ge.sekaikabuka.desc', message: '世界の主要な株価指数、為替、商品先物、仮想通貨などのマーケットデータを一覧表示することに特化したサイト。' } },
          { href: 'https://finviz.com/futures.ashx', title: { id: 'news.site.jp.ge.finviz.title', message: 'finviz' }, description: { id: 'news.site.jp.ge.finviz.desc', message: '2007年にJuraj Durisが設立。Financial Visualizationsの略。株式や先物などの市場データを、ヒートマップ（ツリーマップ）やスクリーナーを用いて視覚的・直感的に提供する。' } },
        ],
      },
      {
        id: 'japan-general-politics',
        title: { id: 'news.category.general-politics-jp', message: '総合・政治' },
        sites: [
          { href: 'https://mainichi.jp/', title: { id: 'news.site.jp.gp.mainichi.title', message: '毎日新聞' }, description: { id: 'news.site.jp.gp.mainichi.desc', message: '1872年、『東京日日新聞』として創刊。株式会社毎日新聞社が運営。日本の主要な全国紙の一つ。一面にコラム『余録』を掲載しているほか、選抜高等学校野球大会や毎日映画コンクールなどを主催している。' } },
          { href: 'https://www.yomiuri.co.jp/', title: { id: 'news.site.jp.gp.yomiuri.title', message: '読売新聞' }, description: { id: 'news.site.jp.gp.yomiuri.desc', message: '1874年、子安峻らにより日就社から創刊。読売新聞グループ本社が運営。日本の主要な全国紙の一つ。一面にコラム『編集手帳』を掲載しているほか、プロ野球球団の読売巨人軍を保有している。' } },
          { href: 'https://www.asahi.com/', title: { id: 'news.site.jp.gp.asahi.title', message: '朝日新聞' }, description: { id: 'news.site.jp.gp.asahi.desc', message: '1879年、村山龍平、上野理一らにより大阪で創刊。株式会社朝日新聞社が運営。日本の主要な全国紙の一つ。一面に1904年から続くコラム『天声人語』を掲載しているほか、全国高等学校野球選手権大会などを主催している。' } },
          { href: 'https://www.sankei.com/', title: { id: 'news.site.jp.gp.sankei.title', message: '産経新聞' }, description: { id: 'news.site.jp.gp.sankei.desc', message: '1933年、前田久吉が大阪で『日本工業新聞』を創刊したのが前身。株式会社産業経済新聞社が運営。正式名称は『産業経済新聞』。全国紙の一つで、一面にコラム『産経抄』を掲載している。' } },
          { href: 'https://www.jiji.com/', title: { id: 'news.site.jp.gp.jiji.title', message: '時事通信' }, description: { id: 'news.site.jp.gp.jiji.desc', message: '1945年設立。株式会社時事通信社が運営。国内外のニュースを新聞社や放送局などの報道機関へ配信する通信社。 ウェブサイト「時事ドットコムニュース」を通じて、一般読者にもニュースを提供している。' } },
          { href: 'https://www.47news.jp/', title: { id: 'news.site.jp.gp.47news.title', message: '47NEWS' }, description: { id: 'news.site.jp.gp.47news.desc', message: '2006年設立。株式会社全国新聞ネットが運営。共同通信と全国の地方新聞52社が参加し、中央と地方双方の視点からニュースを提供する。' } },
          { href: 'https://www.seikyoonline.com/', title: { id: 'news.site.jp.gp.seikyo.title', message: '聖教新聞' }, description: { id: 'news.site.jp.gp.seikyo.desc', message: '1951年創刊。聖教新聞社が運営する宗教法人・創価学会の機関紙。同会の活動や理念、会員の体験談、仏法に関する解説などを掲載している。' } },
          { href: 'https://www.jcp.or.jp/akahata/', title: { id: 'news.site.jp.gp.akahata.title', message: 'しんぶん赤旗' }, description: { id: 'news.site.jp.gp.akahata.desc', message: '1928年創刊。日本共産党中央委員会が運営する機関紙。党の政策や見解のほか、独自の調査に基づく告発記事などを掲載。日刊紙と週１回発行の「日曜版」がある。' } },
        ],
      },
      {
        id: 'japan-press-release',
        title: { id: 'news.category.press-release-jp', message: 'プレスリリース' },
        sites: [
          { href: 'https://prtimes.jp/', title: { id: 'news.site.jp.pr.prtimes.title', message: 'PR TIMES' }, description: { id: 'news.site.jp.pr.prtimes.desc', message: '国内最大級のプレスリリース配信サービス。企業の最新情報をいち早く入手可能。' } },
          { href: 'https://kyodonewsprwire.jp/', title: { id: 'news.site.jp.pr.kyodo.title', message: '共同通信PRワイヤー' }, description: { id: 'news.site.jp.pr.kyodo.desc', message: '共同通信社が運営するプレスリリース配信サービス。信頼性の高い企業情報を提供。' } },
        ],
      },
      {
        id: 'japan-life-weather',
        title: { id: 'news.category.life-weather-jp', message: '生活・天気' },
        sites: [
          { href: 'https://tenki.jp/', title: { id: 'news.site.jp.lw.tenki.title', message: 'tenki.jp' }, description: { id: 'news.site.jp.lw.tenki.desc', message: '日本気象協会公式の天気予報専門メディア。防災情報も充実。' } },
          { href: 'https://weather.yahoo.co.jp/weather/jp/1b/1400.html', title: { id: 'news.site.jp.lw.yahoo.title', message: 'Yahoo! 天気・災害' }, description: { id: 'news.site.jp.lw.yahoo.desc', message: 'Yahoo! Japanによる天気予報と災害情報。' } },
        ],
      },
      {
        id: 'japan-summary-sites',
        title: { id: 'news.category.summary-sites-jp', message: 'まとめ' },
        sites: [
          { href: 'https://news.ceek.jp/', title: { id: 'news.site.jp.ss.ceek.title', message: 'CEEK.JP News' }, description: { id: 'news.site.jp.ss.ceek.desc', message: '国内の主要ニュースを横断検索できるニュース検索エンジン。' } },
          { href: 'https://news.google.com/home?hl=ja&gl=JP&ceid=JP:ja', title: { id: 'news.site.jp.ss.googlenews.title', message: 'Googleニュース' }, description: { id: 'news.site.jp.ss.googlenews.desc', message: 'AIを活用して世界中のニュースソースから情報を集約し、ユーザーの興味関心に合わせたニュースフィードを提供。' } },
        ],
      },
    ],
  },
  {
    id: 'international',
    title: { id: 'news.majorCategory.international', message: '海外' },
    subCategories: [
      {
        id: 'int-general-economy',
        title: { id: 'news.category.general-economy-int', message: '総合・経済' },
        sites: [
          { href: 'https://apnews.com/', title: { id: 'news.site.int.ge.ap.title', message: 'Associated Press (AP)' }, description: { id: 'news.site.int.ge.ap.desc', message: '1846年にニューヨーク市の新聞社5社によって設立された非営利の協同組合通信社。速報性と客観性で知られ、世界中のメディアに記事を配信する。' } },
          { href: 'https://www.bloomberg.com/uk', title: { id: 'news.site.int.ge.bloomberg.title', message: 'Bloomberg' }, description: { id: 'news.site.int.ge.bloomberg.desc', message: '1981年にマイケル・ブルームバーグが米国で設立。金融データ・分析ツール「ブルームバーグ・ターミナル」を事業の核とする、世界有数の経済・金融メディア。' } },
          { href: 'https://www.cnbc.com/', title: { id: 'news.site.int.ge.cnbc.title', message: 'CNBC' }, description: { id: 'news.site.int.ge.cnbc.desc', message: '1989年にNBCとケーブルビジョンの合弁により米国で開局したビジネスニュース専門チャンネル。NBCユニバーサル傘下を経て、2026年1月よりコムキャストからスピンオフしたVersantが運営。株式市場のリアルタイム報道と経営者インタビューに強みを持つ。' } },
          { href: 'https://www.marketwatch.com/', title: { id: 'news.site.int.ge.marketwatch.title', message: 'MarketWatch' }, description: { id: 'news.site.int.ge.marketwatch.desc', message: '1997年にラリー・クレイマーが米国で設立。2005年にダウ・ジョーンズが買収し、現在はニューズ・コープ傘下。株価・指数・為替などのマーケットデータと、個人投資家向けの市場ニュースを速報する。' } },
          { href: 'https://www.barrons.com/', title: { id: 'news.site.int.ge.barrons.title', message: 'Barron\'s' }, description: { id: 'news.site.int.ge.barrons.desc', message: '1921年にクラレンス・バロンが米国で創刊した週刊の投資専門誌。WSJと同じくダウ・ジョーンズが発行。個別銘柄の分析や相場見通しなど、投資家向けの深掘り記事に定評がある。' } },
          { href: 'https://www.wsj.com/', title: { id: 'news.site.int.ge.wsj.title', message: 'The Wall Street Journal' }, description: { id: 'news.site.int.ge.wsj.desc', message: '1889年にチャールズ・ダウらが米国で創刊。ニューズ・コープ傘下のダウ・ジョーンズ社が運営。ビジネス・金融分野の質の高い調査報道が特徴。' } },
          { href: 'https://www.ft.com/', title: { id: 'news.site.int.ge.ft.title', message: 'Financial Times' }, description: { id: 'news.site.int.ge.ft.desc', message: '1888年に英国でジェームズ・シェリダンらにより創刊。2015年より日本経済新聞社の傘下にある経済紙。サーモンピンク色の用紙で知られ、グローバルな金融・経済報道で知られる。' } },
          { href: 'https://www.economist.com/', title: { id: 'news.site.int.ge.economist.title', message: 'The Economist' }, description: { id: 'news.site.int.ge.economist.desc', message: '1843年にジェームズ・ウィルソンが英国で創刊した週刊誌。エコノミスト・グループが発行し、アニェッリ家の投資会社エクソールが筆頭株主。記事を無署名とし、自由主義の立場から国際政治・経済を論じる。' } },
          { href: 'https://www.nytimes.com/', title: { id: 'news.site.int.ge.nyt.title', message: 'The New York Times' }, description: { id: 'news.site.int.ge.nyt.desc', message: '1851年にヘンリー・ジャービス・レイモンドとジョージ・ジョーンズが米国で創刊。ニューヨーク・タイムズ・カンパニーが運営。国内外の調査報道に定評がある米国の代表的な日刊紙。' } },
          { href: 'https://www.washingtonpost.com/', title: { id: 'news.site.int.ge.wapo.title', message: 'The Washington Post' }, description: { id: 'news.site.int.ge.wapo.desc', message: '1877年に米国ワシントンD.C.で創刊。グラハム家の所有を経て、2013年よりアマゾン創業者ジェフ・ベゾスが個人所有。政治・政策報道と調査報道を主軸とする全国紙。' } },
          { href: 'https://edition.cnn.com/', title: { id: 'news.site.int.ge.cnn.title', message: 'CNN' }, description: { id: 'news.site.int.ge.cnn.desc', message: '1980年にテッド・ターナーが米国で設立した世界初の24時間ニュース専門チャンネル。湾岸戦争の現地生中継で国際的な地位を確立し、速報と国際ニュースに強い。' } },
          { href: 'https://www.theguardian.com/us', title: { id: 'news.site.int.ge.guardian.title', message: 'The Guardian US' }, description: { id: 'news.site.int.ge.guardian.desc', message: '1821年に英国マンチェスターでジョン・エドワード・テイラーが『マンチェスター・ガーディアン』として創刊。非営利のスコット・トラストが所有するガーディアン・メディア・グループが運営。NSAの監視プログラム「PRISM」やパナマ文書の報道で知られるリベラル系大手紙の米国向け版。' } },
          { href: 'https://www.bbc.com/news', title: { id: 'news.site.int.ge.bbc.title', message: 'BBC News' }, description: { id: 'news.site.int.ge.bbc.desc', message: '1922年に設立された英国の公共放送BBCのニュース部門。受信料を主な財源とし、王立憲章で編集の独立性が定められている。世界各地の取材網による国際報道で知られる。' } },
          { href: 'https://www.foxnews.com/', title: { id: 'news.site.int.ge.fox.title', message: 'Fox News' }, description: { id: 'news.site.int.ge.fox.desc', message: '1996年にルパート・マードックが米国で設立。Fox News Mediaが運営。保守的な視点からの報道で知られ、米国内で高い視聴率を記録するケーブルニュースネットワーク。' } },
          { href: 'https://www.businessinsider.com/', title: { id: 'news.site.int.ge.bi.title', message: 'Business Insider' }, description: { id: 'news.site.int.ge.bi.desc', message: '2007年にヘンリー・ブロジェットらが米国で設立。Axel Springer SEが運営。ビジネスとテクノロジーのニュースを速報性高く配信し、世界中に複数の国際版を展開。' } },
          { href: 'https://www.axios.com/', title: { id: 'news.site.int.ge.axios.title', message: 'Axios' }, description: { id: 'news.site.int.ge.axios.desc', message: '2017年にPoliticoの元幹部らが米国で設立したデジタルメディア。政治・ビジネス・テクノロジー分野を中心に、箇条書きを多用した簡潔な形式で記事を配信する。' } },
          { href: 'https://www.politico.com/', title: { id: 'news.site.int.ge.politico.title', message: 'Politico' }, description: { id: 'news.site.int.ge.politico.desc', message: '2007年にジョン・F・ハリスとジム・ヴァンデハイらが米国で設立。2021年よりAxel Springer SEが所有。米連邦議会やホワイトハウスなど、ワシントンの政治・政策報道に特化する。' } },
          { href: 'https://www.reuters.com/', title: { id: 'news.site.int.ge.reuters.title', message: 'Reuters' }, description: { id: 'news.site.int.ge.reuters.desc', message: '1851年にポール・ジュリアス・ロイターが英国で設立。トムソン・ロイターが運営。事実に基づいた公平・迅速な報道で知られ、190以上の国で取材活動を行う世界的な通信社。' } },
          { href: 'https://www.afp.com/en', title: { id: 'news.site.int.ge.afp.title', message: 'Agence France-Presse (AFP)' }, description: { id: 'news.site.int.ge.afp.desc', message: '1835年にシャルル＝ルイ・アヴァスが設立した組織を前身とするフランスの通信社。世界で最も歴史があり、写真や映像などのビジュアル報道に強みを持つ。' } },
          { href: 'https://www.lemonde.fr/en/', title: { id: 'news.site.int.ge.lemonde.title', message: 'Le Monde (English)' }, description: { id: 'news.site.int.ge.lemonde.desc', message: '1944年にユベール・ブーヴ＝メリーがフランスで創刊。国際情勢の詳細な分析と質の高い調査報道で評価されるフランスを代表する新聞の英語版。' } },
          { href: 'https://www.dw.com/en/', title: { id: 'news.site.int.ge.dw.title', message: 'Deutsche Welle' }, description: { id: 'news.site.int.ge.dw.desc', message: '1953年に設立されたドイツの国際公共放送局。ドイツ連邦政府の資金で運営されるが、編集の独立性は法律で保障されている。30以上の言語で、ドイツと欧州の視点からニュースを発信。' } },
          { href: 'https://asia.nikkei.com/', title: { id: 'news.site.int.ge.nikkei.title', message: 'Nikkei Asia' }, description: { id: 'news.site.int.ge.nikkei.desc', message: '2013年に日本経済新聞社が創刊。アジアのビジネス、経済、政治を日本メディアの視点から英語で報じる。アジアに特化した報道が特徴。' } },
          { href: 'https://www.scmp.com/', title: { id: 'news.site.int.ge.scmp.title', message: 'South China Morning Post' }, description: { id: 'news.site.int.ge.scmp.desc', message: '1903年に香港で創刊された英字日刊紙。2016年よりアリババ・グループが所有。香港を拠点に、中国本土とアジアの政治・経済を英語で報じる。' } },
          { href: 'https://www.aljazeera.com/', title: { id: 'news.site.int.ge.aljazeera.title', message: 'Al Jazeera' }, description: { id: 'news.site.int.ge.aljazeera.desc', message: '1996年、カタール政府の出資により設立。Al Jazeera Media Networkが運営。欧米メディアとは異なる中東・アラブ世界の視点からグローバルなニュースを発信する国際報道機関。' } },
          { href: 'https://www.arabnews.com/', title: { id: 'news.site.int.ge.arabnews.title', message: 'Arab News' }, description: { id: 'news.site.int.ge.arabnews.desc', message: '1975年にサウジアラビアで創刊された英字日刊紙。サウジアラビアおよび中東の視点から、ビジネス、政治、文化に関するニュースを国際的に発信する。' } },
          { href: 'https://www.khaleejtimes.com/', title: { id: 'news.site.int.ge.khaleejtimes.title', message: 'Khaleej Times' }, description: { id: 'news.site.int.ge.khaleejtimes.desc', message: '1978年に創刊された、アラブ首長国連邦（UAE）で最も歴史のある英字日刊紙。ドバイを拠点とし、湾岸地域および国際ニュースを幅広く報道する。' } },
          { href: 'http://www.xinhuanet.com/english/', title: { id: 'news.site.int.ge.xinhua.title', message: 'Xinhua (新華社)' }, description: { id: 'news.site.int.ge.xinhua.desc', message: '1931年に設立された中国の国営通信社。中国共産党の公式な見解やニュースを国内外に多言語で配信する、中国最大かつ公式の報道機関。' } },
          { href: 'https://www.chinadaily.com.cn/', title: { id: 'news.site.int.ge.chinadaily.title', message: 'China Daily' }, description: { id: 'news.site.int.ge.chinadaily.desc', message: '中国共産党が発行する唯一の英字日刊紙。中国の公式見解や動向を伝える。' } },
          { href: 'https://www.rt.com/', title: { id: 'news.site.int.ge.rt.title', message: 'RT (Russia Today)' }, description: { id: 'news.site.int.ge.rt.desc', message: '2005年にロシア政府の資金提供により設立された国際ニュースチャンネル。ANO TV-Novostiが運営。ロシアの視点から国際ニュースを多言語で報道。' } },
          { href: 'https://sputniknews.com/', title: { id: 'news.site.int.ge.sputnik.title', message: 'Sputnik' }, description: { id: 'news.site.int.ge.sputnik.desc', message: '2014年にロシア政府が国営通信社再編の一環として設立。国営メディアグループ「ロシア・セゴドニャ」が運営。30以上の言語でニュースやラジオを配信し、ロシアの公式見解を伝達。' } },
          { href: 'https://kyivindependent.com/', title: { id: 'news.site.int.ge.kyivindependent.title', message: 'Kyiv Independent' }, description: { id: 'news.site.int.ge.kyivindependent.desc', message: '2021年にKyiv Postの元ジャーナリストらによって設立されたウクライナの独立系英字ニュースメディア。ロシアのウクライナ侵攻に関する報道で国際的に知られ、調査報道に重点。' } },
          { href: 'https://polymarket.com/', title: { id: 'news.site.int.ge.polymarket.title', message: 'Polymarket' }, description: { id: 'news.site.int.ge.polymarket.desc', message: '2020年にShayne Coplanが設立。ブロックチェーン技術を活用した予測市場プラットフォーム。ユーザーは政治、経済、時事問題など様々なイベントの結果に賭けることで、集合知による未来予測を形成する。' } },
          { href: 'https://finance.yahoo.com/', title: { id: 'news.site.int.ge.yahoofinance.title', message: 'Yahoo Finance' }, description: { id: 'news.site.int.ge.yahoofinance.desc', message: '1997年に米Yahooが開設した金融情報サイト。株価、チャート、決算情報などのマーケットデータと、金融・経済ニュースを無料で提供する。' } },
          { href: 'https://finviz.com/news', title: { id: 'news.site.int.ge.finviznews.title', message: 'Finviz News' }, description: { id: 'news.site.int.ge.finviznews.desc', message: '2007年にJuraj Durisが設立した金融情報サイトFinvizのニュースセクション。Bloomberg、Reuters、CNBCなど複数の媒体から、市場・株式・ETF・仮想通貨に関するニュースの見出しを時系列で集約して提供する。' } },
        ],
      },
      {
        id: 'int-technology',
        title: { id: 'news.category.technology-int', message: 'テクノロジー' },
        sites: [
          { href: 'https://techcrunch.com/', title: { id: 'news.site.int.ts.techcrunch.title', message: 'TechCrunch' }, description: { id: 'news.site.int.ts.techcrunch.desc', message: '2005年にマイケル・アーリントンが米国で設立。2025年より投資会社Regentが運営。スタートアップとテクノロジー業界の動向を報じる代表的メディアで、大規模カンファレンス「Disrupt」を主催。' } },
          { href: 'https://www.wired.com/', title: { id: 'news.site.int.ts.wired.title', message: 'WIRED' }, description: { id: 'news.site.int.ts.wired.desc', message: '1993年にルイス・ロゼットらが米国で創刊。コンデナスト社が運営。テクノロジーが文化、経済、政治に与える影響を深く探求し、未来を考察するスタイルで世界に影響を与えてきたメディア。' } },
          { href: 'https://arstechnica.com/', title: { id: 'news.site.int.ts.arstechnica.title', message: 'Ars Technica' }, description: { id: 'news.site.int.ts.arstechnica.desc', message: '1998年にケン・フィッシャーとジョン・ストークスが米国で設立。2008年よりコンデナスト社が運営。テクノロジー、科学、政策分野の深掘りした技術解説記事やレビューで知られる。' } },
          { href: 'https://www.technologyreview.com/', title: { id: 'news.site.int.ts.mit.title', message: 'MIT Technology Review' }, description: { id: 'news.site.int.ts.mit.desc', message: '1899年にマサチューセッツ工科大学(MIT)が創刊・運営。新興技術の商業的、政治的、社会的影響を分析する、世界で最も権威ある技術誌の一つ。' } },
          { href: 'https://spectrum.ieee.org/', title: { id: 'news.site.int.ts.ieeespectrum.title', message: 'IEEE Spectrum' }, description: { id: 'news.site.int.ts.ieeespectrum.desc', message: '1964年にIEEE（電気電子学会）が創刊した旗艦誌。世界最大の技術専門家組織であるIEEEの50万人超の会員に向け、工学・技術・科学分野の主要な動向を伝える。米国雑誌賞を複数回受賞している。' } },
          { href: 'https://www.infoq.com/', title: { id: 'news.site.int.ts.infoq.title', message: 'InfoQ' }, description: { id: 'news.site.int.ts.infoq.desc', message: '2006年にフロイド・マリネスクらが設立。C4Media Inc.が運営。シニア開発者、アーキテクト、技術リーダー向けに、ソフトウェア開発のトレンドやベストプラクティスを実践者視点で配信。英・中・日など多言語版を展開し、技術カンファレンス「QCon」を主催する。' } },
          { href: 'https://www.techmeme.com/', title: { id: 'news.site.int.ts.techmeme.title', message: 'Techmeme' }, description: { id: 'news.site.int.ts.techmeme.desc', message: '2005年にGabe Riveraが設立。テクノロジー業界のニュースを人間とアルゴリズムを組み合わせて集約するアグリゲーター。' } },
          { href: 'https://news.ycombinator.com/', title: { id: 'news.site.int.ts.hackernews.title', message: 'Hacker News' }, description: { id: 'news.site.int.ts.hackernews.desc', message: '2007年にY Combinatorが開始した、技術・スタートアップ系のソーシャルニュースサイト。利用者の投稿と投票で掲載記事が決まり、コメント欄での議論も活発。' } },
        ],
      },
      {
        id: 'int-audio-podcast',
        title: { id: 'news.category.audio-podcast-int', message: '音声・ポッドキャスト' },
        sites: [
          { href: 'https://edition.cnn.com/audio', title: { id: 'news.site.int.ap.cnn.title', message: 'CNN Audio' }, description: { id: 'news.site.int.ap.cnn.desc', message: 'CNNが提供するニュース、ドキュメンタリー等の音声コンテンツ。' } },
          { href: 'https://www.npr.org/programs/weekend-edition-saturday/', title: { id: 'news.site.int.ap.npr.title', message: 'NPR Weekend Edition' }, description: { id: 'news.site.int.ap.npr.desc', message: '米国公共ラジオNPRの週末ニュース・情報番組。' } },
          { href: 'https://www.bbc.co.uk/worldservice', title: { id: 'news.site.int.ap.bbc.title', message: 'BBC World Service' }, description: { id: 'news.site.int.ap.bbc.desc', message: '1932年に英国放送協会(BBC)が設立した国際放送部門。ニュースやドキュメンタリーを40以上の言語でラジオ、オンライン、ポッドキャストを通じて世界に配信する。' } },
          { href: 'https://www.economist.com/podcasts', title: { id: 'news.site.int.ap.economist.title', message: 'The Economist Podcasts' }, description: { id: 'news.site.int.ap.economist.desc', message: 'エコノミスト誌が配信する政治・経済の深掘り分析ポッドキャスト。' } },
          { href: 'https://softwareengineeringdaily.com/', title: { id: 'news.site.int.ap.sed.title', message: 'Software Engineering Daily' }, description: { id: 'news.site.int.ap.sed.desc', message: 'ソフトウェアエンジニアリングに関する日々のニュース、インタビュー、ディスカッションを提供するポッドキャストとブログ。' } },
        ],
      },
      {
        id: 'int-summary-sites',
        title: { id: 'news.category.summary-sites-int', message: 'まとめ・ジャーナリズム' },
        sites: [
          { href: 'https://ground.news/', title: { id: 'news.site.int.ss.ground.title', message: 'Ground News' }, description: { id: 'news.site.int.ss.ground.desc', message: '2017年にハーリーン・カウルら元NASAのエンジニアらによってカナダで設立。一つのニュースに対する各メディアの政治的偏向（左派・中道・右派）を可視化し、多角的な情報比較を可能にするプラットフォーム。' } },
          { href: 'https://alltop.com/', title: { id: 'news.site.int.ss.alltop.title', message: 'AllTop' }, description: { id: 'news.site.int.ss.alltop.desc', message: '様々なトピックのトップニュースやブログ投稿を集約するニュースアグリゲーター。' } },
          { href: 'https://www.newsnow.com/us/', title: { id: 'news.site.int.ss.newsnow.title', message: 'NewsNow' }, description: { id: 'news.site.int.ss.newsnow.desc', message: '世界中のニュースソースから最新のヘッドラインをリアルタイムで集約するニュースアグリゲーター。' } },
          { href: 'https://news.google.com/home?hl=en-US&gl=US&ceid=US:en', title: { id: 'news.site.int.ss.googlenews.title', message: 'Google News (US)' }, description: { id: 'news.site.int.ss.googlenews.desc', message: 'AIを活用して世界中のニュースソースから情報を集約し、ユーザーに合わせた情報を提供。' } },          
          { href: 'https://www.foreignaffairs.com/', title: { id: 'news.site.int.ss.foreignaffairs.title', message: 'Foreign Affairs' }, description: { id: 'news.site.int.ss.foreignaffairs.desc', message: '1922年創刊。米国のシンクタンク「外交問題評議会(CFR)」が発行する国際関係・外交政策の専門誌。政治家や研究者による論文を掲載。米国国際政治の指標とされる。' } },
          { href: 'https://www.quantamagazine.org/', title: { id: 'news.site.int.ss.quanta.title', message: 'Quanta Magazine' }, description: { id: 'news.site.int.ss.quanta.desc', message: '2012年にシモンズ財団が米国で創刊した、編集の独立性を掲げる非営利のオンライン科学誌。数学、理論物理学、計算機科学、生命科学の基礎研究を深く掘り下げ、無料で公開する。' } },
          { href: 'https://aeon.co/', title: { id: 'news.site.int.ss.aeon.title', message: 'Aeon' }, description: { id: 'news.site.int.ss.aeon.desc', message: '2012年にポール・ヘインズとブリジッド・ヘインズが英国ロンドンで創刊。豪州の非営利団体Aeon Media Groupが運営するデジタルマガジン。哲学、科学、心理学、社会、文化を扱う長文エッセイと動画を無料で公開する。' } },
          { href: 'https://youranon.news/', title: { id: 'news.site.int.ss.yan.title', message: 'YourAnonNews' }, description: { id: 'news.site.int.ss.yan.desc', message: '国際的ハッカー集団「Anonymous」に関連する主要な情報発信拠点。活動家によるニュース、リーク情報、および主流メディアが扱わないトピックを集約して発信。' } },
          { href: 'https://www.icij.org/', title: { id: 'news.site.int.ss.icij.title', message: 'ICIJ' }, description: { id: 'news.site.int.ss.icij.desc', message: '1997年にチャールズ・ルイスが米国で設立した非営利の調査報道組織。「パナマ文書」「パンドラ文書」などで知られ、国境を越えた協業で不正を追及。' } },
          { href: 'https://www.bellingcat.com/', title: { id: 'news.site.int.ss.bellingcat.title', message: 'Bellingcat' }, description: { id: 'news.site.int.ss.bellingcat.desc', message: '2014年にエリオット・ヒギンズが設立した独立調査報道グループ。公開情報（OSINT）を駆使して紛争や犯罪を調査・分析する手法で知られる。オランダに非営利財団として登記。' } },
          { href: 'https://www.propublica.org', title: { id: 'news.site.int.ss.propublica.title', message: 'ProPublica' }, description: { id: 'news.site.int.ss.propublica.desc', message: '2007年にポール・スタイガーらが米国で設立。権力の乱用や裏切りを暴くことを使命とする非営利の調査報道機関で、サンドラー財団の資金提供を受けている。ピューリッツァー賞を多数受賞。' } },
          { href: 'https://www.themarshallproject.org', title: { id: 'news.site.int.ss.marshall.title', message: 'The Marshall Project' }, description: { id: 'news.site.int.ss.marshall.desc', message: '2014年にニール・バースキーが米国で設立。米国の刑事司法制度に特化した非営利の報道機関で、制度の不平等さに対する国民の意識向上を目指す。' } },
          { href: 'https://theintercept.com', title: { id: 'news.site.int.ss.intercept.title', message: 'The Intercept' }, description: { id: 'news.site.int.ss.intercept.desc', message: '2014年にグレン・グリーンウォルドらが設立。First Look Mediaが運営。エドワード・スノーデン文書の報道を機に、国家監視、戦争、人権問題などについて対立を恐れないジャーナリズムを掲げる。' } },
          { href: 'https://www.occrp.org', title: { id: 'news.site.int.ss.occrp.title', message: 'OCCRP' }, description: { id: 'news.site.int.ss.occrp.desc', message: '2006年にドリュー・サリバンとポール・ラドゥが設立。組織犯罪と汚職に特化した調査報道ジャーナリストの国際的な非営利ネットワーク。世界中のメディアと協力して国境を越えた不正を追及。' } },
          { href: 'https://twittrend.us/', title: { id: 'news.site.int.ss.twittrend.title', message: 'Twittrend (US)' }, description: { id: 'news.site.int.ss.twittrend.desc', message: 'CEEG Inc.が運営。X（旧Twitter）のトレンドを地域別・時間帯別に一覧表示するサービス。米国の主要都市や各国について、リアルタイムおよび過去のトレンドを確認できる。日本語版・韓国語版も提供する。' } },
        ],
      },
      {
        id: 'int-academic-research',
        title: { id: 'news.category.academic-research-int', message: '論文' },
        sites: [
          { href: 'https://arxiv.org/', title: { id: 'news.site.int.ar.arxiv.title', message: 'arXiv' }, description: { id: 'news.site.int.ar.arxiv.desc', message: '物理学、数学、CS等の査読前論文を無料公開するオープンアクセスの先駆的プラットフォーム。' } },
          { href: 'https://huggingface.co/papers/', title: { id: 'news.site.int.ar.hfpapers.title', message: 'Hugging Face Papers' }, description: { id: 'news.site.int.ar.hfpapers.desc', message: 'AI・機械学習分野の注目論文を日々キュレーション。コミュニティの投票や議論、関連モデル・データセットへのリンクも提供。' } },
          { href: 'https://paperswithcode.co/', title: { id: 'news.site.int.ar.paperswithcode.title', message: 'Papers with Code' }, description: { id: 'news.site.int.ar.paperswithcode.desc', message: '2025年にMetaが終了した同名サイトの復活版。2026年にHugging Faceのニールス・ロッゲが公開し、同社が開発を続ける。AI分野の注目論文を、実装コード、データセット、性能ランキングとあわせて探せる。' } },
          { href: 'https://ieeexplore.ieee.org/', title: { id: 'news.site.int.ar.ieee.title', message: 'IEEE Xplore' }, description: { id: 'news.site.int.ar.ieee.desc', message: 'IEEE発行の電気工学・CS分野の学術雑誌、論文、技術標準を提供するデジタルライブラリ。' } },
          { href: 'https://dl.acm.org/', title: { id: 'news.site.int.ar.acm.title', message: 'ACM Digital Library' }, description: { id: 'news.site.int.ar.acm.desc', message: 'コンピューティング分野最大の学術団体ACMが発行する全論文誌や国際会議録を網羅。' } },
          { href: 'https://scholar.google.com/', title: { id: 'news.site.int.ar.scholar.title', message: 'Google Scholar' }, description: { id: 'news.site.int.ar.scholar.desc', message: 'あらゆる学術分野の論文や書籍を横断検索でき、被引用数も追跡可能な検索エンジン。' } },
          { href: 'https://www.semanticscholar.org/', title: { id: 'news.site.int.ar.semanticscholar.title', message: 'Semantic Scholar' }, description: { id: 'news.site.int.ar.semanticscholar.desc', message: 'AIを活用し、論文要旨の自動生成や影響の大きい引用の可視化で文献調査を支援。' } },
          { href: 'https://scispace.com/', title: { id: 'news.site.int.ar.scispace.title', message: 'Scispace' }, description: { id: 'news.site.int.ar.scispace.desc', message: 'AIを活用して研究論文の検索、理解、執筆を支援するプラットフォーム。文献レビューの効率化に貢献。' } },
          { href: 'https://dblp.org/', title: { id: 'news.site.int.ar.dblp.title', message: 'DBLP' }, description: { id: 'news.site.int.ar.dblp.desc', message: 'CS分野に特化し、研究者の論文リストや共著者ネットワークを正確に追跡できる書誌情報DB。' } },
          { href: 'http://citeseerx.ist.psu.edu/', title: { id: 'news.site.int.ar.citeseerx.title', message: 'CiteSeerX' }, description: { id: 'news.site.int.ar.citeseerx.desc', message: 'コンピュータ・情報科学分野の論文を対象に、引用情報を自動で抽出・リンクする検索エンジン。' } },
          { href: 'https://www.nature.com/', title: { id: 'news.site.int.ar.nature.title', message: 'Nature' }, description: { id: 'news.site.int.ar.nature.desc', message: '1869年に天文学者ノーマン・ロッキャーを初代編集長として英国で創刊された週刊の総合科学誌。シュプリンガー・ネイチャーが発行。査読付き論文に加え、科学ニュースや解説も掲載する。' } },
          { href: 'https://www.mdpi.com/', title: { id: 'news.site.int.ar.mdpi.title', message: 'MDPI' }, description: { id: 'news.site.int.ar.mdpi.desc', message: 'スイス拠点の多分野学術出版社。390以上の査読付きオープンアクセス誌をCC BYライセンスで無料公開。' } },
          { href: 'https://www.medrxiv.org/', title: { id: 'news.site.int.ar.medrxiv.title', message: 'medRxiv' }, description: { id: 'news.site.int.ar.medrxiv.desc', message: '医学・臨床・健康科学分野専門のプレプリントサーバー。最新の研究成果を迅速に共有。' } },
          { href: 'https://pubmed.ncbi.nlm.nih.gov/', title: { id: 'news.site.int.ar.pubmed.title', message: 'PubMed' }, description: { id: 'news.site.int.ar.pubmed.desc', message: '医学・生命科学分野の世界最大規模の論文データベース。MEDLINEを含む査読済み論文を検索可能。' } },
          { href: 'https://www.techrxiv.org/', title: { id: 'news.site.int.ar.techrxiv.title', message: 'TechRxiv' }, description: { id: 'news.site.int.ar.techrxiv.desc', message: 'IEEEが設立した、電気工学やCS分野のプレプリントサーバー。' } },
          { href: 'https://www.ssrn.com/index.cfm/en/compscirn/', title: { id: 'news.site.int.ar.ssrn.title', message: 'SSRN' }, description: { id: 'news.site.int.ar.ssrn.desc', message: '社会科学・人文科学分野中心の、世界最大級のワーキングペーパー・プレプリント共有プラットフォーム。' } },
          { href: 'https://doaj.org/', title: { id: 'news.site.int.ar.doaj.title', message: 'DOAJ' }, description: { id: 'news.site.int.ar.doaj.desc', message: '品質基準を満たした信頼性の高いオープンアクセスジャーナルのみを収録するディレクトリ。' } },
        ],
      },
    ],
  },
];

export default function NewsPage(): JSX.Element {
  const handleDownload = () => {
    const header = [
      translate({ id: 'news.download.header.siteName', message: 'SiteName' }),
      'URL',
    ].join(',');

    const allSites = newsData.flatMap((major) =>
      major.subCategories.flatMap((sub) => sub.sites)
    );

    const rows = allSites.map((site) => {
      const siteTitle = translate(site.title);
      return [escapeCsvField(siteTitle), site.href].join(',');
    });

    downloadCsv('hkdocs-news-sites.csv', header, rows);
  };

  return (
    <Layout
      title={translate({ id: 'news.page.title', message: 'ニュース一覧' })}
      description={translate({
        id: 'news.page.description',
        message: '国内外の情勢や技術トレンドの把握に役立つニュースをまとめています。',
      })}
    >
      <Head children={''} />
      <main className={styles.mainContainer}>
        <div className={styles.pageHeader}>
          <div className={styles.pageHeaderTitle}>
            <h1>
              <Translate id="news.page.heading">ニュース</Translate>
            </h1>
            <p>
              <Translate id="news.page.subheading">日々の情報収集のために</Translate>
            </p>
          </div>
          <button
            onClick={handleDownload}
            className={styles.downloadButton}
            aria-label={translate({
              id: 'news.page.downloadButtonAriaLabel',
              message: 'ニュースサイト一覧をダウンロード',
            })}
            title={translate({
              id: 'news.page.downloadButtonTooltip',
              message: 'CSVリストをダウンロード',
            })}
          >
            <Download size={18} />
          </button>
        </div>

        {newsData.map((majorCategory) => (
          <details key={majorCategory.id} open className={styles.majorCategorySection}>
            <summary style={{ cursor: 'pointer' }}>
              <SectionHeading as="h2" id={majorCategory.id} className={styles.majorCategoryTitle}>
                <Translate id={majorCategory.title.id}>
                  {majorCategory.title.message}
                </Translate>
              </SectionHeading>
            </summary>
            {majorCategory.subCategories.map((subCategory) => (
              <details key={subCategory.id} open className={styles.subCategorySection}>
                <summary style={{ cursor: 'pointer' }}>
                  <SectionHeading as="h3" id={subCategory.id} className={styles.categoryTitle}>
                    <Translate id={subCategory.title.id}>
                      {subCategory.title.message}
                    </Translate>
                  </SectionHeading>
                </summary>
                <div className={styles.cardGrid}>
                  {subCategory.sites.map((site) => (
                    <div key={site.href}>
                      <LinksCard
                        href={site.href}
                        title={translate(site.title)}
                        description={translate(site.description)}
                      />
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </details>
        ))}
        <div style={{ marginTop: '2rem', marginBottom: '1rem' }}>
          <GitHubStarLink repo="hiroaki-com/hkdocs" showSupportButton />
        </div>
        <div style={{ marginBottom: '3rem' }}>
          <ShareButtons />
        </div>
      </main>
    </Layout>
  );
}
