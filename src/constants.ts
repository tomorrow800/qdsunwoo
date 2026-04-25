import { Product, ProductionProcess } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'fe-tape-1',
    name: 'Fe 貼付タイプ (5g*12)',
    category: 'Fe',
    description: '環境に配慮した鉄製バランスウェイト。強力な粘着テープを採用し、高速度走行でも脱落しません。',
    image: 'https://images.unsplash.com/photo-1597113366853-91b936c8413c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'pb-tape-1',
    name: 'Pb 貼付タイプ (5g/10g)',
    category: 'Pb',
    description: '柔軟性に優れた鉛製ウェイト。様々なリム形状に密着し、正確なバランス調整を可能にします。',
    image: 'https://images.unsplash.com/photo-1549463591-24c18d2bd32a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'zn-tape-1',
    name: 'Zn 貼付タイプ',
    category: 'Zn',
    description: '高品質な亜鉛合金を使用したバランスウェイト。耐食性に優れ、外観の美しさを長期にわたり維持します。',
    image: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?q=80&w=800&auto=format&fit=crop'
  }
];

export const PRODUCTION_PROCESSES: ProductionProcess[] = [
  {
    id: 'process-1',
    title: '自動鋳造ライン',
    description: '最新の自動ダイカストマシンにより、高精度かつ均一な品質の製品を大量生産します。',
    image: 'https://images.unsplash.com/photo-1565615833231-e8c91a39a012?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'process-2',
    title: '精密プレス加工',
    description: '高速プレス機と精密な金型を用いて、複雑な形状のクリップタイプウェイトを短時間で成形します。',
    image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'process-3',
    title: '高品質コーティング',
    description: '耐食性を高めるための静電塗装や粉体塗装を行い、厳しい環境下でも錆を防ぎます。',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop'
  }
];

export const COMPANY_INFO = {
  name: '青島成友金属Japan',
  hqUrl: 'http://www.qdsungwoo.cn/',
  japanOffice: {
    address: '東京都港区（仮の住所：実際のお問い合わせ先を入力してください）',
    phone: '03-xxxx-xxxx',
    email: 'info@sungwoo-japan.co.jp'
  },
  slogan: 'World-Class Quality, Local Expert Support.'
};
