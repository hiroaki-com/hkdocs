import type { Copy } from '.';

const copy: Copy = {
  title: 'Interlinear - iPhone 和 iPad 的 Safari 网页翻译，16 种语言双语对照阅读与朗读',
  description:
    '译文就在原文旁边。Interlinear 是 iPhone 和 iPad 上的 Safari 扩展，可翻译网页，并把译文放在原文旁边。支持 16 种语言任意组合，提供四种显示方式，还能朗读原文。翻译只在设备上进行，网页正文不会发送出去。',
  badge: '从 App Store 下载',
  nav: { views: '显示方式', pricing: '价格', support: '支持', lang: '语言' },
  headline: ['译文就在', '原文旁边。'],
  tagline: ['16 种语言任意组合，', '只在设备上翻译'],
  what: 'iPhone 和 iPad 的 Safari 扩展',
  free: '免费下载 · 提供 App 内购买',
  video: { open: '观看视频', note: '50 秒 · 无声 · 英文', label: 'Interlinear 介绍视频', close: '关闭' },
  qr: { alt: 'App Store 中 Interlinear 页面的二维码', text: ['用 iPhone 或 iPad 的相机扫描，', '即可打开 App Store'] },
  views: {
    title: '四种阅读方式。',
    text: ['保留原文，', '译文就放在旁边。'],
    label: '四种显示方式的示例',
    alt: (view, pair) => `在 iPhone 的 Safari 中，从菜单选择“${view}”后翻译网页的画面（${pair}）`,
    items: [
      { name: '行间', desc: '每行下方是该行的译文', pair: '英语 → 简体中文' },
      { name: '单词', desc: '单词上方显示小字译文', pair: '日语 → 简体中文' },
      { name: '段落', desc: '每段之后显示译文', pair: '西班牙语 → 简体中文' },
      { name: '全文', desc: '赶时间？只看译文', pair: '法语 → 简体中文' },
    ],
  },
  voice: {
    title: '听原文朗读。',
    text: '选中原文，再点扬声器，即可用设备的语音朗读。正在朗读的单词会高亮显示。',
    alt: '朗读英语原文时，正在朗读的英语单词和对应的中文译文依次高亮显示的画面',
  },
  safe: {
    title: ['从设计上', '保护隐私。'],
    text: '翻译只在你的 iPhone 或 iPad 上进行。你阅读的网页正文和译文不会发送给开发者或任何人，也不会被保存。为改进 App，只会发送不识别个人身份的使用统计和崩溃报告。使用统计可随时关闭。',
    items: [
      { title: ['无需注册'], desc: ['不用创建账户，', '也不用登录'] },
      { title: ['没有广告'], desc: ['App 和扩展中', '都没有'] },
      { title: ['正文不外传'], desc: ['翻译全部', '在设备上完成'] },
      { title: ['翻译不用', '生成式 AI'], desc: ['使用 Apple', '内置的翻译功能'] },
    ],
  },
  pricing: {
    title: '价格',
    plans: [
      { name: '免费', terms: ['前 7 天不限页数', '之后每天 1 页'] },
      { name: 'Pro 按月', terms: ['页数不限', '每月自动续期'] },
      { name: 'Pro 按年', terms: ['页数不限', '每年自动续期'] },
      { name: 'Pro 永久', terms: ['页数不限', '一次性付款'] },
    ],
    maker: ['Interlinear 由', '一位日本的独立开发者制作。', '没有广告，', '靠 Pro 的收入持续开发。'],
    terms: [
      '免费的 7 天从首次翻译网页时算起。除非你选择方案，否则不会扣款。',
      '所有方案的显示方式和操作都相同。Pro 不限页数，还可以选择金框图标。',
      '按月和按年方案会自动续期，直到你取消。如需取消，请在 iPhone 或 iPad 上打开“设置”，轻点你的姓名，再轻点“订阅”。购买永久方案不会自动取消已有的订阅。',
      '价格因国家或地区而异。购买前请查看 App Store 上显示的价格。',
    ],
  },
  footer: {
    requires: '适用于 iPhone（iOS 26.4 或更高版本）和 iPad（iPadOS 26.4 或更高版本）的 Safari',
    label: '相关页面',
    privacy: '隐私政策（英文）',
    history: '版本历史',
    notes: [
      '支持的语言：英语、日语、韩语、中文（简体）、中文（繁体）、西班牙语、葡萄牙语（巴西）、法语、德语、意大利语、俄语、土耳其语、波兰语、越南语、印度尼西亚语、泰语。“单词”显示方式仅适用于部分语言组合。本 App 未在中国大陆提供。',
      '画面中的文章是为本页面撰写的示例，译文是 Interlinear 的实际翻译结果。译文后面的浅黄色和朗读画面中的颜色是为了便于查看而添加的。',
      'Apple、iPhone、iPad、Safari 和 App Store 是 Apple Inc. 的商标。',
    ],
  },
};
export default copy;
