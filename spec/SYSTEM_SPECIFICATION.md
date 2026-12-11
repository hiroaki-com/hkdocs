HkDocsの仕様書 (2026/10/11 版)
===============================


I. 基本情報
-----------
  1. プロジェクト名: hkdocs
  2. ドメイン: `hkdocs.com`
  3. プロジェクト目的: 技術ブログ、学習記録(Docs)、日記(Diary)、
     ニュース・資料集などのリンク集、およびブラウザ完結型ユーティリティ
     (ブラウザメモ・ダーツ計算アプリ)を集約した、個人用ナレッジベース兼
     ツールサイトの構築と公開。
  4. プロジェクトオーナー: hiroaki-com
  5. 公開サイトURL: https://hkdocs.com/
  6. ソースコードリポジトリ: https://github.com/hiroaki-com/hkdocs


II. 使用技術スタック
-------------------
  * フレームワーク: Docusaurus `v3.10.1`
    - テーマ: `@docusaurus/preset-classic`
    - 図表: `@docusaurus/theme-mermaid` (Mermaidダイアグラム)
    - 前方互換: `future.v4` の各フラグを有効化し v4 移行に備える。ただし `fasterByDefault` は無効
      （webpack を維持し Rspack/SWC 切替は v4 GA 時に実施）。`mdx1CompatDisabledByDefault` を含め v4 挙動へ
      完全準拠済み（全 `.md`/`.mdx` の `<!-- -->` コメントを `{/* */}` へ移行、truncate マーカー含む）。
  * 言語: TypeScript `~5.9.3`
  * UIライブラリ: React `v19.2.7`
  * 主要ライブラリ:
    - 数式表示: `remark-math` / `rehype-katex` (KaTeXスタイルシートをCDNから読込)
    - Markdown拡張: `remark-gfm`, `react-markdown` (ブラウザメモのプレビュー用)
    - URL共有・圧縮: `lz-string` (ブラウザメモの状態をURLへ格納・復元)
    - SNS共有: `react-share`
    - アイコン: `lucide-react`
    - スタイル: `github-markdown-css`, `clsx`
    - シンタックスハイライト: `prism-react-renderer`
  * Node.js: `v24.22.1` (`.nvmrc` ファイルでバージョンを規定)
  * パッケージマネージャ: pnpm `v11.28.9` (Corepack経由で管理)
  * コンテナ化: Docker, Docker Compose
  * ソースコード管理: GitHub
  * ホスティング (Google Cloud)
    - アプリケーション実行環境: Cloud Run
    - コンテナイメージリポジトリ: Artifact Registry
  * CI/CD: GitHub Actions
    - GCP認証: Workload Identity Federation を使用
  * 検索: Algolia DocSearch (ロケール別のコンテキスト検索)
  * コンテンツ管理 (CMS): Decap CMS (旧 Netlify CMS)
  * アクセス解析: Google Analytics (GA4, `gtag` 経由)
  * SNS連携: X (旧 Twitter) API v2 (`twitter-api-v2`, 新規記事の自動投稿用)
  * ビルド補助:
    - `gray-matter` (フロントマター解析)
    - 独自スクリプト `scripts/generate-video-showcase.js`
      (動画ショーケースのデータ生成; prebuild/prestart フック)
  * 開発環境管理:
    - Docker Compose (推奨)
    - nvm (代替)


III. システムアーキテクチャ
-------------------------
  本システムは静的サイトジェネレータ (Docusaurus / SSG) で全ページを事前生成し、
  Dockerコンテナ内の静的ファイルサーバ (`http-server`) で配信する構成である。
  処理の起点は、開発者によるGitHubへのコードプッシュ、または管理者によるCMS経由での
  コンテンツ更新である。`develop`ブランチではGitHub ActionsがCI (型チェック＋ビルド検証)
  を実行し、`main`ブランチへのマージ (Push) を契機に、Dockerイメージのビルド、
  Artifact Registryへのプッシュ、Cloud Runへのデプロイを自動実行して本番環境を更新する。
  エンドユーザーはCloud Run上で稼働するサイトにアクセスし、Algoliaによる高速な
  全文検索機能を利用できる。SEO向けに各ページはSSR時にメタ情報・構造化データ (JSON-LD)
  を出力し、サイトマップとrobots.txtでクロール対象を最適化する。


IV. 構成詳細: ソースコード管理 (GitHub)
----------------------------------------
  * 目的:
    ソースコードのバージョン管理とCI/CDのトリガー。個人開発でありながら、
    将来的なチーム開発への移行を見据えた学習目的から、Git Flowの思想を
    シンプルに適用したブランチ戦略を採用する。これにより、厳格なプロジェクト管理を
    想定した実務的な開発フローに慣れることを目指す。

  * ブランチ戦略:
    - `main`: 本番環境にデプロイされる安定版ブランチ。直接のコミットは原則禁止し、
      `develop`ブランチからのPull Request経由でのみ更新される。
      ただし、Decap CMSによる日記コンテンツの更新はこのブランチに直接コミットされる。
    - `develop`: 開発内容を統合するブランチ。CIによるビルド検証の対象となる。
      フィーチャーブランチでの開発が完了次第、このブランチにマージされる。
    - フィーチャーブランチ (`feat/*`, `fix/*`等): 個別の機能開発やバグ修正を行う
      作業ブランチ。`develop`ブランチから作成し、作業完了後に`develop`への
      Pull Requestを作成する。

  * コミットメッセージ:
    変更内容の可読性を高め、履歴の追跡を容易にするため、コミットメッセージは
    [Conventional Commits](https://www.conventionalcommits.org/ja/v1.0.0/)の
    規約を参考とする。CMS経由のコミットは、設定ファイル (`static/admin/config.yml`) に
    基づき、`docs(diary): add new entry "..."` のような自動生成されたメッセージが
    使用される。

  * Pull Request (PR) 運用:
    - `develop`へのマージ: フィーチャーブランチから`develop`へのPull Requestを作成。
      コードレビューとCIの成功を必須とする。
    - `main`へのマージ: `develop`ブランチでの検証後、`develop`から`main`への
      Pull Requestを作成。リリース前の最終確認を行う。

  * 自動化 (GitHub Actions):
    - CIワークフロー (`ci.yml`): `develop`へのPush、および`develop`をターゲットとする
      Pull Request時に実行。型チェック (`pnpm typecheck`) とビルド検証
      (`pnpm build --no-minify`) を行う。Docusaurusのビルドキャッシュを利用して高速化する。
    - CDワークフロー (`deploy_hkdocs_to_cloud_run.yml`): `main`ブランチへのPushを
      トリガーに実行し、本番環境のCloud Runへデプロイする。
      (現状、`develop`向けの専用ステージング環境へのデプロイは構成しておらず、
       CIのビルド検証とローカルのDocker環境がその役割を担う。)
    - X自動投稿ワークフロー (`post-to-x.yml`): `main`への`blog/`・`docs/`配下の
      記事Push (`diary/`は除外) をトリガーに実行。本番デプロイの完了を待機した後、
      新規記事の情報をXへ自動投稿する (`.github/scripts/post-new-articles.js`)。
    - X投稿テストワークフロー (`post-to-x-test.yml`): 手動実行 (`workflow_dispatch`) により、
      任意URLを用いたX APIの疎通確認・ソーシャルカード表示テストを行う
      (`.github/scripts/test-post-to-x.js`)。


V. 構成詳細: コンテナ化 (Docker)
--------------------------------
  * 目的:
    開発環境と本番環境の一貫性を担保し、ポータビリティを向上させる。

  * `Dockerfile` (本番用):
    - マルチステージビルドを採用し、最終的なイメージサイズを削減。
      - `builder` ステージ: `node:24.22.1-alpine`をベースに、Corepackで有効化した
        pnpmで`pnpm install --frozen-lockfile`により依存関係をインストールし、
        `pnpm build`でサイトをビルド。続けて`scripts/precompress-build.js`で
        `.br`/`.gz`を事前生成する (`http-server`は配信時に圧縮しないため)。
      - `runtime-deps` ステージ: `node:24.22.1-alpine`をベースに、`package.json`の
        版範囲で`http-server`のみを`npm install`する (Docusaurus等のビルド専用
        パッケージを最終イメージに含めないため)。
      - 最終ステージ: `node:24.22.1-alpine`をベースに、`builder`ステージの
        ビルド成果物 (`build`ディレクトリ) と`package.json`、`scripts/serve.js`、`runtime-deps`ステージの
        `node_modules` (`http-server`のみ) をコピー。
    - セキュリティ: 非rootユーザー (`node`)でアプリケーションを実行。
    - セキュリティヘッダー: `scripts/serve.js` が全レスポンスに HSTS (`max-age=63072000`)・
      `X-Content-Type-Options: nosniff`・`X-Frame-Options: DENY`・`Content-Security-Policy: frame-ancestors 'none'`・
      `Permissions-Policy: camera=(), microphone=(), geolocation=()` を付与する
      （`http-server` CLI と Cloud Run はいずれも任意のレスポンスヘッダーを設定できないため）。
    - ヘルスチェック: Dockerfileに明示的な`HEALTHCHECK`命令は設けず、Cloud Run側の
      標準ヘルスチェック (8080番ポートへの起動プローブ) に委ねる。
    - 起動コマンド: `CMD ["node", "scripts/serve.js"]` で`http-server`をAPI経由で直接起動
      （`package.json`の`serve`スクリプトと同等・`PORT`未設定時は8080番で待受・SIGTERMで即時終了）。
      実行時に pnpm/Corepack を経由しない（pnpm 11 の実行前 deps 検証が lockfile 非搭載の
      本番イメージで自動 install を試み起動失敗するため。コールドスタート時の registry 依存も排除）。

  * `docker-compose.yml` (ローカル開発用):
    - `README.md`で推奨されている開発手法。
    - `Dockerfile.dev` を使用し、開発に特化したコンテナを起動。
    - ソースコードをボリュームマウント (`.:/app:cached`) することで、ホットリロードを実現。
    - ポートマッピング: `127.0.0.1:3000:3000` (LANへ公開しない)

  * `.dockerignore`:
    `node_modules`, `.git`, `.docusaurus`など、ビルドコンテキストに不要なファイルと
    ディレクトリを除外し、ビルド速度を向上させる。
    (`.git`を除外するため、本番ビルドではGit履歴由来の更新日時は利用できない。
     Docsの更新日時は必要に応じてフロントマターの`last_update`で手動管理する。)


VI. 構成詳細: Google Cloud (GCP)
--------------------------------
  * 目的:
    アプリケーションのスケーラブルなホスティングと、コンテナイメージのセキュアな管理。
    リージョンは `asia-northeast1` (東京) を使用する。

  * プロジェクトと管理主体 (2026-09-16 時点):
    - プロジェクト: `hkdocs-461605` (プロジェクト番号 `101489112208`)。
      組織 `286146704976` (`hkdocs.com`) 配下。
    - 請求先アカウント: `016F82-450BB8-2F5413`。
    - 運用アカウント: `hkdocs.info@gmail.com` (`roles/owner` はこの1名のみ)。
    - CI は Workload Identity Federation の
      `hkdocs-cd-runner@hkdocs-461605.iam.gserviceaccount.com` が担う (SAキーは使わない)。
    - 組織・Cloud Identity・請求先など基盤側の構成は別リポジトリ
      `hiroaki-com/hkdocs-org` (private) が正であり、本リポジトリからは操作しない。

  * Artifact Registry:
    - 目的: CI/CDパイプラインでビルドされたDockerイメージを一元的に保管・管理する。
    - リポジトリ名: `hkdocs-images` (イメージ名: `hkdocs-app`)
    - クリーンアップポリシー (コスト節約):
      設定内容: 以下の2つのポリシーを組み合わせて実現する（保持ポリシーが優先される）。
      1. 削除ポリシー: すべてのイメージを削除対象とする。
         - ポリシータイプ: `条件付き削除 (Conditional deletion)`
         - 条件（タグの状態）: `任意のタグの状態 (Any tag state)`
      2. 保持ポリシー: 最新の10バージョンを削除対象から除外する。
         - ポリシータイプ: `最新バージョンを保持 (Keep most recent versions)`
         - 保持する数: `10`

  * Cloud Run:
    - 目的: Dockerコンテナ化されたDocusaurusアプリケーションをサーバーレスで実行・公開する。
    - 設定:
      - サービス名: `hkdocs-service` (本番環境; 単一サービス構成)
      - デプロイ元: Artifact Registry上の、Gitコミットハッシュ (短縮SHA) でタグ付けされた
        イメージを指定。
      - スケーリング: 最小インスタンス数を0に設定し、リクエストがない時間帯の
        コストを削減。
      - ポート: コンテナが公開する `8080`番ポートを指定。
      - 認証: `--no-invoker-iam-check` により一般公開する (IAM の invoker チェック自体を
        無効化する方式。`allUsers` の invoker バインドは付与しない)。
        `allUsers` を再付与するには組織ポリシーの緩和が必要なため、安易に元の方式へ戻さない。


VII. サイト構成 (コンテンツ) - Docusaurus
----------------------------------------
  * ホームページ (`src/pages/index.tsx`):
    サイトの入り口として、主要コンテンツへの導線を配置。`HomepageFeatures`と、
    ブログ/Docsのフロントマターから自動生成した動画作品一覧 (`VideoShowcase`) を表示する。
  * 技術メモ (Docs): `docs/`ディレクトリに格納。
    - `intro.md`: Techセクションの概要。
    - `tech/`: 技術知識や備忘録 (`docusaurus`, `google-colab`, `google-docs` 等のカテゴリ)。
    - `exams/`: GCP認定資格 (Professional系) の学習記録およびケーススタディ。
    - 更新日時 (`showLastUpdateTime`) はフロントマターの`last_update`で管理する。
  * ブログ (Blog): `blog/`ディレクトリに格納。
    技術的な考察や開発ログ、ツールのリリース告知などを時系列で投稿する。RSS/Atomフィードを出力。
  * 日記 (Diary): `diary/`ディレクトリに格納 (2つ目のブログとして定義)。
    個人的な日々の記録のための独立したブログとして機能する。
    Decap CMSと連携しており、Web上の管理画面 (`/admin/`) からコンテンツの作成・更新が可能。
  * カスタムページ (`src/pages/`):
    - ニュース (`news.tsx`): 国内外の主要ニュースサイトへのリンクをカテゴリ別にまとめたページ。
    - 技術資料集 (`links.tsx`): 技術ドキュメント等の外部リンクをカテゴリ別に整理した
      一覧ページ。生成AIツールは「AIツール」カテゴリとして末尾に収録 (CSVエクスポート
      対応)。旧 `/ai-tools` は `@docusaurus/plugin-client-redirects` で
      `/links/` へ転送する。
    - ブラウザメモ (`browser-memo.tsx`): ブラウザ完結型のメモ機能。Markdown/Mermaidの
      プレビューと、`lz-string`によるURL共有 (状態のURL格納) に対応。
    - ダーツ計算アプリ (`darts/`): インストール不要のブラウザ完結型スコア計算ツール。
      01 (ゼロワン)・クリケット・カウントアップの3種を提供し、`SoftwareApplication`の
      構造化データ (JSON-LD) を付与する。
    - プロフィール (`profile.mdx`): 自己紹介ページ。
    - 法務ページ (`legal/`): プライバシーポリシー (`privacy-policy.mdx`) と
      特定商取引法に基づく表記 (`tokusho.mdx`)。
  * 共通コンポーネント (`src/components/`):
    - `ShareButtons` (SNS共有), `GitHubStarLink` / `SupportButton` (スター・支援導線),
      `LinksCard` / `SectionHeading` (リンク一覧の共通UI), `HomepageFeatures`,
      `VideoShowcase` など。
    - `src/lib/csv.ts`: 技術資料集ページのCSVエクスポート用ユーティリティ。
  * 多言語対応 (i18n): `i18n/en`ディレクトリで管理。
    日本語(デフォルト)と英語に対応し、UIテキストと各コンテンツの翻訳ファイルを提供する。
    アナウンスバーやフッターの法務リンク等、ロケールに応じた出し分けも行う。
  * SEO / 構造化データ:
    - 各ページはSSRでメタ情報とJSON-LD構造化データを出力する
      (URLはロケール別ビルドの`baseUrl`を基準に生成し、ロケール接頭辞の二重付与を避ける)。
    - サイトマップ: `lastmod`を付与し、薄いページ (タグ/著者/ページネーション/検索) と
      検索対象外の日記を`ignorePatterns`で除外。ロケール別に出力される。
    - `static/robots.txt`: `/admin/`・`/diary/` (ja/en) を`Disallow`とし、
      ロケール別サイトマップを明示する。


VIII. システムフロー
------------------
  1. ローカル開発:
     - 開発者は`develop`ブランチからフィーチャーブランチを作成する。
     - `docker-compose up --build` を実行してローカル開発環境を起動する。
     - ソースコードを編集し、`http://localhost:3000`で変更を確認する。
     - 開発完了後、変更をコミットし、`develop`ブランチへのPull Requestを作成する。

  2. CI/CD (自動デプロイ):
     - `develop`へのPush/PR時に、型チェックとビルド検証が自動的に実行される。
     - `develop`から`main`へのPull Requestを作成する（手動）。
     - PRが`main`にマージされると、ビルド時に動画ショーケースデータが再生成された上で
       Dockerイメージがビルドされ、本番環境へのデプロイが自動的に実行される。
     - 本番デプロイ完了後、新規記事があればその情報がXに自動投稿される。

  3. 手動デプロイ:
     - 必要に応じて、ローカル環境から `./deploy.sh` スクリプトを実行することで、
       手動でのビルド (linux/amd64)、プッシュ、本番デプロイが可能。

  4. ユーザーアクセス:
     - ユーザーは `https://hkdocs.com/` にアクセスし、リクエストはCloud Runによって
       処理される。
     - サイト内検索フォームでAlgoliaを利用し、コンテンツを高速に検索できる。
     - 言語スイッチャーで日本語と英語の表示を切り替えられる。

  5. CMS経由での日記更新:
     - 管理者は `/admin/` にアクセスし、認証を行う。
     - Decap CMSのUIを通じて日記記事を作成・編集・保存する。
     - 保存操作により、`main`ブランチに直接変更がコミットされる。
     - `main`ブランチへのコミットがトリガーとなり、本番環境への自動デプロイが実行される。


IX. セキュリティと運用
--------------------
  * アクセス管理:
    `main`および`develop`ブランチはルールセットで強制プッシュとブランチ削除を禁止する。
    Decap CMSが`main`へ直接コミットするため、Pull Requestの必須化は行わない。
  * 依存関係脆弱性管理:
    Dependabotアラートとシークレットスキャン (プッシュ保護) を有効化。
    CIでの脆弱性スキャンも検討する。
  * インフラセキュリティ:
    - GCP認証にはWorkload Identity Federationを使用し、サービスアカウントキーの
      漏洩リスクを排除する。
    - GCPリソースへのアクセス権限はIAMで最小権限の原則を適用する。
    - 機密情報 (APIキー等) はGitHub Secretsに保管し、ワークフロー内で安全に利用する。
    - 組織 `286146704976` から以下7本の組織ポリシーが全プロジェクトへ継承される (すべて enforce)。
      `iam.managed.allowedPolicyMembers` / `iam.managed.disableServiceAccountKeyCreation` /
      `iam.disableServiceAccountKeyUpload` / `iam.automaticIamGrantsForDefaultServiceAccounts` /
      `storage.uniformBucketLevelAccess` / `essentialcontacts.managed.allowedContactDomains` /
      `compute.managed.restrictProtocolForwardingCreationForTypes`。
    - 実務上効く制約 (これらに反する変更提案は組織ポリシーで弾かれる):
      1. サービスアカウントキーの新規作成・外部キーの持ち込みは禁止 (CIは Workload Identity
         Federation を使う)。
      2. 新規 Cloud Storage バケットは均一アクセス (uniform bucket-level access) が必須。
      3. IAM に追加できるプリンシパルは `admin@hkdocs.com` / `backup-admin@hkdocs.com` と
         Gmail 3件 (`hkdocs.info` / `pollman.x` / `sqlquizbook`) に限定される。
    - 組織 IAM・組織ポリシー・請求先・Cloud Identity の詳細は別リポジトリ
      `hiroaki-com/hkdocs-org` (private) が正。本リポジトリからは基盤を操作しない。
  * SEO / クロール管理:
    - `robots.txt`とロケール別サイトマップでクロール対象を制御する。
    - 構造化データ (JSON-LD) と正規化されたロケール別URLで検索エンジンの解釈を補助する。
  * 監視とコスト管理:
    - Cloud LoggingとCloud MonitoringでCloud Runのパフォーマンスとログを監視する。
    - Google Analytics (GA4) でユーザーのアクセス動向を分析する。
      App Store へのリンクのクリックは `app_store_click` イベント（`link_url` 付き）として
      送り、キーイベントにする（`src/clientModules/appStoreClick.ts`）。
    - Cloud Runの最小インスタンス数0、Artifact Registryのクリーンアップポリシー等を
      活用し、継続的なコスト最適化を行う。
