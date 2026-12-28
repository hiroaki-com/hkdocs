import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - iPhone 與 iPad 的 Safari 網頁翻譯，16 種語言雙語對照閱讀與朗讀',
  description:
    '譯文就在原文旁邊。Interlinear 是 iPhone 與 iPad 上的 Safari 延伸功能，可翻譯網頁，並把譯文放在原文旁邊。支援 16 種語言任意組合，提供四種顯示方式，還能朗讀原文。翻譯只在裝置上進行，網頁內文不會傳送出去。',
  badge: '從 App Store 下載',
  nav: { views: '顯示方式', pricing: '價格', support: '支援', lang: '語言' },
  headline: ['譯文就在', '原文旁邊。'],
  tagline: ['16 種語言任意組合，', '只在裝置上翻譯'],
  what: 'iPhone 與 iPad 的 Safari 延伸功能',
  free: '免費下載 · 提供 App 內購買',
  video: { open: '觀看影片', note: '50 秒 · 無聲 · 英文', label: 'Interlinear 介紹影片', close: '關閉' },
  qr: { alt: 'App Store 中 Interlinear 頁面的 QR 碼', text: ['用 iPhone 或 iPad 的相機掃描，', '即可打開 App Store'] },
  views: {
    title: '四種閱讀方式。',
    text: ['保留原文，', '譯文就放在旁邊。'],
    label: '四種顯示方式的範例',
    alt: (view, pair) => `在 iPhone 的 Safari 中，從選單選擇「${view}」後翻譯網頁的畫面（${pair}）`,
    items: [
      { name: '行間', desc: '每行下方是該行的譯文', pair: '韓文 → 繁體中文' },
      { name: '單詞', desc: '單字上方顯示小字譯文', pair: '英文 → 繁體中文' },
      { name: '段落', desc: '每段之後顯示譯文', pair: '西班牙文 → 繁體中文' },
      { name: '全文', desc: '趕時間？只看譯文', pair: '法文 → 繁體中文' },
    ],
  },
  voice: {
    title: '聽原文朗讀。',
    text: '選取原文，再點一下喇叭，即可用裝置的語音朗讀。正在朗讀的單字會標示顏色。',
    alt: '朗讀英文原文時，正在朗讀的英文單字與對應的中文譯文依序標示顏色的畫面',
  },
  safe: {
    title: ['從設計上', '保護隱私。'],
    text: '翻譯只在你的 iPhone 或 iPad 上進行。你閱讀的網頁內文與譯文不會傳送給開發者或任何人，也不會被儲存。為了改善 App，只會傳送無法識別個人身分的使用統計與當機報告。使用統計可隨時關閉。',
    items: [
      { title: ['無需註冊'], desc: ['不用建立帳號，', '也不用登入'] },
      { title: ['沒有廣告'], desc: ['App 與延伸功能中', '都沒有'] },
      { title: ['內文不外傳'], desc: ['翻譯全部', '在裝置上完成'] },
      { title: ['翻譯不用', '生成式 AI'], desc: ['使用 Apple', '內建的翻譯功能'] },
    ],
  },
  pricing: {
    title: '價格',
    plans: [
      { name: '免費', terms: ['前 7 天不限頁數', '之後每天 1 頁'] },
      { name: 'Pro 按月', terms: ['頁數不限', '每月自動續訂'] },
      { name: 'Pro 按年', terms: ['頁數不限', '每年自動續訂'] },
      { name: 'Pro 永久', terms: ['頁數不限', '一次性付款'] },
    ],
    maker: ['Interlinear 由', '一位日本的獨立開發者製作。', '沒有廣告，', '靠 Pro 的收入持續開發。'],
    terms: [
      '免費的 7 天從首次翻譯網頁時算起。除非你選擇方案，否則不會扣款。',
      '所有方案的顯示方式與操作都相同。Pro 不限頁數，還可以選擇金框圖像。',
      '按月和按年方案會自動續訂，直到你取消。如需取消，請在 iPhone 或 iPad 上打開「設定」，點一下你的姓名，再點一下「訂閱項目」。購買永久方案不會自動取消已有的訂閱。',
      '價格因國家或地區而異。購買前請查看 App Store 上顯示的價格。',
    ],
  },
  footer: {
    requires: '適用於 iPhone（iOS 26.4 或以上版本）與 iPad（iPadOS 26.4 或以上版本）的 Safari',
    label: '相關頁面',
    privacy: '隱私權政策（英文）',
    history: '版本記錄',
    notes: [
      '支援的語言：英文、日文、韓文、中文（簡體）、中文（繁體）、西班牙文、葡萄牙文（巴西）、法文、德文、義大利文、俄文、土耳其文、波蘭文、越南文、印尼文、泰文。「單詞」顯示方式僅適用於部分語言組合。本 App 未在中國大陸提供。',
      '畫面中的文章是為本頁面撰寫的範例，譯文是 Interlinear 的實際翻譯結果。譯文後面的淺黃色與朗讀畫面中的顏色是為了便於查看而加上的。',
      'Apple、iPhone、iPad、Safari 與 App Store 是 Apple Inc. 的商標。',
    ],
  },
};
export default copy;
