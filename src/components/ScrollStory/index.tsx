import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ComponentType, JSX, ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { translate } from '@docusaurus/Translate';
import styles from './styles.module.css';

/** 図は現在の段階の id だけを受け取る。スクロール前（SSR・JS 無効時を含む）は undefined */
export type StoryFigureProps = { step?: string };

// styles.module.css の 1 カラム切り替えと同じ幅（Docusaurus のモバイル表示の境目）
const NARROW_QUERY = '(max-width: 996px)';
const READING_LINE = 0.45;

const ActiveStepContext = createContext<string | undefined>(undefined);

/** 本文のスクロール位置に合わせて、固定表示した図の段階を切り替える */
export default function ScrollStory({
  title,
  Figure,
  children,
}: {
  /** 図の上に出す、対応する節の見出し */
  title: string;
  Figure: ComponentType<StoryFigureProps>;
  children: ReactNode;
}): JSX.Element {
  const figureRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string>();
  const [hidden, setHidden] = useState(false);

  const toggle = () => {
    const next = !hidden;
    // 図の有無で本文の幅と高さが変わるので、読んでいた段階（戻すときは図の位置）が画面上で動かないように補正する
    const anchor =
      (next && stepsRef.current?.querySelector('[data-active="true"]')) || storyRef.current;
    const before = anchor?.getBoundingClientRect().top ?? 0;
    flushSync(() => setHidden(next));
    const moved = (anchor?.getBoundingClientRect().top ?? 0) - before;
    window.scrollBy({ top: moved, behavior: 'instant' });
  };

  useEffect(() => {
    if (hidden) return undefined;
    const narrow = window.matchMedia(NARROW_QUERY);

    // 画面上の「読んでいる位置」に線を引き、その線がかかる段階を選ぶ
    const readingLine = () => {
      if (!narrow.matches) return window.innerHeight * READING_LINE;
      // 狭い画面では図の下に残る領域を基準にする。本文が図のすぐ下から始まるので、最初から線を下げると
      // 短い先頭の段階が図の固定前に過ぎてしまう。図の下に隠れた分だけ、線を図の下端から下げていく
      const top = figureRef.current?.getBoundingClientRect().bottom ?? 0;
      const covered = top - (stepsRef.current?.getBoundingClientRect().top ?? 0);
      return top + Math.max(0, Math.min(covered, (window.innerHeight - top) * READING_LINE));
    };

    const update = () => {
      const steps = Array.from(
        stepsRef.current?.querySelectorAll<HTMLElement>('[data-story-step]') ?? [],
      );
      const line = readingLine();
      const current =
        steps.find((el) => el.getBoundingClientRect().bottom > line) ?? steps[steps.length - 1];
      setActive(current?.dataset.storyStep);
      stepsRef.current?.style.setProperty(
        '--figure-height',
        `${figureRef.current?.offsetHeight ?? 0}px`,
      );
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [hidden]);

  return (
    <div className={styles.story} data-figure={hidden ? 'hidden' : 'shown'} ref={storyRef}>
      <div className={styles.figure} ref={figureRef}>
        <div className={styles.header}>
          <span>{title}</span>
          <button
            type="button"
            className={styles.toggle}
            onClick={toggle}
            aria-label={
              hidden
                ? translate({ id: 'scrollStory.show', message: '図を表示' })
                : translate({ id: 'scrollStory.hide', message: '図を閉じる' })
            }
          >
            {hidden ? '[+]' : '×'}
          </button>
        </div>
        {!hidden && <Figure step={active} />}
      </div>
      <div className={styles.steps} ref={stepsRef}>
        <ActiveStepContext.Provider value={active}>{children}</ActiveStepContext.Provider>
      </div>
    </div>
  );
}

export function ScrollStep({ id, children }: { id: string; children: ReactNode }): JSX.Element {
  const active = useContext(ActiveStepContext);
  return (
    <section
      className={styles.step}
      data-story-step={id}
      data-active={active === id}
    >
      {children}
    </section>
  );
}
