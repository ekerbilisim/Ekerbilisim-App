import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Monitor, Smartphone, Cloud, Globe, Menu, X, ChevronRight } from 'lucide-react';
import tr from './locales/tr.json';
import en from './locales/en.json';
import de from './locales/de.json';

type Locale = typeof tr;

const translations: Record<string, Locale> = { tr, en, de };

export default function App() {
  const [lang, setLang] = useState('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Detect language from query parameter (sent from Android app)
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    
    // Fallback to browser language if no param
    const browserLang = navigator.language.split('-')[0];
    const initialLang = langParam || browserLang || 'en';
    
    if (translations[initialLang]) {
      setLang(initialLang);
    } else {
      setLang('en');
    }
    
    setIsLoaded(true);
  }, []);

  const t = translations[lang] || translations['en'];

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between shadow-sm flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-100">
            <span className="text-white font-bold text-xs">EB</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800 uppercase md:normal-case">Eker Bilişim</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full border border-slate-200">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-medium text-slate-600">System Locale: <span className="text-blue-600 uppercase">{lang}</span></span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">Services</a>
            <a href="#" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">Technology</a>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-md shadow-blue-100 hover:bg-blue-700 transition-all">
              {t.hero.cta}
            </button>
          </div>
        </div>

        <button className="md:hidden p-2 rounded-lg bg-slate-100 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto w-full">
        {/* Hero Section */}
        <div className="bg-white rounded-2xl p-6 md:p-10 border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col lg:flex-row items-center justify-between mb-8 overflow-hidden relative">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl text-center lg:text-left z-10"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
              {t.hero.title} <br/>
              <span className="text-blue-600">IT Solutions</span> Simplified.
            </h1>
            <p className="text-slate-500 text-lg mb-8 leading-relaxed">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
              <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-2">
                <Globe className="w-4 h-4 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">v1.0.4 Container</span>
              </div>
              <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-2">
                <Cloud className="w-4 h-4 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Edge Routed</span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center gap-2 group">
                {t.hero.cta}
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Decorative Visual component */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-sm lg:w-72 lg:h-72 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-1 shadow-2xl relative mt-12 lg:mt-0"
          >
            <div className="w-full h-full bg-slate-900 rounded-[22px] flex flex-col p-6 overflow-hidden">
              <div className="h-4 w-24 bg-slate-800 rounded mb-4" />
              <div className="h-2 w-full bg-slate-800 rounded mb-2" />
              <div className="h-2 w-2/3 bg-slate-800 rounded mb-8" />
              <div className="mt-auto">
                <div className="text-[10px] text-blue-400 font-mono mb-2">// context.lang: "{lang}"</div>
                <div className="h-1.5 w-full bg-blue-500/20 rounded mb-1" />
                <div className="h-1.5 w-3/4 bg-blue-500/20 rounded" />
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg border border-slate-100 hidden md:block">
              <div className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-tighter">Latency</div>
              <div className="text-xl font-black text-slate-800">14ms</div>
            </div>
          </motion.div>
        </div>

        {/* Service Cards Grid */}
        <div>
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-6 flex items-center gap-4">
            <span className="w-8 h-px bg-slate-200" />
            {t.features.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <ServiceCard 
              icon={<Monitor className="text-blue-600" />} 
              title={t.features.f1} 
              description="Enterprise-scale hosting and subdomain routing via Cloudflare edge networks."
              bgColor="bg-blue-50"
            />
            <ServiceCard 
              icon={<Smartphone className="text-indigo-600" />} 
              title={t.features.f2} 
              description="Modular Javascript architecture designed for high-performance mobile containers."
              bgColor="bg-indigo-50"
            />
            <ServiceCard 
              icon={<Cloud className="text-cyan-600" />} 
              title={t.features.f3} 
              description="Dynamic language injection and locale-based routing using worker intelligence."
              bgColor="bg-cyan-50"
            />
          </div>
        </div>
      </main>

      {/* Footer Info Bar */}
      <footer className="h-12 bg-slate-900 text-slate-400 px-4 md:px-8 flex items-center justify-between text-[10px] flex-shrink-0 mt-auto">
        <div className="truncate">&copy; 2026 Eker Bilişim Teknolojileri. All rights reserved.</div>
        <div className="hidden sm:flex gap-4 items-center">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
            App.ekerbilisim.com Online
          </span>
          <span className="text-slate-700">|</span>
          <span>BUILD: 1.0.4-RELEASE</span>
        </div>
      </footer>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-xl font-bold text-slate-900">
              <a href="#" onClick={() => setIsMenuOpen(false)}>Solutions</a>
              <a href="#" onClick={() => setIsMenuOpen(false)}>Technology</a>
              <a href="#" onClick={() => setIsMenuOpen(false)}>Support</a>
              <hr className="border-slate-100" />
              <div className="flex flex-wrap gap-2">
                {['tr', 'en', 'de'].map((l) => (
                  <button
                    key={l}
                    onClick={() => { setLang(l); setIsMenuOpen(false); }}
                    className={`px-4 py-2 rounded-lg border ${lang === l ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-500'} text-xs uppercase font-bold`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ServiceCard({ icon, title, description, bgColor }: { icon: React.ReactNode, title: string, description: string, bgColor: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all group">
      <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
    </div>
  );
}
