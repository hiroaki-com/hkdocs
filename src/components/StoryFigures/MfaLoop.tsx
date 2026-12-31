import React from 'react';
import type { JSX } from 'react';
import type { StoryFigureProps } from '@site/src/components/ScrollStory';
import { Arrow, Box, Diagram, t } from './diagram';
import type { Cell } from './diagram';
import styles from './MfaLoop.module.css';

const WAITING: Cell = ['todo', '—'];
const NEEDS_MFA: Cell = ['blocked', t('MFA の設定が必要', 'MFA setup required')];
const NEEDS_IDENTITY: Cell = ['blocked', t('本人確認が必要', 'identity verification required')];
const NEEDS_CODE: Cell = ['blocked', t('確認コードが必要', 'verification code required')];
const NO_CODE: Cell = ['blocked', t('登録情報が未登録か古く、届かない', 'recovery info missing or outdated')];
const DENIED: Cell = ['blocked', "We couldn't verify it's you"];

/** コンソール、MFA の設定、本人確認、確認コード、登録情報の更新の順 */
const STAGES: Record<string, [Cell, Cell, Cell, Cell, Cell]> = {
  login: [['doing', t('MFA 義務化の警告', 'mandatory MFA warning')], WAITING, WAITING, WAITING, WAITING],
  mfa: [NEEDS_MFA, ['doing', t('設定へ進む', 'start the setup')], WAITING, WAITING, WAITING],
  identity: [NEEDS_MFA, NEEDS_IDENTITY, ['doing', t('Google が要求', 'requested by Google')], WAITING, WAITING],
  mismatch: [NEEDS_MFA, NEEDS_IDENTITY, NEEDS_CODE, NO_CODE, WAITING],
  denied: [NEEDS_MFA, NEEDS_IDENTITY, NEEDS_CODE, NO_CODE, DENIED],
  loop: [NEEDS_MFA, NEEDS_IDENTITY, NEEDS_CODE, NO_CODE, DENIED],
};

/** 認証設定を直すための認証が通らず、本人確認に戻り続ける */
export default function MfaLoop({ step = 'login' }: StoryFigureProps): JSX.Element {
  const [console, mfa, identity, code, update] = STAGES[step] ?? STAGES.login;
  const reached = (cell: Cell) => cell !== WAITING;
  return (
    <Diagram label={t('ログインできなくなるループ', 'The login deadlock')}>
      <Box title={t('コンソールに入る', 'Enter the console')} cell={console} />
      <Arrow lit={reached(mfa)} />
      <Box title={t('MFA を設定', 'Set up MFA')} cell={mfa} />
      <Arrow lit={reached(identity)} />
      <div className={styles.loop} data-lit={step === 'loop'}>
        <Box title={t('本人確認', 'Verify identity')} cell={identity} />
        <Arrow lit={reached(code)} />
        <Box title={t('確認コードを受け取る', 'Receive the code')} cell={code} />
        <Arrow lit={reached(update)} />
        <Box title={t('登録情報を更新', 'Update recovery info')} cell={update} />
      </div>
    </Diagram>
  );
}
