import React from 'react';
import type { JSX } from 'react';
import type { StoryFigureProps } from '@site/src/components/ScrollStory';
import { Arrow, Box, Diagram, Lines, t } from './diagram';
import type { Cell, Line } from './diagram';

type Stage = { local: Cell; prod?: Line; dev?: Line; prune: Cell; container: Cell };

const WAITING: Cell = ['todo', '—'];
const LOCAL_OK: Cell = ['done', 'http-server ./build --single'];

const STAGES: Record<string, Stage> = {
  routing: {
    local: ['blocked', t('serve：/docs/intro/ が 404', 'serve: 404 for /docs/intro/')],
    prune: WAITING,
    container: WAITING,
  },
  server: {
    local: LOCAL_OK,
    dev: { text: '  http-server', state: 'now' },
    prune: WAITING,
    container: WAITING,
  },
  pruned: {
    local: LOCAL_OK,
    dev: { text: '  http-server', state: 'removed', note: t('削除される', 'removed') },
    prune: ['blocked', t('devDependencies を削除', 'removes devDependencies')],
    container: ['blocked', t('pnpm run serve を実行できず終了', 'cannot run pnpm run serve, exits')],
  },
  moved: {
    local: LOCAL_OK,
    prod: { text: '  http-server', state: 'now', note: t('ここへ移す', 'moved here') },
    prune: ['done', t('http-server は残る', 'http-server stays')],
    container: ['doing', t('再デプロイ', 'redeploy')],
  },
  running: {
    local: LOCAL_OK,
    prod: { text: '  http-server', state: 'done' },
    prune: ['done', t('http-server は残る', 'http-server stays')],
    container: ['done', t('ポート 8080 で起動', 'listening on port 8080')],
  },
};

const NONE: Line = { text: '  …' };

/** ローカルの対策で入れた http-server が本番のビルドで消え、コンテナが起動しなくなるまで */
export default function ServePrune({ step = 'routing' }: StoryFigureProps): JSX.Element {
  const { local, prod = NONE, dev = NONE, prune, container } = STAGES[step] ?? STAGES.routing;
  return (
    <Diagram label={t('ローカルの配信から本番コンテナの起動まで', 'From the local preview to the production container')}>
      <Box title={t('ローカルで配信', 'Local preview')} cell={local} />
      <Arrow lit={local[0] === 'done'} />
      <Lines lines={[{ text: 'dependencies' }, prod, { text: 'devDependencies' }, dev]} />
      <Arrow lit={prune !== WAITING} />
      <Box title="pnpm prune --prod" cell={prune} />
      <Arrow lit={container !== WAITING} />
      <Box title={t('Cloud Run のコンテナ', 'Cloud Run container')} cell={container} />
    </Diagram>
  );
}
