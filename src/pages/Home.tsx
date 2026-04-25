import { motion } from 'motion/react';
import { ShieldCheck, Target, Globe, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../constants';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2000&auto=format&fit=crop"
            alt="Modern Blue Sustainable Vehicle"
            className="w-full h-full object-cover brightness-[0.75] scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/10 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl"
          >
            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
              青島成友金属<br />
              <span className="text-blue-500">Japan</span>
            </h1>
            <div className="mt-6 w-20 h-1.5 bg-blue-600 rounded-full"></div>
            <p className="mt-8 text-lg md:text-2xl text-gray-200 font-medium leading-relaxed max-w-2xl">
              高品質、高信頼。<br />
              ホイールバランスウェイトのグローバルリーダー。
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary px-8 py-4 text-lg font-bold shadow-xl shadow-blue-500/20">
                主な製品を見る
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 text-lg border-2 border-white/20 text-white rounded-md font-bold hover:bg-white hover:text-brand-blue transition-all"
              >
                お問い合わせ
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Intro Section */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-title">
                日本市場へのコミットメント
              </h2>
              <p className="section-subtitle">
                青島成友金属は、中国拠点の圧倒的な生産能力と、日本支社のきめ細やかなサポート体制を融合。
                自動車産業の中心地である日本のお客様へ、最高峰のパーツを安定供給します。
              </p>
              
              <div className="mt-12 space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                    <ShieldCheck className="text-brand-blue" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">品質保証 (QA)</h3>
                    <p className="text-gray-600 mt-1">IATF 16949認証取得。徹底した品質管理で「脱落ゼロ」を目指します。</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                    <Target className="text-brand-blue" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">迅速な供給体制</h3>
                    <p className="text-gray-600 mt-1">日本国内に在庫を確保し、ジャストインタイムでの納入が可能です。</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                    <Globe className="text-brand-blue" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">グローバルネットワーク</h3>
                    <p className="text-gray-600 mt-1">世界中のOEMメーカーとの取引実績を活かした技術提案を行います。</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop"
                alt="Factory Detail"
                className="rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-brand-blue p-8 rounded-2xl text-white shadow-xl hidden md:block">
                <div className="text-4xl font-bold">15,000+</div>
                <div className="text-sm opacity-80 mt-1">月間生産能力 (トン級)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Japan Office Info */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-3xl p-12 border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold mb-4">日本支社について</h2>
              <p className="text-gray-600">
                日本国内でのビジネス展開、技術的なお問い合わせ、製品のカスタマイズ依頼など、
                どんなことでもお気軽にご連絡ください。専任の担当者が対応いたします。
              </p>
              <div className="mt-8 flex flex-col gap-4">
                <div className="flex items-center gap-3 text-lg font-mono">
                  <img src="https://flagcdn.com/w20/jp.png" alt="Japan" className="w-5" />
                  {COMPANY_INFO.japanOffice.phone}
                </div>
                <div className="text-gray-500 text-sm">
                  営業時間: 09:00 - 18:00 (平日)
                </div>
              </div>
            </div>
            <Link to="/contact" className="btn-primary px-10 py-5 text-xl flex items-center gap-2 group">
              お問い合わせフォームへ
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
