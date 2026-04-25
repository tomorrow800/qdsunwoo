import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail, Globe, MapPin, Package, ShieldCheck, Factory, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from './constants';
import Home from './pages/Home';
import Products from './pages/Products';
import Production from './pages/Production';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'ホーム', path: '/' },
    { name: '製品', path: '/products' },
    { name: '製造ライン', path: '/production' },
    { name: 'お問い合わせ', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex flex-col">
              <span className="text-lg md:text-xl font-bold text-brand-blue tracking-tight">
                青島成友金属<span className="text-gray-900">Japan</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-medium -mt-1">
                Qingdao Sungwoo Metal Japan
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-brand-blue ${
                  location.pathname === item.path ? 'text-brand-blue' : 'text-gray-600'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-brand-blue"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-gray-100"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-brand-blue"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-gray-900 text-white py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="text-2xl font-bold tracking-normal">
            青島成友金属<span className="text-blue-400">Japan</span>
          </Link>
          <p className="mt-4 text-gray-400 max-w-sm">
            私たちは、高品質なホイールバランスウェイトの提供を通じて、
            安全で快適なモビリティ社会の実現に貢献します。
          </p>
          <div className="mt-6 flex space-x-4">
            <a href={COMPANY_INFO.hqUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white flex items-center gap-2 text-sm">
              <Globe size={16} /> 本社サイト (中国)
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300">日本支社情報</h3>
          <ul className="mt-4 space-y-4 text-sm text-gray-400">
            <li className="flex gap-2">
              <MapPin size={16} className="shrink-0 text-blue-400" />
              {COMPANY_INFO.japanOffice.address}
            </li>
            <li className="flex gap-2 font-mono">
              <Phone size={16} className="shrink-0 text-blue-400" />
              {COMPANY_INFO.japanOffice.phone}
            </li>
            <li className="flex gap-2">
              <Mail size={16} className="shrink-0 text-blue-400" />
              {COMPANY_INFO.japanOffice.email}
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300">メニュー</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-white transition-colors">ホーム</Link></li>
            <li><Link to="/products" className="hover:text-white transition-colors">製品</Link></li>
            <li><Link to="/production" className="hover:text-white transition-colors">製造ライン</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">お問い合わせ</Link></li>
            <li><Link to="/admin" className="hover:text-white transition-colors opacity-50">管理者専用</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Qingdao Sungwoo Metal Japan. All rights reserved.
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/production" element={<Production />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
