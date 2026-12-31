import React from 'react';
import type { JSX } from 'react';
import type { StoryFigureProps } from '@site/src/components/ScrollStory';
import { Sequence, t } from './diagram';
import type { Message } from './diagram';

const MESSAGES: Message[] = [
  { step: 'probe', from: 0, to: 1, label: 'ollama list' },
  { step: 'denied', from: 1, to: 0, label: 'not permitted', error: true },
  { step: 'escalated', from: 0, to: 2, label: t('権限を上げて再試行', 'retry with escalation') },
  { step: 'escalated', from: 0, to: 2, label: 'ollama serve' },
  { step: 'listening', from: 2, to: 0, label: t('127.0.0.1:11434 で待ち受け', 'listening on 127.0.0.1:11434') },
  { step: 'restart', from: 0, to: 2, label: t('モデル一覧を取得 → 停止', 'list models → stop') },
  { step: 'restart', from: 0, to: 2, label: t('文脈長 16384 で再起動を試行', 'try restart, context 16384') },
  { step: 'stopped', from: 0, to: 0, label: t('ユーザーが中断', 'user stops it') },
];

/** サンドボックスに拒否された Codex が、権限を上げて Ollama を起動するまで */
export default function CodexEscalation({ step }: StoryFigureProps): JSX.Element {
  return (
    <Sequence
      label={t('Codex が Ollama を起動するまでのやり取り', 'How Codex ended up starting Ollama')}
      actors={['Codex', t('サンドボックス', 'Sandbox'), 'Ollama']}
      messages={MESSAGES}
      step={step}
    />
  );
}
