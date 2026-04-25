import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const ADHESIVE_PRODUCTS = [
  {
    id: 1,
    name: "FEバランスウェイト (5g刻み)",
    description: "標準的なスチール製貼り付けウェイト。強力な日本製テープを使用し、優れた保持力を発揮します。",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    specs: ["材質: スチール", "表面: 亜鉛メッキ", "重量: 5g x 12"]
  },
  {
    id: 2,
    name: "FEバランスウェイト (10g刻み)",
    description: "大型車やSUVに最適な10g単位のウェイト。厚みを抑えた設計でブレーキキャリパーとの干渉を防ぎます。",
    image: "https://images.unsplash.com/photo-1486739907621-30f3323ef454?q=80&w=1000&auto=format&fit=crop",
    specs: ["材質: スチール", "表面: シルバー塗装", "重量: 10g x 6"]
  },
  {
    id: 3,
    name: "ブラックコーティングウェイト",
    description: "黒塗りホイールに最適なブラック塗装モデル。耐食性に優れ、長期間の色褪せを防ぎます。",
    image: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?q=80&w=1000&auto=format&fit=crop",
    specs: ["材質: スチール", "表面: ブラック電着塗装", "重量: 5g / 10g"]
  },
  {
    id: 4,
    name: "プレミアム・ロールウェイト",
    description: "必要な分だけカットして使用できるロールタイプ。在庫管理の効率化と廃棄ロスの削減に貢献します。",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
    specs: ["材質: スチール", "長さ: 5kg / 10kg ロール", "テープ: 高耐熱仕様"]
  }
];

const CLIP_ON_PRODUCTS = [
  {
    id: 1,
    name: "アルミホイール用 (Type A)",
    description: "一般的なアルミホイールのリム形状に適合する打ち込みウェイト。高い保持力とフィッティング性を両立。",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop",
    specs: ["材質: 亜鉛ダイカスト", "適合: アルミホイール", "重量: 5g - 60g"]
  },
  {
    id: 2,
    name: "スチールホイール用 (Type S)",
    description: "スチールホイール専用設計。過酷な使用環境下でも変形しにくい強固なクリップを採用しています。",
    image: "https://images.unsplash.com/photo-1555212697-194d092e3b8f?q=80&w=1000&auto=format&fit=crop",
    specs: ["材質: スチール", "適合: スチールホイール", "重量: 5g - 50g"]
  },
  {
    id: 3,
    name: "欧州車用プレミアムウェイト",
    description: "欧州車特有の厚いリム形状に、ジャストフィット。ブレーキダストに強い特殊コーティング済み。",
    image: "https://images.unsplash.com/photo-1517420704952-d9f39e99b43b?q=80&w=1000&auto=format&fit=crop",
    specs: ["材質: 亜鉛", "適合: 外車用アルミ", "重量: 5g - 40g"]
  },
  {
    id: 4,
    name: "大型商用車用ウェイト",
    description: "トラックやバスなどの大型商用車向け。極太のリムフランジにも確実に固定できる強化設計。",
    image: "https://images.unsplash.com/photo-1541443131876-44b03de101c5?q=80&w=1000&auto=format&fit=crop",
    specs: ["材質: スチール", "適合: 商用車", "重量: 50g - 200g"]
  }
];

const Products = () => {
  const [selectedType, setSelectedType] = useState<'adhesive' | 'clip-on'>('adhesive');

  const products = selectedType === 'adhesive' ? ADHESIVE_PRODUCTS : CLIP_ON_PRODUCTS;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Products Hero Section */}
      <section className="relative h-[45vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop"
            alt="Automotive Production Line"
            className="w-full h-full object-cover brightness-[0.5] scale-110"
            referrerPolicy="no-referrer"
          />
          {/* Bright Blue-tinted overlay */}
          <div className="absolute inset-0 bg-blue-500/30 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-blue-900/40"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-blue-400 font-black tracking-[0.3em] uppercase text-sm mb-4"
          >
            Products
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white text-5xl md:text-6xl font-black tracking-tight"
          >
            製品ラインナップ
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-gray-200 text-lg md:text-xl font-medium max-w-2xl mx-auto"
          >
            高品質なホイールバランスウェイトを、ニーズに合わせて選択いただけます。
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* Tab Buttons */}
        <div className="flex justify-center gap-4 mb-16">
          <button
            onClick={() => setSelectedType('adhesive')}
            className={`px-8 py-3 rounded-lg font-bold transition-all shadow-md ${
              selectedType === 'adhesive'
                ? 'bg-brand-blue text-white ring-4 ring-blue-500/20'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            貼り付けタイプ
          </button>
          <button
            onClick={() => setSelectedType('clip-on')}
            className={`px-8 py-3 rounded-lg font-bold transition-all shadow-md ${
              selectedType === 'clip-on'
                ? 'bg-brand-blue text-white ring-4 ring-blue-500/20'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            打ち込みタイプ
          </button>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedType}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            {products.map((product) => (
              <div key={product.id} className="flex flex-col bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 group">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{product.name}</h3>
                  <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                    {product.description}
                  </p>
                  <div className="bg-gray-50 p-6 rounded-2xl">
                    <h4 className="text-sm font-bold text-brand-blue mb-3 uppercase tracking-wider">主な仕様</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {product.specs.map((spec, i) => (
                        <li key={i} className="text-sm text-gray-700 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-20 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-brand-blue transition-colors shadow-lg"
          >
            詳細仕様・お見積りについて問い合わせる
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Products;
