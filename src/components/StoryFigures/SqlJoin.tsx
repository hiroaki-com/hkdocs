import React from 'react';
import type { JSX } from 'react';
import type { StoryFigureProps } from '@site/src/components/ScrollStory';
import { Diagram, Lines, t } from './diagram';
import type { Line } from './diagram';
import styles from './SqlJoin.module.css';

type Stage = { query: Line[]; result: Line[] };

const SELECT = 'SELECT users.name, orders.id';
const FROM = 'FROM users';
const JOIN = 'LEFT JOIN orders';
const ON = '  ON users.id = orders.user_id';
const WHERE = "WHERE orders.status = 'paid';";

const JOINED_HEAD: Line[] = [{ text: 'name  | order_id | status' }, { text: '------+----------+-------' }];
const RESULT_HEAD: Line[] = [{ text: 'name  | order_id' }, { text: '------+---------' }];
const FINAL: Line[] = [...RESULT_HEAD, { text: 'Alice | 101', state: 'done' }, { text: '(1 row)' }, { text: '' }];

/** 各段階で行数が変わらないようにして、切り替え時に図の高さが動かないようにする */
const STAGES: Record<string, Stage> = {
  tables: {
    query: [{ text: SELECT }, { text: FROM, state: 'now' }, { text: JOIN, state: 'now' }, { text: ON }, { text: WHERE }],
    result: [
      { text: 'users', state: 'now' },
      { text: '  Alice', state: 'done' },
      { text: '  Bob', state: 'done' },
      { text: 'orders', state: 'now' },
      { text: '  101 | paid', state: 'done', note: t('Alice の注文', "Alice's order") },
    ],
  },
  result: {
    query: [SELECT, FROM, JOIN, ON, WHERE].map((text) => ({ text, state: 'now' })),
    result: FINAL.map((line, i) => (i === 3 ? { ...line, note: t('Bob がいない', 'Bob is missing') } : line)),
  },
  join: {
    query: [{ text: SELECT }, { text: FROM, state: 'now' }, { text: JOIN, state: 'now' }, { text: ON, state: 'now' }, { text: WHERE }],
    result: [
      ...JOINED_HEAD,
      { text: 'Alice | 101      | paid', state: 'done' },
      { text: 'Bob   | NULL     | NULL', state: 'now', note: t('残っている', 'still here') },
      { text: '(2 rows)' },
    ],
  },
  where: {
    query: [{ text: SELECT }, { text: FROM }, { text: JOIN }, { text: ON }, { text: WHERE, state: 'now' }],
    result: [
      ...JOINED_HEAD,
      { text: 'Alice | 101      | paid', state: 'done', note: 'TRUE' },
      { text: 'Bob   | NULL     | NULL', state: 'removed', note: 'UNKNOWN' },
      { text: '(1 row)' },
    ],
  },
  fix: {
    query: [{ text: SELECT }, { text: FROM }, { text: JOIN }, { text: ON, state: 'now' }, { text: "  AND orders.status = 'paid';", state: 'now' }],
    result: [
      ...RESULT_HEAD,
      { text: 'Alice | 101', state: 'done' },
      { text: 'Bob   | NULL', state: 'done' },
      { text: '(2 rows)' },
    ],
  },
  trace: {
    query: [
      { text: SELECT },
      { text: FROM, state: 'done', note: t('2 行', '2 rows') },
      { text: JOIN, state: 'done' },
      { text: ON, state: 'done', note: t('2 行', '2 rows') },
      { text: WHERE, state: 'error', note: t('1 行', '1 row') },
    ],
    result: FINAL,
  },
};

/** LEFT JOIN で残った Bob の行が、WHERE で消えるまで */
export default function SqlJoin({ step = 'tables' }: StoryFigureProps): JSX.Element {
  const { query, result } = STAGES[step] ?? STAGES.tables;
  return (
    <Diagram label={t('クエリの各句とテーブルの変化', 'How each clause changes the table')}>
      <div className={styles.stack}>
        <Lines lines={query} />
        <Lines lines={result} />
      </div>
    </Diagram>
  );
}
