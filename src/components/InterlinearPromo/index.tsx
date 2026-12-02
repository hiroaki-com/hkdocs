import React, { useEffect, useState } from 'react';
import type { JSX } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from '../YakubunPromo/styles.module.css';

// Interlinear は iPhone・iPad のアプリなので、Mac には QR と App Store バッジ、iPhone・iPad にはバッジだけで案内する
type Campaign =
  | 'key-repeat'
  | 'wallpaper'
  | 'ollama-server'
  | 'colab-github'
  | 'private-chat'
  | 'captive-portal'
  | 'disk-space';
type Device = 'mac' | 'ios';

const DISMISS_KEY = 'interlinear-promo-dismissed-at';
const DISMISS_DAYS = 14;

// 中国本土を除く全地域で配信しているので、国コードを付けず利用者の国のストアへ飛ばす
const appStoreUrl = (ct: string) =>
  `https://apps.apple.com/app/apple-store/id6840257113?pt=129688386&mt=8&ct=${ct}`;

// iPadOS の Safari は既定で Macintosh の UA を名乗るため、タッチ点数で Mac と iPad を見分ける
function detectDevice(): Device | null {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua)) return 'ios';
  if (!/Macintosh/.test(ua)) return null;
  return navigator.maxTouchPoints > 1 ? 'ios' : 'mac';
}

function isDismissed(): boolean {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY));
    return at > 0 && Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

export default function InterlinearPromo({ campaign }: { campaign: Campaign }): JSX.Element | null {
  const qrSrc = useBaseUrl(`/img/interlinear-qr-${campaign}.svg`);
  const badgeSrc = useBaseUrl('/img/app-store-badge-en.svg');
  const iconSrc = useBaseUrl('/img/interlinear-app-icon.png');
  const [device, setDevice] = useState<Device | null>(null);

  useEffect(() => {
    if (!isDismissed()) setDevice(detectDevice());
  }, []);

  if (!device) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // 保存できなくても、このページ内では閉じる
    }
    setDevice(null);
  };

  return (
    <aside className={styles.card} aria-label="About the Interlinear app">
      <div className={styles.copy}>
        <div className={styles.app}>
          <img className={styles.icon} src={iconSrc} alt="" width={40} height={40} />
          <div className={styles.appText}>
            <span className={styles.appName}>Interlinear</span>
            <span className={styles.appMeta}>Safari extension for iPhone and iPad</span>
          </div>
        </div>
        <strong className={styles.title}>The original and its translation, together.</strong>
        <span className={styles.desc}>
          Private, multilingual translation with Apple&apos;s built-in technology. The text you read never leaves your device.
        </span>
        <a
          className={styles.badge}
          href={appStoreUrl(`hkdocs-interlinear-${campaign}${device === 'ios' ? '-ios' : ''}`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={badgeSrc} alt="Download on the App Store" height={40} />
        </a>
      </div>
      {device === 'mac' && (
        <img className={styles.qr} src={qrSrc} alt="QR code for Interlinear on the App Store" width={84} height={84} />
      )}
      <button type="button" className={styles.close} onClick={dismiss} aria-label="Close">
        ×
      </button>
    </aside>
  );
}
