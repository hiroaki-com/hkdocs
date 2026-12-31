import React from 'react';
import type { JSX } from 'react';
import type { StoryFigureProps } from '@site/src/components/ScrollStory';
import { Diagram, Lines, t } from './diagram';
import type { Line } from './diagram';

/** 説明用の例。新しい順の 13 個で、tag が無いものはタグなし、days は作成からの日数 */
const IMAGES: { tag?: string; days: number }[] = [
  { tag: 'v13', days: 5 },
  { days: 12 },
  { tag: 'v11', days: 20 },
  { tag: 'v10', days: 31 },
  { tag: 'v9', days: 45 },
  { tag: 'v8', days: 58 },
  { days: 70 },
  { tag: 'v6', days: 83 },
  { tag: 'v5', days: 95 },
  { tag: 'v4', days: 110 },
  { tag: 'v3', days: 130 },
  { days: 150 },
  { tag: 'v1', days: 170 },
];
const KEEP = 10;

type Policy = { removes: (index: number) => boolean; summary: string };

const beyondLatest = (i: number) => i >= KEEP;

const POLICIES: Record<string, Policy> = {
  start: { removes: () => false, summary: t('何もしないと増え続ける', 'keeps growing if left alone') },
  untagged: { removes: (i) => !IMAGES[i].tag, summary: t('タグなしだけ削除：効果は限定的', 'untagged only: limited savings') },
  age: { removes: (i) => IMAGES[i].days >= 90, summary: t('90 日以上を削除：必要な版も消え得る', '90+ days old: may delete versions you need') },
  latest: { removes: beyondLatest, summary: t('最新 10 個を残して削除', 'keep the latest 10, delete the rest') },
  deleteAll: { removes: () => true, summary: t('削除ポリシー：すべてが対象', 'deletion policy: everything is a target') },
  keep: { removes: beyondLatest, summary: t('保持ポリシー：最新 10 個を除外', 'retention policy: exempt the latest 10') },
  priority: { removes: beyondLatest, summary: t('保持が優先 → 古い 3 個だけ削除', 'retention wins → only the 3 oldest go') },
};

/** 方針ごとに、どのイメージが消えるか */
export default function RegistryCleanup({ step = 'start' }: StoryFigureProps): JSX.Element {
  const { removes, summary } = POLICIES[step] ?? POLICIES.start;
  const lines: Line[] = IMAGES.map(({ tag = '<untagged>', days }, i) => ({
    text: `${tag.padEnd(10)} ${String(days).padStart(4)}d`,
    state: removes(i) ? 'removed' : 'done',
    note: removes(i) ? t('削除', 'delete') : undefined,
  }));
  return (
    <Diagram label={t('方針ごとに削除されるイメージ', 'Images deleted by each strategy')}>
      <Lines lines={[...lines, { text: summary, state: 'now' }]} />
    </Diagram>
  );
}
