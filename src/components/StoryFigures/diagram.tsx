import React from 'react';
import type { CSSProperties, JSX, ReactNode } from 'react';
import i18n from '@generated/i18n';
import type { StoryFigureProps } from '@site/src/components/ScrollStory';
import styles from './diagram.module.css';

/** 図の文言は記事ごとに固有で短いので、訳語を code.json に分けず日英を並べて置く */
export const t = (ja: string, en: string): string => (i18n.currentLocale === 'en' ? en : ja);

export type State = 'todo' | 'doing' | 'done' | 'blocked';
export type Cell = [state: State, note: string];

const MARK: Record<State, string> = { todo: '[ ]', doing: '[~]', done: '[x]', blocked: '[!]' };

/** 図の枠。文字と色の変数（--ink / --muted / --rule / --accent / --error）を中の部品に渡す */
export function Diagram({ label, children }: { label: string; children: ReactNode }): JSX.Element {
  return (
    <figure className={styles.figure} aria-label={label}>
      {children}
    </figure>
  );
}

export function Box({ title, cell: [state, note] }: { title: ReactNode; cell: Cell }): JSX.Element {
  return (
    <div className={styles.box} data-state={state}>
      <span>
        {MARK[state]} {title}
      </span>
      <span className={styles.note}>{note}</span>
    </div>
  );
}

export function Arrow({ lit }: { lit: boolean }): JSX.Element {
  return <div className={styles.arrow} data-lit={lit} aria-hidden="true" />;
}

/** from と to が同じものは、その相手の線の上に置く注記になる */
export type Message = { step: string; from: number; to: number; label: string; error?: boolean };

export function Sequence({
  label,
  actors,
  messages,
  step = messages[0].step,
}: StoryFigureProps & { label: string; actors: string[]; messages: Message[] }): JSX.Element {
  const order = [...new Set(messages.map((m) => m.step))];
  const now = order.indexOf(step);

  return (
    <Diagram label={label}>
      <div className={styles.sequence} style={{ '--actors': actors.length } as CSSProperties}>
        <div className={styles.actors}>
          {actors.map((actor) => (
            <span key={actor}>{actor}</span>
          ))}
        </div>
        <div className={styles.messages}>
          {actors.map((actor, i) => (
            <i key={actor} className={styles.lifeline} style={{ '--at': i } as CSSProperties} />
          ))}
          {messages.map((m) => {
            const at = order.indexOf(m.step);
            return (
              <div
                key={m.label}
                className={styles.message}
                data-phase={at < now ? 'past' : at === now ? 'now' : 'next'}
                data-kind={m.from === m.to ? 'note' : m.from < m.to ? 'right' : 'left'}
                data-error={m.error}
                style={
                  {
                    '--start': Math.min(m.from, m.to),
                    '--span': Math.abs(m.to - m.from),
                  } as CSSProperties
                }
              >
                <span className={styles.label}>{m.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Diagram>
  );
}

/** removed は取り消し線。note は # 付きの補足として続ける */
export type Line = { text: string; note?: string; state?: 'now' | 'done' | 'error' | 'removed' };

/** コードやコマンド出力のように、等幅の行を並べて行ごとに状態を付ける */
export function Lines({ lines }: { lines: Line[] }): JSX.Element {
  return (
    <div className={styles.lines}>
      {lines.map(({ text, note, state }, i) => (
        <div key={i} className={styles.line} data-line={state}>
          <span>{text}</span>
          {note && ` # ${note}`}
        </div>
      ))}
    </div>
  );
}
