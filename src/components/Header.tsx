import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquareQuote, Mail, Mic2, BookOpen, ArrowLeft, Pencil } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Logo } from './Logo';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSpeechesSection = activeTab.startsWith('speeches');
  const isHostingSection = activeTab.startsWith('hosting') || activeTab === 'gallery';
  const isPrayersSection = activeTab.startsWith('prayers');

  // Section-based theme styling:
  // 1. Speeches: Classic Red (#ea0011) with Dark Navy buttons/accents
  // 2. Hosting: Rich Blue (#18457c) with Red buttons/accents
  // 3. Prayers: White (#ffffff) with Blue (#18457c) & Sky Blue (#0284c7 / #0ea5e9) accents
  // 4. Main Portal: Vibrant Blue (#1e5ea8) with Red buttons/accents
  const headerBgClass = isSpeechesSection
    ? 'bg-[#ea0011] border-b border-[#c9000e]'
    : isHostingSection
    ? 'bg-[#18457c] border-b border-[#143c6d]'
    : isPrayersSection
    ? 'bg-white border-b-2 border-[#0ea5e9]/35'
    : 'bg-[#1e5ea8] border-b border-[#1b5496]';

  const contactButtonClass = isSpeechesSection
    ? activeTab === 'contact'
      ? 'bg-white text-[#ea0011]'
      : 'bg-[#112b4e] hover:bg-[#0c1f36] text-white shadow-md'
    : isPrayersSection
    ? 'bg-[#0284c7] hover:bg-[#0369a1] text-white shadow-md'
    : activeTab === 'contact'
    ? 'bg-white text-[#18457c]'
    : 'bg-[#ea0011] hover:bg-[#c9000e] text-white shadow-md';

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${headerBgClass} ${isScrolled ? 'shadow-xl' : ''}`}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4">
        
        {/* Rightmost: Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className={`flex items-center gap-2.5 text-right focus:outline-none group cursor-pointer select-none ${
            isPrayersSection ? 'text-[#18457c]' : 'text-white'
          }`}
          title="חזרה לדף הבית הראשי"
        >
          {/* Logo square emblem */}
          <Logo
            size="md"
            className={`group-hover:scale-105 transition-transform duration-200 ${
              isPrayersSection ? 'rounded-xl ring-1 ring-[#0ea5e9]/30 shadow-xs' : ''
            }`}
          />

          <div>
            <div
              className={`font-extrabold text-xl sm:text-2xl tracking-tight font-['Assistant'] leading-tight ${
                isPrayersSection ? 'text-[#18457c]' : 'text-white'
              }`}
            >
              <span>כָּתוּב</span>
            </div>
            <div
              className={`text-xs sm:text-[13px] md:text-sm font-normal tracking-wide whitespace-nowrap ${
                isPrayersSection ? 'text-[#0284c7]' : 'text-white/90'
              }`}
            >
              נאומים, תוכן והנחייה
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-[13px] xl:text-sm font-semibold">
          
          {/* 1. דף הבית (Main Home) */}
          <button
            onClick={() => handleNavClick('home')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              isPrayersSection
                ? 'text-[#18457c] hover:bg-[#e0f2fe]'
                : activeTab === 'home'
                ? 'bg-white/20 text-white font-bold shadow-xs'
                : 'text-white/90 hover:text-white hover:bg-white/10'
            }`}
          >
            דף הבית
          </button>

          {/* Animated Section Content - Subtle & smooth */}
          <AnimatePresence mode="wait">
            {isHostingSection && (
              <motion.div
                key="hosting-nav"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="flex items-center gap-1 xl:gap-1.5"
              >
                {/* Distinctive Section Button (הנחיית טקסים) */}
                <button
                  onClick={() => handleNavClick('hosting-home')}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 border shadow-sm whitespace-nowrap ${
                    activeTab === 'hosting-home'
                      ? 'bg-[#ea0011] text-white border-white/30 shadow-md'
                      : 'bg-white/15 text-white hover:bg-white/25 border-white/20'
                  }`}
                >
                  <Mic2 className="w-3.5 h-3.5" />
                  <span>הנחיית טקסים ואירועים</span>
                </button>

                {/* גלריית אירועים */}
                <button
                  onClick={() => handleNavClick('hosting-gallery')}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'hosting-gallery'
                      ? 'bg-white/20 text-white font-bold shadow-xs underline decoration-white decoration-2 underline-offset-4'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  גלריית אירועים
                </button>

                {/* המלצות להנחיות */}
                <button
                  onClick={() => handleNavClick('hosting-reviews')}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                    activeTab === 'hosting-reviews'
                      ? 'bg-white/20 text-white font-bold shadow-xs underline decoration-white decoration-2 underline-offset-4'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <MessageSquareQuote className="w-3.5 h-3.5 text-[#ffdad5]" />
                  <span>המלצות</span>
                </button>

                {/* Switch buttons to Speeches & Prayers */}
                <div className="h-5 w-px bg-white/20 mx-1 hidden lg:block" />
                <button
                  onClick={() => handleNavClick('speeches-home')}
                  className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg font-bold text-xs xl:text-sm transition-all duration-200 cursor-pointer flex items-center gap-1.5 border border-white/25 hover:border-white/40 shadow-xs whitespace-nowrap"
                  title="מעבר לאזור כתיבת תוכן ונאומים"
                >
                  <Pencil className="w-3.5 h-3.5 text-white" />
                  <span>תוכן ונאומים</span>
                </button>
                <button
                  onClick={() => handleNavClick('prayers-home')}
                  className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg font-bold text-xs xl:text-sm transition-all duration-200 cursor-pointer flex items-center gap-1.5 border border-white/25 hover:border-white/40 shadow-xs whitespace-nowrap"
                  title="מעבר לאזור הובלת תפילות"
                >
                  <BookOpen className="w-3.5 h-3.5 text-white" />
                  <span>הובלת תפילות</span>
                </button>
              </motion.div>
            )}

            {isSpeechesSection && (
              <motion.div
                key="speeches-nav"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="flex items-center gap-1 xl:gap-1.5"
              >
                {/* Distinctive Section Button (כתיבת תוכן ונאומים) */}
                <button
                  onClick={() => handleNavClick('speeches-home')}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 border shadow-sm whitespace-nowrap ${
                    activeTab === 'speeches-home'
                      ? 'bg-[#112b4e] text-white border-white/30 shadow-md'
                      : 'bg-white/15 text-white hover:bg-white/25 border-white/20'
                  }`}
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>כתיבת תוכן ונאומים</span>
                </button>

                {/* Switch buttons to Hosting & Prayers */}
                <div className="h-5 w-px bg-white/20 mx-1 hidden lg:block" />
                <button
                  onClick={() => handleNavClick('hosting-home')}
                  className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg font-bold text-xs xl:text-sm transition-all duration-200 cursor-pointer flex items-center gap-1.5 border border-white/25 hover:border-white/40 shadow-xs whitespace-nowrap"
                  title="מעבר לאזור הנחיית טקסים"
                >
                  <Mic2 className="w-3.5 h-3.5 text-[#ffdad5]" />
                  <span>להנחיית טקסים</span>
                </button>
                <button
                  onClick={() => handleNavClick('prayers-home')}
                  className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg font-bold text-xs xl:text-sm transition-all duration-200 cursor-pointer flex items-center gap-1.5 border border-white/25 hover:border-white/40 shadow-xs whitespace-nowrap"
                  title="מעבר לאזור הובלת תפילות"
                >
                  <BookOpen className="w-3.5 h-3.5 text-white" />
                  <span>הובלת תפילות</span>
                </button>
              </motion.div>
            )}

            {isPrayersSection && (
              <motion.div
                key="prayers-nav"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="flex items-center gap-1 xl:gap-1.5"
              >
                {/* Distinctive Section Button (הובלת תפילות) */}
                <button
                  onClick={() => handleNavClick('prayers-home')}
                  className="px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 border bg-[#18457c] text-white border-[#0284c7]/40 shadow-md whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5 text-white" />
                  <span>הובלת תפילות</span>
                </button>

                <div className="h-5 w-px bg-[#0ea5e9]/30 mx-1 hidden lg:block" />

                {/* Switch buttons to Hosting & Speeches */}
                <button
                  onClick={() => handleNavClick('hosting-home')}
                  className="bg-[#f0f9ff] hover:bg-[#e0f2fe] text-[#18457c] px-3 py-1.5 rounded-lg font-bold text-xs xl:text-sm transition-all duration-200 cursor-pointer flex items-center gap-1.5 border border-[#0ea5e9]/35 shadow-xs whitespace-nowrap"
                  title="מעבר לאזור הנחיית טקסים"
                >
                  <Mic2 className="w-3.5 h-3.5 text-[#0284c7]" />
                  <span>להנחיית טקסים</span>
                </button>
                <button
                  onClick={() => handleNavClick('speeches-home')}
                  className="bg-[#fff5f5] hover:bg-[#ffe4e6] text-[#ea0011] px-3 py-1.5 rounded-lg font-bold text-xs xl:text-sm transition-all duration-200 cursor-pointer flex items-center gap-1.5 border border-[#ea0011]/25 shadow-xs whitespace-nowrap"
                  title="מעבר לאזור כתיבת תוכן ונאומים"
                >
                  <Pencil className="w-3.5 h-3.5 text-[#ea0011]" />
                  <span>תוכן ונאומים</span>
                </button>
              </motion.div>
            )}

            {!isHostingSection && !isSpeechesSection && !isPrayersSection && (
              <motion.div
                key="portal-nav"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="flex items-center gap-1 xl:gap-1.5"
              >
                {/* Button: הנחיית טקסים */}
                <button
                  onClick={() => handleNavClick('hosting-home')}
                  className="px-3 py-1.5 rounded-lg font-bold bg-[#18457c] hover:bg-[#123662] text-white transition-all cursor-pointer flex items-center gap-1.5 shadow-sm border border-white/20 hover:scale-105 whitespace-nowrap"
                >
                  <Mic2 className="w-3.5 h-3.5 text-[#ea0011]" />
                  <span>הנחיית טקסים ואירועים</span>
                </button>

                {/* Button: כתיבת תוכן ונאומים */}
                <button
                  onClick={() => handleNavClick('speeches-home')}
                  className="px-3 py-1.5 rounded-lg font-bold bg-[#ea0011] hover:bg-[#c9000e] text-white transition-all cursor-pointer flex items-center gap-1.5 shadow-sm border border-white/20 hover:scale-105 whitespace-nowrap"
                >
                  <Pencil className="w-3.5 h-3.5 text-white" />
                  <span>כתיבת תוכן ונאומים</span>
                </button>

                {/* Button: הובלת תפילות */}
                <button
                  onClick={() => handleNavClick('prayers-home')}
                  className="px-3 py-1.5 rounded-lg font-bold bg-white hover:bg-[#f0f9ff] text-[#18457c] transition-all cursor-pointer flex items-center gap-1.5 shadow-sm border border-[#7dd3fc] hover:scale-105 whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#0284c7]" />
                  <span>הובלת תפילות</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </nav>

        {/* Header Left Actions: Contact Button & Mobile Toggle */}
        <div className="flex items-center gap-2">
          {/* Contact Button */}
          <button
            onClick={() => handleNavClick('contact')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${contactButtonClass}`}
          >
            <Mail className="w-4 h-4" />
            <span>יצירת קשר</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="פתח תפריט ניווט"
            className={`lg:hidden p-2 rounded-lg transition-colors cursor-pointer ${
              isPrayersSection
                ? 'text-[#18457c] hover:bg-[#e0f2fe]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-t px-4 py-4 space-y-2 shadow-2xl text-right animate-in slide-in-from-top-2 duration-200 ${
            isPrayersSection
              ? 'bg-white border-[#0ea5e9]/25 text-[#18457c]'
              : 'bg-black/30 backdrop-blur-md border-white/15 text-white'
          }`}
        >
          
          <div className={`pb-2 border-b ${isPrayersSection ? 'border-[#0ea5e9]/20' : 'border-white/15'}`}>
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full py-2 px-3 rounded-lg text-xs font-bold text-center cursor-pointer ${
                isPrayersSection
                  ? 'bg-[#f0f9ff] text-[#18457c] hover:bg-[#e0f2fe]'
                  : activeTab === 'home'
                  ? 'bg-white text-[#112b4e]'
                  : 'bg-white/15 text-white'
              }`}
            >
              דף הבית
            </button>
          </div>

          {/* Section 1: הנחיית טקסים */}
          <div className="pt-2">
            <div className={`text-[11px] font-bold px-2 pb-1 ${isPrayersSection ? 'text-[#0284c7]' : 'text-white/70'}`}>
              הנחיית טקסים ואירועים
            </div>
            <div className="space-y-1">
              <button
                onClick={() => handleNavClick('hosting-home')}
                className={`w-full text-right px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer ${
                  isPrayersSection
                    ? 'text-[#18457c] hover:bg-[#f0f9ff]'
                    : activeTab === 'hosting-home'
                    ? 'bg-white/25 text-white font-bold'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                <span>דף הבית להנחיות</span>
                <Mic2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleNavClick('hosting-gallery')}
                className={`w-full text-right px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer ${
                  isPrayersSection
                    ? 'text-[#18457c] hover:bg-[#f0f9ff]'
                    : activeTab === 'hosting-gallery'
                    ? 'bg-white/25 text-white font-bold'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                <span>גלריית אירועים</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleNavClick('hosting-reviews')}
                className={`w-full text-right px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer ${
                  isPrayersSection
                    ? 'text-[#18457c] hover:bg-[#f0f9ff]'
                    : activeTab === 'hosting-reviews'
                    ? 'bg-white/25 text-white font-bold'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                <span>המלצות להנחיות</span>
                <MessageSquareQuote className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Section 2: כתיבת תוכן ונאומים */}
          <div className={`pt-2 border-t ${isPrayersSection ? 'border-[#0ea5e9]/20' : 'border-white/15'}`}>
            <div className={`text-[11px] font-bold px-2 pb-1 ${isPrayersSection ? 'text-[#0284c7]' : 'text-white/70'}`}>
              כתיבת תוכן ונאומים
            </div>
            <div className="space-y-1">
              <button
                onClick={() => handleNavClick('speeches-home')}
                className={`w-full text-right px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer ${
                  isPrayersSection
                    ? 'text-[#18457c] hover:bg-[#f0f9ff]'
                    : activeTab === 'speeches-home'
                    ? 'bg-white/25 text-white font-bold'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                <span>דף הבית לנאומים</span>
                <Pencil className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Section 3: הובלת תפילות */}
          <div className={`pt-2 border-t ${isPrayersSection ? 'border-[#0ea5e9]/20' : 'border-white/15'}`}>
            <div className={`text-[11px] font-bold px-2 pb-1 ${isPrayersSection ? 'text-[#0284c7]' : 'text-white/70'}`}>
              הובלת תפילות
            </div>
            <div className="space-y-1">
              <button
                onClick={() => handleNavClick('prayers-home')}
                className={`w-full text-right px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer ${
                  isPrayersSection
                    ? 'bg-[#e0f2fe] text-[#18457c] font-bold'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                <span>דף הבית להובלת תפילות</span>
                <BookOpen className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className={`pt-2 border-t ${isPrayersSection ? 'border-[#0ea5e9]/20' : 'border-white/15'}`}>
            <button
              onClick={() => handleNavClick('contact')}
              className={`w-full py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 cursor-pointer ${contactButtonClass}`}
            >
              <Mail className="w-4 h-4" />
              <span>יצירת קשר עם משה</span>
            </button>
          </div>

        </div>
      )}

    </header>
  );
};
