
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, PlusCircle, LayoutDashboard, User } from 'lucide-react';
import { triggerHaptic } from '../services/utils';
import { useLanguage } from '../context/LanguageContext';

export const MobileNav = () => {
  const location = useLocation();
  const { t } = useLanguage();

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
    <Link 
      to={to} 
      onClick={triggerHaptic}
      className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive(to) ? 'text-brand-500' : 'text-gray-400 hover:text-gray-600'}`}
    >
      <Icon className={`w-6 h-6 ${isActive(to) ? 'fill-current opacity-20 stroke-2' : ''}`} />
      <span className="text-[10px] font-medium">{label}</span>
    </Link>
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 h-16 pb-safe md:hidden shadow-[0_-1px_10px_rgba(0,0,0,0.05)]">
      <div className="grid grid-cols-4 h-full">
        <NavItem to="/" icon={Home} label={t('nav.home')} />
        <NavItem to="/generate" icon={PlusCircle} label={t('nav.create')} />
        <NavItem to="/dashboard" icon={LayoutDashboard} label={t('nav.studio')} />
        <NavItem to="/profile" icon={User} label={t('nav.profile')} />
      </div>
    </div>
  );
};
