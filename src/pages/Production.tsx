import { motion } from 'motion/react';

const Production = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Production Hero Section */}
      <section className="relative h-[45vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop"
            alt="Factory Production Line"
            className="w-full h-full object-cover brightness-[0.5] scale-110"
            referrerPolicy="no-referrer"
          />
          {/* Bright Blue-tinted overlay */}
          <div className="absolute inset-0 bg-blue-500/30 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-blue-900/40"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-blue-400 font-black tracking-[0.3em] uppercase text-sm mb-4"
          >
            Production Line
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white text-5xl md:text-6xl font-black tracking-tight"
          >
            製造ライン
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-gray-200 text-lg md:text-xl font-medium max-w-2xl mx-auto"
          >
            世界をリードする圧倒的な生産力と品質管理体制をご紹介します。
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Main Production Equipment Section */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-grow bg-gray-200"></div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">メイン生産設備</h2>
            <div className="h-px flex-grow bg-gray-200"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[...Array(8)].map((_, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-video bg-gray-100 overflow-hidden">
                  <img 
                    src={`https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop&sig=${i}`} 
                    alt={`設備 ${i + 1}`}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 bg-white flex-grow">
                  <p className="text-xs font-bold text-brand-blue mb-2 uppercase tracking-widest">Equipment {i + 1}</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">主要設備ユニット {i + 1}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">最新の自動化技術を導入した高精度な製造設備です。安定した品質と高い生産効率を誇ります。</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Main Inspection Equipment Section */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-grow bg-gray-200"></div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">主要検査装置</h2>
            <div className="h-px flex-grow bg-gray-200"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  <img 
                    src={`https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=400&auto=format&fit=crop&sig=${i + 10}`} 
                    alt={`検査装置 ${i + 1}`}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 bg-white flex-grow">
                  <p className="text-[10px] font-bold text-blue-500 mb-1 uppercase tracking-widest">Inspection {i + 1}</p>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">精密検査ユニット {i + 1}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">ミクロン単位の誤差も逃さない高度な検査システムにより、最高水準の品質を保証します。</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Production;
