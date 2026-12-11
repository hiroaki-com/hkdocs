import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

type Gtag = (command: 'event', eventName: string, params: Record<string, string>) => void;

// 拡張計測の click は GA4 の「コードなしで作成」で元イベントにできないため、App Store へのクリックだけを専用イベントで送りキーイベントにする
if (ExecutionEnvironment.canUseDOM) {
  document.addEventListener(
    'click',
    (event) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href*="apps.apple.com"]');
      const gtag = (window as Window & { gtag?: Gtag }).gtag;
      if (!link || typeof gtag !== 'function') return;
      gtag('event', 'app_store_click', { link_url: link.href });
    },
    true,
  );
}
