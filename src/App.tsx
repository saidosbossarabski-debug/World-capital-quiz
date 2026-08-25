import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Flag, 
  MapPin, 
  MessageSquare, 
  ChevronLeft, 
  Trophy, 
  RefreshCw,
  Send,
  HelpCircle,
  Search,
  Info,
  History,
  Users,
  Zap,
  Menu,
  X
} from 'lucide-react';
import { countries, Country } from './data';

type GameMode = 'menu' | 'guess_capital' | 'guess_flag' | 'word_game' | 'explorer' | 'random_fact';

const modeLabels: Record<GameMode, string> = {
  menu: 'Главная',
  guess_capital: 'Столицы',
  guess_flag: 'Флаги',
  word_game: 'Битва городов',
  explorer: 'Архив стран',
  random_fact: 'Факты',
};

export default function App() {
  const [mode, setMode] = useState<GameMode>('menu');
  const [score, setScore] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const selectMode = (m: GameMode) => {
    setMode(m);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F0F0F0] text-black flex flex-col md:flex-row selection:bg-[#FF3D00] selection:text-white overflow-hidden relative font-sans">
      
      {/* Mobile Top Header */}
      <header className="flex md:hidden items-center justify-between p-4 bg-white border-b-4 border-black z-30 sticky top-0 shrink-0">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 border-2 border-black bg-[#00E676] hover:bg-white active:translate-x-[1px] active:translate-y-[1px]"
            aria-label="Открыть меню"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          {mode !== 'menu' && (
            <button 
              onClick={() => selectMode('menu')}
              className="p-2 border-2 border-black bg-[#FF3D00] text-white hover:bg-white hover:text-black active:translate-x-[1px] active:translate-y-[1px]"
              aria-label="Назад на главную"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <span className="font-display font-black uppercase text-base xs:text-lg tracking-tight leading-none text-black">
            {modeLabels[mode] || 'Викторина'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-black font-black text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <Trophy className="w-4 h-4 text-[#FF3D00] shrink-0" />
          <span>{score}</span>
        </div>
      </header>

      {/* Backdrop for mobile navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <aside className={`w-80 bg-white border-r-4 border-black flex flex-col z-50 transition-transform duration-300 fixed inset-y-0 left-0 md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} shrink-0`}>
        <div className="p-8 md:p-10 border-b-4 border-black bg-[#00E676] relative">
          {/* Close button inside sidebar on mobile */}
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-4 right-4 p-2 border-2 border-black bg-white md:hidden hover:bg-[#FF3D00] hover:text-white transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
            aria-label="Закрыть меню"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="label-vibrant mb-2 text-black">Глобальная база данных</div>
          <h1 className="text-3xl md:text-4xl font-display font-black tracking-tighter text-black leading-none uppercase">Викторина<br/>столиц</h1>
        </div>
        
        <nav className="flex-1 overflow-y-auto scrollbar-hide">
          <SidebarItem 
            active={mode === 'menu'} 
            onClick={() => selectMode('menu')} 
            icon={<Globe className="w-5 h-5" />} 
            label="Главная" 
          />
          <SidebarItem 
            active={mode === 'guess_capital'} 
            onClick={() => selectMode('guess_capital')} 
            icon={<MapPin className="w-5 h-5" />} 
            label="Столицы" 
          />
          <SidebarItem 
            active={mode === 'guess_flag'} 
            onClick={() => selectMode('guess_flag')} 
            icon={<Flag className="w-5 h-5" />} 
            label="Флаги" 
          />
          <SidebarItem 
            active={mode === 'word_game'} 
            onClick={() => selectMode('word_game')} 
            icon={<MessageSquare className="w-5 h-5" />} 
            label="Битва городов" 
          />
          <SidebarItem 
            active={mode === 'explorer'} 
            onClick={() => selectMode('explorer')} 
            icon={<Search className="w-5 h-5" />} 
            label="Архив стран" 
          />
          <SidebarItem 
            active={mode === 'random_fact'} 
            onClick={() => selectMode('random_fact')} 
            icon={<Info className="w-5 h-5" />} 
            label="Факты" 
          />
        </nav>

        <div className="p-6 md:p-8 border-t-4 border-black bg-[#2979FF]">
          <div className="bg-white border-4 border-black p-5 md:p-6 flex items-center justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="space-y-1">
              <div className="label-vibrant">Общий счет</div>
              <div className="text-2xl md:text-3xl font-display font-black">{score}</div>
            </div>
            <Trophy className="w-8 h-8 text-[#FF3D00]" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto scrollbar-hide z-10 flex flex-col">
        <div className="marquee-container shrink-0">
          <div className="marquee-content">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="mx-8 font-black uppercase tracking-widest text-lg md:text-xl">
                Исследуй мир • Проверяй знания • Открывай невероятные факты • 
              </span>
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-12 bg-[#F0F0F0]">
          <AnimatePresence mode="wait">
            {mode === 'menu' && (
              <motion.div key="menu" className="w-full max-w-5xl">
                <MainMenu onSelectMode={selectMode} />
              </motion.div>
            )}
            {mode === 'guess_capital' && (
              <motion.div key="guess_capital" className="w-full flex justify-center">
                <GuessGame 
                  mode="capital" 
                  onBack={() => selectMode('menu')} 
                  onScoreUpdate={(s) => setScore(prev => prev + s)}
                />
              </motion.div>
            )}
            {mode === 'guess_flag' && (
              <motion.div key="guess_flag" className="w-full flex justify-center">
                <GuessGame 
                  mode="flag" 
                  onBack={() => selectMode('menu')} 
                  onScoreUpdate={(s) => setScore(prev => prev + s)}
                />
              </motion.div>
            )}
            {mode === 'word_game' && (
              <motion.div key="word_game" className="w-full flex justify-center">
                <WordGame 
                  onBack={() => selectMode('menu')} 
                />
              </motion.div>
            )}
            {mode === 'explorer' && (
              <motion.div key="explorer" className="w-full flex justify-center">
                <Explorer onBack={() => selectMode('menu')} />
              </motion.div>
            )}
            {mode === 'random_fact' && (
              <motion.div key="random_fact" className="w-full flex justify-center">
                <RandomFact onBack={() => selectMode('menu')} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ active, onClick, icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`sidebar-item-brutal ${active ? 'active' : ''}`}
    >
      <span className="font-bold">{icon}</span>
      <span className="text-lg font-black uppercase tracking-tighter">{label}</span>
    </button>
  );
}

function MainMenu({ onSelectMode }: { onSelectMode: (m: GameMode) => void }) {
  return (
    <div className="space-y-8 md:space-y-16 py-6 md:py-12">
      <div className="text-center space-y-4 md:space-y-8 max-w-4xl mx-auto">
        <div className="inline-block bg-[#00E676] border-4 border-black px-4 py-1 font-black uppercase tracking-widest text-xs md:text-sm text-black">
          Интерактивная Викторина v2.5
        </div>
        <motion.h1 
          className="text-5xl sm:text-7xl md:text-9xl font-display font-black tracking-tighter leading-none uppercase"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Столицы<br/><span className="text-[#FF3D00]">Мира</span>
        </motion.h1>
        <p className="text-base sm:text-xl md:text-2xl font-bold leading-tight max-w-2xl mx-auto text-black/80">
          Получите полный доступ к глобальным знаниям. Проверьте интуицию в викторине столиц и флагов, сразитесь в дуэли городов с ИИ и откройте тайны мира!
        </p>
        <div className="pt-2 md:pt-4">
          <button 
            onClick={() => onSelectMode('explorer')}
            className="brutal-btn text-lg sm:text-2xl py-3 sm:py-4"
          >
            Исследовать архив
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        <MenuCard 
          icon={<MapPin className="w-6 h-6 sm:w-8 sm:h-8" />}
          title="Столицы"
          description="Угадайте центры власти государств"
          color="#FF3D00"
          onClick={() => onSelectMode('guess_capital')}
        />
        <MenuCard 
          icon={<Flag className="w-6 h-6 sm:w-8 sm:h-8" />}
          title="Флаги"
          description="Расшифруйте национальные символы"
          color="#00E676"
          onClick={() => onSelectMode('guess_flag')}
        />
        <MenuCard 
          icon={<MessageSquare className="w-6 h-6 sm:w-8 sm:h-8" />}
          title="Дуэль городов"
          description="Битва слов с умным ИИ противником"
          color="#2979FF"
          onClick={() => onSelectMode('word_game')}
        />
        <MenuCard 
          icon={<Zap className="w-6 h-6 sm:w-8 sm:h-8" />}
          title="Факты"
          description="Интересные факты о странах"
          color="#FFD600"
          onClick={() => onSelectMode('random_fact')}
        />
      </div>
    </div>
  );
}

function MenuCard({ icon, title, description, onClick, color, disabled }: any) {
  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.05, rotate: -2 }}
      onClick={onClick}
      disabled={disabled}
      className={`brutal-card p-6 sm:p-8 md:p-10 text-left flex flex-col gap-6 sm:gap-8 group relative overflow-hidden ${disabled ? 'opacity-30' : ''}`}
    >
      <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-black flex items-center justify-center text-white transition-all animate-none shrink-0" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="space-y-2">
        <h3 className="text-2xl sm:text-3xl font-display font-black uppercase tracking-tighter text-black">{title}</h3>
        <p className="font-bold text-sm sm:text-base text-black/60">{description}</p>
      </div>
      <div className="absolute bottom-4 right-4 opacity-10 group-hover:opacity-100 transition-opacity">
        <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 rotate-180 text-black" />
      </div>
    </motion.button>
  );
}

function Explorer({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'list' | 'details'>('list');

  const filteredCountries = countries.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.capital.toLowerCase().includes(search.toLowerCase())
  );

  const fetchDetails = async (country: Country) => {
    setSelectedCountry(country);
    setLoading(true);
    setDetails(null);
    setActiveTab('details');

    try {
      const prompt = `Предоставь краткую и интересную информацию о стране "${country.name}" в формате JSON на русском языке. 
      Поля JSON:
      - population: строка с численностью населения на русском языке (например, "146 миллионов")
      - empires: массив строк исторических империй/государств, в состав которых входила эта территория (на русском языке)
      - interesting_fact: один потрясающий, захватывающий исторический или культурный факт о стране (на русском языке, до 2 предложений)
      - currency: название валюты (на русском языке)
      - languages: массив языков, на которых говорят официально или массово (на русском языке)
      
      Ответь строго в формате JSON, без лишнего форматирования.`;

      const response = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, responseMimeType: "application/json" })
      });

      const data = await response.json();
      const parsed = JSON.parse(data.text || '{}');
      setDetails(parsed);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 md:gap-8 h-full">
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 md:gap-8">
        <div className="space-y-2">
          <div className="label-vibrant">Исследователь архива</div>
          <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter leading-none">База знаний</h2>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-black" />
          <input 
            type="text" 
            placeholder="ПОИСК СТРАНЫ..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="brutal-input pl-14 uppercase py-3 sm:py-4"
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 md:gap-8 overflow-hidden min-h-[450px] md:min-h-0">
        {/* List */}
        <div className={`w-full md:w-96 bg-white border-4 border-black overflow-y-auto p-4 space-y-2 scrollbar-hide max-h-[350px] md:max-h-none ${activeTab === 'list' ? 'block' : 'hidden md:block'}`}>
          {filteredCountries.map((c) => (
            <button 
              key={c.code}
              onClick={() => fetchDetails(c)}
              className={`w-full flex items-center gap-4 sm:gap-6 p-3 sm:p-4 border-4 border-transparent transition-all text-left group ${selectedCountry?.code === c.code ? 'bg-[#FF3D00] text-white border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'hover:bg-[#F0F0F0]'}`}
            >
              <img src={`https://flagcdn.com/w80/${c.code}.png`} className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-black object-cover shrink-0" alt="" referrerPolicy="no-referrer" />
              <div className="min-w-0">
                <div className="font-black uppercase tracking-tighter text-lg sm:text-xl leading-tight truncate">{c.name}</div>
                <div className="label-vibrant !text-black/40 group-hover:text-inherit truncate">{c.capital}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Details */}
        <div className={`flex-1 brutal-card p-6 sm:p-12 overflow-y-auto relative scrollbar-hide bg-white text-black ${activeTab === 'details' ? 'block' : 'hidden md:block'}`}>
          {selectedCountry ? (
            <div className="space-y-8 md:space-y-12">
              <button 
                onClick={() => setActiveTab('list')}
                className="md:hidden brutal-btn-secondary py-2 px-4 text-xs font-black uppercase mb-4 flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" /> Назад к списку
              </button>

              <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-12">
                <div className="space-y-6 md:space-y-8 w-full">
                  <div className="space-y-2">
                    <div className="label-vibrant">Код страны: {selectedCountry.code.toUpperCase()}</div>
                    <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-none break-words">{selectedCountry.name}</h2>
                  </div>
                  <div className="flex flex-wrap gap-8 md:gap-12">
                    <div className="space-y-1">
                      <div className="label-vibrant">Столица</div>
                      <div className="text-xl sm:text-3xl font-black uppercase">{selectedCountry.capital}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="label-vibrant">Регион</div>
                      <div className="text-xl sm:text-3xl font-black uppercase">Планета Земля</div>
                    </div>
                  </div>
                </div>
                <motion.img 
                  initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  key={selectedCountry.code}
                  src={`https://flagcdn.com/w320/${selectedCountry.code}.png`} 
                  className="w-48 sm:w-64 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]" 
                  alt="" 
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="h-2 bg-black" />

              {loading ? (
                <div className="flex flex-col items-center justify-center py-16 md:py-20 gap-4 sm:gap-6">
                  <RefreshCw className="w-10 h-10 sm:w-12 sm:h-12 animate-spin text-[#FF3D00]" />
                  <div className="label-vibrant animate-pulse">Загрузка расширенных данных...</div>
                </div>
              ) : details ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12"
                >
                  <DetailCard icon={<Users className="w-5 h-5" />} title="Население" value={details.population} />
                  <DetailCard icon={<Globe className="w-5 h-5" />} title="Валюта" value={details.currency} />
                  <DetailCard icon={<MessageSquare className="w-5 h-5" />} title="Языки" value={details.languages?.join(', ')} />
                  
                  <div className="sm:col-span-2 space-y-4 md:space-y-6">
                    <div className="label-vibrant">Исторический контекст</div>
                    <div className="flex flex-wrap gap-2 md:gap-3">
                      {details.empires && details.empires.length > 0 ? (
                        details.empires.map((e: string) => (
                          <span key={e} className="px-4 py-2 bg-black text-white font-black uppercase text-xs sm:text-sm border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,0.2)]">{e}</span>
                        ))
                      ) : (
                        <span className="text-lg md:text-xl font-bold text-black/50">ДАННЫЕ ОТСУТСТВУЮТ</span>
                      )}
                    </div>
                  </div>

                  <div className="sm:col-span-2 p-6 sm:p-10 bg-[#FFD600] border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4 md:space-y-6 text-black">
                    <div className="label-vibrant !text-black">Ключевой Инсайт о стране</div>
                    <p className="text-xl sm:text-2xl md:text-3xl font-black uppercase leading-tight">"{details.interesting_fact}"</p>
                  </div>
                </motion.div>
              ) : null}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center gap-6 md:gap-8 text-black/40 py-12">
              <Globe className="w-24 h-24 md:w-32 md:h-32" />
              <div className="label-vibrant !text-black/40">Выберите страну из меню слева для просмотра архива</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DetailCard({ icon, title, value }: any) {
  return (
    <div className="p-4 sm:p-6 border-4 border-black bg-[#F0F0F0] space-y-2 sm:space-y-3 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex items-center gap-3">
        <div className="text-black">{icon}</div>
        <div className="label-vibrant">{title}</div>
      </div>
      <div className="text-xl sm:text-2xl font-black uppercase tracking-tighter leading-tight">{value}</div>
    </div>
  );
}

function RandomFact({ onBack }: { onBack: () => void }) {
  const [country, setCountry] = useState<Country | null>(null);
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchFact = async () => {
    setLoading(true);
    const randomCountry = countries[Math.floor(Math.random() * countries.length)];
    setCountry(randomCountry);

    try {
      const prompt = `Расскажи один удивительный, увлекательный и малоизвестный факт о стране "${randomCountry.name}" на русском языке. Ответ должен быть кратким (1-3 глубоких предложения) и содержательным.`;
      const response = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      setFact(data.text || '');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFact();
  }, []);


  return (
    <div className="max-w-4xl w-full flex flex-col gap-6 md:gap-8">
      <div className="brutal-card p-6 sm:p-12 md:p-16 flex flex-col items-center text-center gap-6 sm:gap-12 md:gap-16 relative bg-white text-black">
        {loading ? (
          <div className="py-16 md:py-20 flex flex-col items-center gap-6 sm:gap-8">
            <RefreshCw className="w-10 h-10 sm:w-12 sm:h-12 animate-spin text-black" />
            <div className="label-vibrant animate-pulse">Генерация данных ИИ...</div>
          </div>
        ) : country && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 md:space-y-12 w-full"
          >
            <div className="flex flex-col items-center justify-center gap-6 sm:gap-12">
              <img 
                src={`https://flagcdn.com/w320/${country.code}.png`} 
                className="w-36 sm:w-48 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]" 
                alt="" 
                referrerPolicy="no-referrer"
              />
              <div className="space-y-2 animate-none">
                <div className="label-vibrant">Случайный факт</div>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black uppercase tracking-tighter leading-none break-words">{country.name}</h2>
              </div>
            </div>

            <div className="p-6 md:p-12 bg-[#00E676] border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative text-black">
              <p className="text-lg sm:text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight block">
                "{fact}"
              </p>
            </div>

            <div className="flex justify-center pt-4 md:pt-8">
              <button 
                onClick={fetchFact}
                className="brutal-btn py-3 sm:py-4 px-6 sm:px-8 text-base sm:text-lg"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" /> 
                  <span>Следующий факт</span>
                </div>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function GuessGame({ mode, onBack, onScoreUpdate }: { mode: 'capital' | 'flag', onBack: () => void, onScoreUpdate: (s: number) => void }) {
  const [currentCountry, setCurrentCountry] = useState<Country | null>(null);
  const [options, setOptions] = useState<Country[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [answered, setAnswered] = useState(false);

  const generateQuestion = () => {
    const randomCountry = countries[Math.floor(Math.random() * countries.length)];
    const others = countries
      .filter(c => c.name !== randomCountry.name)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    
    setCurrentCountry(randomCountry);
    setOptions([randomCountry, ...others].sort(() => 0.5 - Math.random()));
    setFeedback(null);
    setAnswered(false);
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleAnswer = (countryName: string) => {
    if (answered) return;
    setAnswered(true);
    if (countryName === currentCountry?.name) {
      setFeedback('correct');
      onScoreUpdate(10);
      setTimeout(generateQuestion, 1500);
    } else {
      setFeedback('wrong');
      onScoreUpdate(-5);
      setTimeout(generateQuestion, 2000);
    }
  };

  if (!currentCountry) return null;

  return (
    <div className="max-w-5xl w-full flex flex-col gap-8 md:gap-12">
      <div className="brutal-card p-6 sm:p-12 md:p-16 flex flex-col items-center text-center gap-8 sm:gap-12 md:gap-16 relative overflow-hidden bg-white text-black">
        {/* Feedback Overlay */}
        <AnimatePresence>
          {feedback && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`absolute inset-0 flex items-center justify-center z-50 ${feedback === 'correct' ? 'bg-[#00E676]' : 'bg-[#FF3D00]'}`}
            >
              <motion.div 
                initial={{ scale: 0.5, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                className="text-5xl sm:text-7xl md:text-9xl font-display font-black uppercase text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] md:drop-shadow-[10px_10px_0px_rgba(0,0,0,1)]"
              >
                {feedback === 'correct' ? 'ВЕРНО!' : 'НЕВЕРНО!'}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-6 md:space-y-12 w-full">
          <div className="label-vibrant">
            {mode === 'capital' ? 'Интеллектуальный тест столиц' : 'Визуальный тест флагов'}
          </div>
          
          {mode === 'capital' ? (
            <div className="space-y-3">
              <div className="label-vibrant !text-black/40">Какая страна имеет столицу:</div>
              <h2 className="text-4xl sm:text-6xl md:text-8xl font-display font-black uppercase tracking-tighter leading-none text-black break-words">{currentCountry.capital}</h2>
            </div>
          ) : (
            <div className="flex justify-center">
              <img 
                src={`https://flagcdn.com/w320/${currentCountry.code}.png`} 
                alt="Flag"
                className="h-36 sm:h-48 md:h-64 border-4 md:border-8 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:shadow-[15px_15px_0px_0px_rgba(0,0,0,1)]"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full max-w-2xl">
          {options.map((option) => (
            <button
               key={option.name}
               onClick={() => handleAnswer(option.name)}
               disabled={answered}
               className={`p-4 sm:p-6 md:p-8 border-4 border-black font-black uppercase text-base sm:text-xl md:text-2xl transition-all ${
                answered 
                  ? option.name === currentCountry.name 
                    ? 'bg-[#00E676] text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
                    : 'bg-white text-black/20 border-black/10 shadow-none'
                  : 'bg-white text-black hover:bg-[#FFD600] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none'
               }`}
            >
              {option.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function WordGame({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'ДОБРО ПОЖАЛОВАТЬ НА ДУЭЛЬ ГОРОДОВ. НАПИШИ НАЗВАНИЕ ЛЮБОГО ГОРОДА ИЛИ СТРАНЫ, И Я ОТВЕЧУ СВОИМ НАЗВАНИЕМ НА ПОСЛЕДНЮЮ БУКВУ!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg.toUpperCase() }]);
    setInput('');
    setLoading(true);

    try {
      const prompt = `Мы играем в "Города и Страны" на русском языке. Правила: назови город или страну, начинающуюся на последнюю букву предыдущего слова.
      Предыдущее слово: "${userMsg}".
      Задание:
      1. Проверь, существует ли город или страна "${userMsg}". Если нет, напиши об этом.
      2. Если существует, назови реальный город или страну, начинающуюся на последнюю букву слова "${userMsg}" (или предпоследнюю, если последняя Й, Ы, Ь, Ъ).
      3. Ответь кратко на русском языке: название и один очень короткий интересный факт.
      Отвечай в агрессивном, жирном, прямолинейном брутальном стиле. СТРОГО ВСЕ БУКВЫ ЗАГЛАВНЫЕ.`;

      const response = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', text: (data.text || 'ОШИБКА: НЕТ ОТВЕТА.').toUpperCase() }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: 'СИСТЕМНАЯ ОШИБКА. ПОПРОБУЙТЕ СНОВА.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl w-full h-[65vh] md:h-[80vh] flex flex-col gap-6 md:gap-8">
      <div className="bg-white border-4 border-black flex-1 flex flex-col overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        <div className="p-4 sm:p-6 md:p-8 border-b-4 border-black flex items-center justify-between bg-[#2979FF]">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-black bg-white flex items-center justify-center text-black shrink-0">
              <MessageSquare className="w-5 h-5 sm:w-6 h-6" />
            </div>
            <div>
              <div className="label-vibrant !text-white text-[10px] sm:text-xs">Лингвистическая битва</div>
              <div className="font-black text-xl sm:text-2xl uppercase text-white tracking-tighter">Дуэль городов</div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-black text-white border-2 border-white">
            <div className="w-1.5 h-1.5 bg-[#00E676] rounded-full animate-pulse" />
            <div className="label-vibrant !text-white text-[10px]">Прямой эфир</div>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-10 space-y-6 sm:space-y-8 scrollbar-hide bg-[#F0F0F0]">
          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ x: msg.role === 'user' ? 20 : -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[90%] sm:max-w-[80%] p-4 sm:p-8 border-4 border-black font-black text-base sm:text-lg md:text-xl uppercase leading-tight shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${
                msg.role === 'user' 
                  ? 'bg-[#FF3D00] text-white' 
                  : 'bg-white text-black'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-black p-3 sm:p-4 border-2 border-white">
                <RefreshCw className="w-5 h-5 sm:w-6 sm:h-6 animate-spin text-white" />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-8 border-t-4 border-black bg-white">
          <div className="flex gap-3 sm:gap-4">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="ВВЕДИТЕ ГОРОД ИЛИ СТРАНУ..."
              className="brutal-input uppercase py-3 sm:py-4"
            />
            <button 
              onClick={handleSend}
              disabled={loading}
              className="brutal-btn !px-6 sm:!px-8 py-3 sm:py-4 flex items-center justify-center"
            >
              <Send className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
