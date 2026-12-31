import React from 'react';
import type { JSX } from 'react';
import type { StoryFigureProps } from '@site/src/components/ScrollStory';
import { Arrow, Box, Diagram, Lines, t } from './diagram';
import type { Cell, Line } from './diagram';
import styles from './OllamaExposure.module.css';

const CHAT = t('チャット', 'chat');
const SEARCH = t('検索', 'search');
const MODELS = t('モデルの追加・削除など', 'pull or delete models, etc.');

const FASTAPI: Cell = ['done', t('チャットと検索だけ', 'chat and search only')];
const LOCAL_ONLY: Cell = ['done', t('localhost だけで待ち受け', 'listens on localhost only')];
const SAFE_APIS: Line[] = [
  { text: CHAT, state: 'done' },
  { text: SEARCH, state: 'done' },
  { text: MODELS, state: 'removed' },
];
const LIBRARIES = 'marked.js / DOMPurify';

type Stage = { visitor: Cell; fastapi: Cell; ollama: Cell; apis: Line[]; libraries: Line };

const VISITOR: Cell = ['doing', t('外部からアクセス', 'access from outside')];

const STAGES: Record<string, Stage> = {
  before: {
    visitor: VISITOR,
    fastapi: ['doing', t('公開', 'exposed')],
    ollama: ['blocked', t('ポートも公開', 'port also exposed')],
    apis: [
      { text: CHAT, state: 'done' },
      { text: SEARCH, state: 'done' },
      { text: MODELS, state: 'error' },
    ],
    libraries: { text: LIBRARIES },
  },
  after: { visitor: VISITOR, fastapi: FASTAPI, ollama: LOCAL_ONLY, apis: SAFE_APIS, libraries: { text: LIBRARIES } },
  integrity: {
    visitor: VISITOR,
    fastapi: FASTAPI,
    ollama: LOCAL_ONLY,
    apis: SAFE_APIS,
    libraries: { text: LIBRARIES, state: 'now', note: t('版を固定 + SRI', 'pinned + SRI') },
  },
  share: {
    visitor: ['blocked', t('URL に認証はない', 'the URL has no authentication')],
    fastapi: FASTAPI,
    ollama: LOCAL_ONLY,
    apis: SAFE_APIS,
    libraries: { text: LIBRARIES, state: 'done', note: t('版を固定 + SRI', 'pinned + SRI') },
  },
};

/** URL を知っている人が、外からどこまで届くか */
export default function OllamaExposure({ step = 'before' }: StoryFigureProps): JSX.Element {
  const { visitor, fastapi, ollama, apis, libraries } = STAGES[step] ?? STAGES.before;
  return (
    <Diagram label={t('外部から届く範囲の変化', 'What can be reached from outside')}>
      <Box title={t('URL を知っている人', 'Anyone with the URL')} cell={visitor} />
      <Arrow lit />
      <Box title="Cloudflare Tunnel" cell={['done', t('外部に公開', 'public')]} />
      <div className={styles.targets}>
        <Arrow lit />
        <Arrow lit={ollama !== LOCAL_ONLY} />
        <Box title="FastAPI" cell={fastapi} />
        <Box title="Ollama" cell={ollama} />
      </div>
      <div className={styles.apis}>
        <Lines lines={[{ text: t('外から呼べるもの', 'reachable from outside') }, ...apis]} />
        <Lines lines={[{ text: t('チャット画面が読み込むもの', 'loaded by the chat UI') }, libraries]} />
      </div>
    </Diagram>
  );
}
