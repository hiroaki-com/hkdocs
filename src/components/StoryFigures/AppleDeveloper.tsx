import React from 'react';
import type { JSX } from 'react';
import { Arrow, Box, Diagram, Sequence, t } from './diagram';
import type { Cell, Message } from './diagram';
import type { StoryFigureProps } from '@site/src/components/ScrollStory';
import styles from './AppleDeveloper.module.css';

/* ---------- 全体の流れ（依存関係の図） ---------- */

type Stage = {
  date: string;
  /** 開業届の提出（9/24）からの日数 */
  day?: number;
  filing: Cell;
  address: Cell;
  phone: Cell;
  site: Cell;
  duns: Cell;
  apple: Cell;
  support: Cell;
  member: Cell;
};

const TODO: Cell = ['todo', t('未着手', 'not started')];

const plan: Stage = {
  date: '9/18',
  filing: TODO,
  address: TODO,
  phone: TODO,
  site: TODO,
  duns: TODO,
  apple: TODO,
  support: ['todo', '—'],
  member: ['todo', t('未登録', 'not enrolled')],
};
const filing: Stage = {
  ...plan,
  date: '9/24',
  day: 0,
  filing: ['done', t('9/24 提出', '9/24 filed')],
  address: ['doing', t('9/24 申込', '9/24 applied')],
};
const opening: Stage = {
  ...filing,
  date: '10/1',
  day: 7,
  address: ['done', t('10/1 利用開始', '10/1 usable')],
  phone: ['doing', t('9/29 申込', '9/29 applied')],
  site: ['done', t('10/1 屋号に', '10/1 updated')],
};
const phone: Stage = { ...opening, date: '10/6', day: 12, phone: ['done', t('10/6 開通', '10/6 active')] };
const duns: Stage = { ...phone, date: '10/9', day: 15, duns: ['doing', t('10/9 申請 → 10/13 照会に回答', '10/9 requested → 10/13 replied to TSR')] };
const error: Stage = {
  ...duns,
  date: '10/17',
  day: 23,
  duns: ['done', t('10/16 発行', '10/16 issued')],
  apple: ['blocked', t('10/17 法人格のエラー', '10/17 legal entity error')],
  support: ['doing', t('10/17 メールで相談', '10/17 emailed')],
};
const resumed: Stage = {
  ...error,
  date: '10/26',
  day: 32,
  apple: ['doing', t('10/26 送信・処理中', '10/26 submitted, processing')],
  support: ['done', t('10/26 返信', '10/26 replied')],
};
const active: Stage = {
  ...resumed,
  date: '10/27',
  day: 33,
  apple: ['done', t('10/27 受理', '10/27 accepted')],
  member: ['done', t('10/27 有効化', '10/27 activated')],
};

const STAGES: Record<string, Stage> = { plan, filing, opening, phone, duns, error, resumed, active };

/** 4 つの準備の箱から D-U-N-S へ集まる線。準備が済んだ箱の線だけを後から重ねて濃くする */
function Merge({ done }: { done: boolean[] }): JSX.Element {
  const paths = done.map((lit, i) => ({ lit, d: `M${12.5 + i * 25} 0V99H50` }));
  return (
    <svg className={styles.merge} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {[...paths].sort((a, b) => Number(a.lit) - Number(b.lit)).map(({ lit, d }) => (
        <path key={d} d={d} data-lit={lit} />
      ))}
    </svg>
  );
}

export function EnrollmentTimeline({ step }: StoryFigureProps): JSX.Element {
  const s = STAGES[step ?? 'plan'] ?? plan;
  const prep = [s.filing, s.address, s.phone, s.site].map(([state]) => state === 'done');

  return (
    <Diagram label={t('組織登録までの進み具合', 'Progress toward organization enrollment')}>
      <figcaption className={styles.caption}>
        <strong>{s.date}</strong>{' '}
        {s.day === undefined
          ? t('方針を決めた日', 'Decided on the plan')
          : t(`開業届の提出から ${s.day} 日`, `${s.day} days after filing the business start notification`)}
      </figcaption>
      <div className={styles.prep}>
        <Box title={t('開業届', 'Filing')} cell={s.filing} />
        <Box title={t('住所', 'Address')} cell={s.address} />
        <Box title={t('電話番号', 'Phone')} cell={s.phone} />
        <Box title={<>{t('サイト・', 'Site, ')}<wbr />{t('メール', 'email')}</>} cell={s.site} />
      </div>
      <Merge done={prep} />
      <Arrow lit={prep.every(Boolean)} />
      <Box title={t('D-U-N-S 番号', 'D-U-N-S Number')} cell={s.duns} />
      <Arrow lit={s.duns[0] === 'done'} />
      <div className={styles.apply}>
        <Box title={t('Apple に申請', 'Apple enrollment')} cell={s.apple} />
        <Box title={t('サポート', 'Support')} cell={s.support} />
      </div>
      <Arrow lit={s.member[0] === 'done'} />
      <Box title={t('組織のメンバーシップ', 'Organization membership')} cell={s.member} />
    </Diagram>
  );
}

/* ---------- 番号・住所の出し先（ツリー） ---------- */

type Leaf = { label: string; note?: string; steps: string[]; children?: Leaf[] };

const DATA_FLOW: Leaf[] = [
  {
    label: t('自宅の住所・私用の番号', 'Home address, personal number'),
    steps: ['filing'],
    children: [
      {
        label: t('税務署（開業届）', 'Tax office filing'),
        note: t('一般に公開されない', 'not made public'),
        steps: ['filing'],
        children: [{ label: t('控えを他社に提出', 'Copy for other companies'), note: t('番号は黒塗り', 'number blacked out'), steps: ['filing'] }],
      },
    ],
  },
  {
    label: t('事業用の住所・番号・メール', 'Business address, number, email'),
    steps: ['rule', 'stripe', 'exposed'],
    children: [
      { label: 'D&B / TSR', note: t('第三者に提供される', 'provided to third parties'), steps: ['rule', 'exposed'] },
      { label: 'Apple Developer', steps: ['rule'] },
      { label: t('サイトの特商法表記', 'Legal disclosure on the site'), note: t('請求があれば開示', 'disclosed on request'), steps: ['rule', 'exposed'] },
      { label: t('Stripe など', 'Stripe, etc.'), note: t('顧客に表示され得る', 'may be shown to customers'), steps: ['stripe'] },
    ],
  },
];

function Tree({ nodes, step }: { nodes: Leaf[]; step: string }): JSX.Element {
  return (
    <ul className={styles.tree}>
      {nodes.map(({ label, note, steps, children }) => (
        <li key={label}>
          <span className={styles.leaf} data-lit={steps.includes(step)}>
            {label}
            {note && <span className={styles.comment}> # {note}</span>}
          </span>
          {children && <Tree nodes={children} step={step} />}
        </li>
      ))}
    </ul>
  );
}

export function ContactDataFlow({ step = 'rule' }: StoryFigureProps): JSX.Element {
  return (
    <Diagram label={t('住所・電話番号・メールの出し先', 'Where each address, phone number, and email goes')}>
      <Tree nodes={DATA_FLOW} step={step} />
    </Diagram>
  );
}

/* ---------- 申請のやり取り（シーケンス図） ---------- */

const DUNS_MESSAGES: Message[] = [
  { step: 'apply', from: 0, to: 1, label: t('10/9 屋号で申請', '10/9 request as trade name') },
  { step: 'inquiry', from: 1, to: 0, label: t('10/9 受付のメール', '10/9 acknowledgment email') },
  { step: 'inquiry', from: 2, to: 0, label: t('10/13 照会（6 点の確認と書類）', '10/13 6 questions + document') },
  { step: 'answer', from: 0, to: 2, label: t('10/13 回答 + 開業届の控え', '10/13 reply + copy of filing') },
  { step: 'issued', from: 1, to: 1, label: t('10/16 番号を発行', '10/16 number issued') },
];

export function DunsSequence({ step }: StoryFigureProps): JSX.Element {
  return (
    <Sequence
      label={t('D-U-N-S 番号の申請から発行までのやり取り', 'Exchange from the D-U-N-S request to issuance')}
      actors={[t('自分', 'Me'), 'D&B', 'TSR']}
      messages={DUNS_MESSAGES}
      step={step}
    />
  );
}

const ENROLLMENT_MESSAGES: Message[] = [
  { step: 'form', from: 0, to: 1, label: t('10/17 屋号と D-U-N-S を入力', '10/17 trade name + D-U-N-S') },
  { step: 'error', from: 1, to: 0, label: t('10/17 法人格のエラー', '10/17 legal entity error'), error: true },
  { step: 'ask', from: 0, to: 2, label: t('10/17 個人事業主と伝えて相談', '10/17 explain sole proprietor') },
  { step: 'wait', from: 2, to: 2, label: t('9 日待つ', '9-day wait') },
  { step: 'reply', from: 2, to: 0, label: t('10/26 D&B の表記で入力を続ける', '10/26 continue, match D&B') },
  { step: 'submit', from: 0, to: 1, label: t('10/26 組織情報を送信', '10/26 submit org details') },
  { step: 'pay', from: 1, to: 0, label: t('10/27 受理のメール', '10/27 acceptance email') },
  { step: 'pay', from: 0, to: 1, label: t('10/27 契約に同意・支払い', '10/27 agree + pay') },
  { step: 'active', from: 1, to: 0, label: t('10/27 有効化', '10/27 activated') },
];

export function EnrollmentSequence({ step }: StoryFigureProps): JSX.Element {
  return (
    <Sequence
      label={t('Apple への申請から有効化までのやり取り', 'Exchange from the Apple enrollment to activation')}
      actors={[t('自分', 'Me'), 'Apple', t('サポート', 'Support')]}
      messages={ENROLLMENT_MESSAGES}
      step={step}
    />
  );
}
