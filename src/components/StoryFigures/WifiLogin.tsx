import React from 'react';
import type { JSX } from 'react';
import { Arrow, Box, Diagram, t } from './diagram';
import type { Cell } from './diagram';
import type { StoryFigureProps } from '@site/src/components/ScrollStory';
import styles from './WifiLogin.module.css';

type Stage = { match: Cell; login: Cell; internet: Cell };

const OFFLINE: Cell = ['todo', t('使えない', 'offline')];

const STAGES: Record<string, Stage> = {
  portal: {
    match: ['done', t('照合済み', 'checked')],
    login: ['doing', t('利用規約への同意・ログイン', 'agree to the terms or log in')],
    internet: ['todo', t('認証が済むまで使えない', 'offline until you authenticate')],
  },
  problem: {
    match: ['doing', t('照合中', 'checking')],
    login: ['blocked', t('表示されない・時間がかかる', 'does not appear, or takes too long')],
    internet: OFFLINE,
  },
  lookup: {
    match: ['blocked', t('数十個以上の照合で負荷がかかる', 'dozens of entries create a load')],
    login: ['blocked', t('呼び出しがタイムアウト', 'request times out')],
    internet: OFFLINE,
  },
  duplicate: {
    match: ['blocked', t('どれに接続すべきか判断できない', 'cannot tell which one to use')],
    login: ['blocked', t('認証に失敗', 'authentication fails')],
    internet: OFFLINE,
  },
  tidy: {
    match: ['done', t('履歴を整理して遅延と混乱を防ぐ', 'tidied up: no delay or confusion')],
    login: ['done', t('スムーズに表示', 'appears smoothly')],
    internet: ['done', t('接続', 'online')],
  },
};

type Network = { ssid: string; similar?: boolean; removed?: boolean };

/** 名前は本文に出てくる例。similar は同じ施設の似た名前、removed は整理で消す対象 */
const NETWORKS: Network[] = [
  { ssid: 'Home_Network' },
  { ssid: 'Shop-Free-WiFi', similar: true },
  { ssid: 'Company_WiFi' },
  { ssid: 'Shop-Free-Wi-Fi_Guest', similar: true, removed: true },
  { ssid: 'hotel-guest-room-xxx', removed: true },
  { ssid: 'Shop_WiFi_2.4G', similar: true, removed: true },
  { ssid: 'airport-free-wifi-ab', removed: true },
  { ssid: t('… ほか数十個', '… dozens more'), removed: true },
];

function networkState(step: string, { similar, removed }: Network): string | undefined {
  if (step === 'lookup') return 'checking';
  if (step === 'duplicate') return similar ? 'conflict' : undefined;
  if (step === 'tidy') return removed ? 'removed' : 'kept';
  return undefined;
}

/** 公衆 WiFi につないでから認証画面が出るまでの流れと、保存済みの接続履歴の状態 */
export default function WifiLoginFigure({ step = 'portal' }: StoryFigureProps): JSX.Element {
  const s = STAGES[step] ?? STAGES.portal;

  return (
    <Diagram label={t('公衆 WiFi の接続から認証画面が出るまで', 'From joining public WiFi to the login page')}>
      <Box title={t('公衆 WiFi に接続', 'Join public WiFi')} cell={['done', t('接続を開始', 'connection started')]} />
      <Arrow lit />
      <Box title={t('保存済みの接続履歴と照合', 'Check saved networks')} cell={s.match} />
      <ul className={styles.networks}>
        {NETWORKS.map((network) => (
          <li key={network.ssid} data-network={networkState(step, network)}>
            {network.ssid}
          </li>
        ))}
      </ul>
      <Arrow lit={s.match[0] === 'done'} />
      <Box title={t('認証画面を表示', 'Show the login page')} cell={s.login} />
      <Arrow lit={s.login[0] === 'done'} />
      <Box title={t('インターネット', 'Internet')} cell={s.internet} />
    </Diagram>
  );
}
