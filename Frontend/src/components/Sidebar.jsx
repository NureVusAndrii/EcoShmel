// src/components/Sidebar.jsx
import { useNavigate, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard,
  Radio,
  BookText,
  Users,
  BellRing,
  LogOut,
  Globe
} from 'lucide-react';
const Sidebar = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const toggleLanguage = () => {
    const newLang = i18n.language === 'uk' ? 'en' : 'uk';
    i18n.changeLanguage(newLang);
    localStorage.setItem('lang', newLang);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const menuItems = [
    { path: '/', icon: <LayoutDashboard size={20}/>, label: t('nav.dashboard') },
    { path: '/sensors', icon: <Radio size={20}/>, label: t('nav.sensors') },
    { path: '/readings', icon: <BookText size={20}/>, label: t('nav.readings') },
    { path: '/users', icon: <Users size={20}/>, label: t('nav.users') },
    { path: '/alerts', icon: <BellRing size={20}/>, label: t('nav.alerts') },
  ];

  return (
    <div className="w-64 bg-slate-900 min-h-screen flex flex-col text-slate-300 border-r border-white/5">
      <div className="p-6 flex items-center space-x-3 border-b border-white/5">
        <span className="font-bold text-xl text-white tracking-tight">EcoShmel</span>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                  : 'hover:bg-white/5 hover:text-white'
              }`
            }
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 space-y-2 border-t border-white/5">
        <button
          onClick={toggleLanguage}
          className="flex items-center space-x-3 px-4 py-3 w-full rounded-xl hover:bg-white/5 transition-all"
        >
          <Globe size={20} />
          <span>{t('lang_name')}</span>
        </button>

        <div className="p-4 bg-white/5 rounded-2xl mb-2">
          <p className="text-xs text-slate-500 uppercase font-bold mb-1">{t('admin')}</p>
          <p className="text-sm text-white truncate">{user?.name}</p>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
        >
          <LogOut size={20} />
          <span>{t('nav.logout')}</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;