
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { Button } from './ui/Button';
import { Menu, X, Coins, LogOut, User as UserIcon, Globe, Settings, Moon, Sun, MessageSquare } from 'lucide-react';
import { Language } from '../translations';
import { ToastContainer } from './ui/Toast';
import { MobileNav } from './MobileNav';
import { FeedbackModal } from './FeedbackModal';

export const Layout = ({ children }: { children?: React.ReactNode }) => {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path ? "text-brand-500 font-semibold" : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white";

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300 pb-16 md:pb-0">
      <ToastContainer />
      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
      
      <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2 rtl:space-x-reverse">
              <span className="text-2xl font-bold text-brand-900 dark:text-brand-500 tracking-tight">SketchPaws</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
              <Link to="/generate" className={isActive('/generate')}>{t('nav.aiStudio')}</Link>
              <Link to="/hand-drawn" className={isActive('/hand-drawn')}>{t('nav.handDrawn')}</Link>
              <Link to="/pricing" className={isActive('/pricing')}>{t('nav.pricing')}</Link>
              
              {user ? (
                <div className="flex items-center space-x-4 ml-4 rtl:space-x-reverse rtl:ml-0 rtl:mr-4">
                  <div className="flex items-center bg-brand-50 dark:bg-brand-900/50 px-3 py-1 rounded-full border border-brand-100 dark:border-brand-800">
                    <Coins className="w-4 h-4 text-brand-500 mr-2 rtl:mr-0 rtl:ml-2" />
                    <span className="text-sm font-bold text-brand-900 dark:text-brand-100">{user.credits}</span>
                  </div>
                  
                  <div className="relative group">
                    <Button variant="ghost" size="sm" className="!p-1 dark:text-gray-300">
                       {user.avatar_url ? (
                           <img src={user.avatar_url} alt="Profile" className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 object-cover" />
                       ) : (
                           <UserIcon className="w-6 h-6 p-0.5" />
                       )}
                    </Button>
                    <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-gray-100 dark:border-gray-700">
                       <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">{t('nav.dashboard')}</Link>
                       <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">{t('nav.profile')}</Link>
                       <div className="border-t border-gray-100 dark:border-gray-700 my-1"></div>
                       <button onClick={logout} className="block w-full text-left rtl:text-right px-4 py-2 text-sm text-red-600 hover:bg-gray-50 dark:hover:bg-gray-700">{t('nav.logout')}</button>
                    </div>
                  </div>
                </div>
              ) : (
                <Button onClick={() => navigate('/auth')} variant="primary" size="sm">{t('nav.login')}</Button>
              )}

              {/* Theme Toggle */}
              <button 
                onClick={toggleTheme} 
                className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>

              {/* Language Switcher Desktop */}
              <div className="relative group">
                 <button className="flex items-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
                    <Globe className="w-4 h-4 mr-1 rtl:mr-0 rtl:ml-1"/>
                    <span className="uppercase text-sm font-medium">{language}</span>
                 </button>
                 <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 dark:border dark:border-gray-700">
                    <button onClick={() => setLanguage('en')} className="block w-full text-left rtl:text-right px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">English</button>
                    <button onClick={() => setLanguage('zh')} className="block w-full text-left rtl:text-right px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">简体中文</button>
                    <button onClick={() => setLanguage('ja')} className="block w-full text-left rtl:text-right px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">日本語</button>
                    <button onClick={() => setLanguage('es')} className="block w-full text-left rtl:text-right px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">Español</button>
                    <button onClick={() => setLanguage('pt')} className="block w-full text-left rtl:text-right px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">Português</button>
                    <button onClick={() => setLanguage('he')} className="block w-full text-left rtl:text-right px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">עברית</button>
                 </div>
              </div>
            </nav>

            {/* Mobile Menu Toggle */}
             <div className="md:hidden flex items-center gap-2">
               {user && (
                 <div className="flex items-center bg-brand-50 dark:bg-brand-900/50 px-2 py-1 rounded-full border border-brand-100 dark:border-brand-800 mr-2">
                    <Coins className="w-3 h-3 text-brand-500 mr-1" />
                    <span className="text-xs font-bold text-brand-900 dark:text-brand-100">{user.credits}</span>
                 </div>
               )}
                {/* Theme Toggle Mobile */}
                <button onClick={toggleTheme} className="p-2 text-gray-600 dark:text-gray-300">
                    {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </button>

                {/* Language Switcher Mobile */}
                <button onClick={() => {
                    const langs: any[] = ['en', 'zh', 'ja', 'es', 'pt', 'he'];
                    const idx = langs.indexOf(language);
                    setLanguage(langs[(idx + 1) % langs.length]);
                }} className="p-2 text-gray-600 dark:text-gray-300">
                    <span className="uppercase text-xs font-bold">{language}</span>
                </button>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-12 mb-16 md:mb-0 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">SketchPaws</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('hero.subtitle')}</p>
                <button 
                  onClick={() => setIsFeedbackOpen(true)}
                  className="mt-4 flex items-center text-sm font-medium text-brand-600 dark:text-brand-400 hover:underline"
                >
                  <MessageSquare className="w-4 h-4 mr-1" />
                  {t('feedback.btn')}
                </button>
              </div>
              <div>
                 <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Product</h4>
                 <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                   <li><Link to="/generate" className="hover:text-brand-500">{t('nav.aiStudio')}</Link></li>
                   <li><Link to="/hand-drawn" className="hover:text-brand-500">{t('nav.handDrawn')}</Link></li>
                   <li><Link to="/pricing" className="hover:text-brand-500">{t('nav.pricing')}</Link></li>
                 </ul>
              </div>
              <div>
                 <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Company</h4>
                 <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                   <li><Link to="/about" className="hover:text-brand-500">{t('footer.about')}</Link></li>
                   <li><Link to="/terms" className="hover:text-brand-500">{t('footer.terms')}</Link></li>
                   <li><Link to="/privacy" className="hover:text-brand-500">{t('footer.privacy')}</Link></li>
                   <li><Link to="/admin" className="hover:text-brand-500">{t('footer.admin')}</Link></li>
                 </ul>
              </div>
           </div>
           <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800 text-center text-sm text-gray-400">
             © 2024 SketchPaws. {t('footer.rights')}
           </div>
        </div>
      </footer>
      
      {/* Mobile Bottom Navigation */}
      <MobileNav />
    </div>
  );
};
