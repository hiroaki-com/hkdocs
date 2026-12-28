import type en from './en';

type En = typeof en;
type Plan = { name: string; price?: string; unit?: string; terms: string[] };
// 14 言語では、1 つの言語を複数の国で使うので、金額（price）を書かない
export type Copy = Omit<En, 'pricing'> & { pricing: Omit<En['pricing'], 'plans'> & { plans: Plan[] } };
