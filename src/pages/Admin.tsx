import { useState } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, FileEdit, Settings, Image as ImageIcon, Save, LogOut } from 'lucide-react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState<'content' | 'images' | 'settings'>('content');
  const [content, setContent] = useState({
    title: '青島成友金属Japan',
    slogan: 'World-Class Quality, Local Expert Support.',
    address: '東京都港区（仮の住所：実際のお問い合わせ先を入力してください）',
  });

  return (
    <div className="min-h-[80vh] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-10 px-2">
          <LayoutDashboard className="text-blue-400" />
          <span className="font-bold tracking-tight">Admin Console</span>
        </div>
        
        <button
          onClick={() => setActiveTab('content')}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
            activeTab === 'content' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800'
          }`}
        >
          <FileEdit size={18} /> テキスト編集
        </button>
        <button
          onClick={() => setActiveTab('images')}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
            activeTab === 'images' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800'
          }`}
        >
          <ImageIcon size={18} /> メディア管理
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
            activeTab === 'settings' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800'
          }`}
        >
          <Settings size={18} /> システム設定
        </button>

        <div className="mt-auto">
          <button className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-950/20 w-full rounded-lg text-sm transition-colors">
            <LogOut size={18} /> ログアウト
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-1 p-10 bg-gray-50">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {activeTab === 'content' ? 'テキスト情報の編集' : activeTab === 'images' ? '画像・メディア' : '基本設定'}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              ウェブサイトの表示情報をリアルタイムで更新します。
            </p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Save size={18} /> 全て保存
          </button>
        </header>

        {activeTab === 'content' && (
          <div className="max-w-3xl space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
              <h2 className="font-bold mb-6 text-gray-700 flex items-center gap-2">
                <div className="w-1 h-4 bg-brand-blue rounded-full"></div>
                メインヒーローセクション
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">サイト名</label>
                  <input
                    type="text"
                    value={content.title}
                    onChange={(e) => setContent({ ...content, title: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">スローガン</label>
                  <input
                    type="text"
                    value={content.slogan}
                    onChange={(e) => setContent({ ...content, slogan: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
              <h2 className="font-bold mb-6 text-gray-700 flex items-center gap-2">
                <div className="w-1 h-4 bg-brand-blue rounded-full"></div>
                日本支社連絡先
              </h2>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">支社住所</label>
                <textarea
                  rows={3}
                  value={content.address}
                  onChange={(e) => setContent({ ...content, address: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"
                ></textarea>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'images' && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 aspect-video">
                <img
                  src={`https://picsum.photos/seed/${i + 20}/800/450`}
                  alt="Asset"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="p-2 bg-white rounded-lg text-gray-900 hover:bg-gray-100 transition-colors">
                    <FileEdit size={16} />
                  </button>
                </div>
              </div>
            ))}
            <button className="border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-blue-400 hover:text-blue-500 transition-all bg-white aspect-video">
              <ImageIcon size={32} />
              <span className="text-sm font-bold">新規追加</span>
            </button>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="p-20 text-center text-gray-400">
            <Settings size={64} className="mx-auto mb-4 opacity-20" />
            <p>支社の詳細設定とSEOパラメーターを構成します。</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
