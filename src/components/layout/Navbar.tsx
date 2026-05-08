import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAppStore, UserRole } from "../../store";
import { Globe, Terminal, User, Trophy, LayoutDashboard, Sun, Moon, ShieldAlert } from "lucide-react";
import clsx from "clsx";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { language, setLanguage, theme, toggleTheme, role, setRole } = useAppStore();

  const toggleLang = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border-dim bg-panel/90 backdrop-blur-md">
      <div className="flex h-16 items-center px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <span className="text-xl font-bold text-neon-green flex items-center gap-2">
            🏹 ٱلُـ‘ـُسُـ‘ـُمُ🎭🏹 <span className="text-sm font-normal opacity-70 font-sans tracking-wide">CyberYemen</span>
          </span>
        </Link>
        
        <div className={clsx("flex flex-1 items-center gap-4", language === 'ar' ? 'mr-auto justify-end' : 'ml-auto justify-end')}>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium mr-4">
            <Link to="/dashboard" className="flex items-center gap-2 hover:text-neon-green transition-colors">
              <LayoutDashboard size={16} /> {t('nav.dashboard')}
            </Link>
            <Link to="/challenges" className="flex items-center gap-2 hover:text-neon-green transition-colors">
              <Terminal size={16} /> {t('nav.challenges')}
            </Link>
            <Link to="/leaderboard" className="flex items-center gap-2 hover:text-neon-green transition-colors">
              <Trophy size={16} /> {t('nav.leaderboard')}
            </Link>
            {role === 'Admin' && (
              <Link to="/admin" className="flex items-center gap-2 hover:text-neon-green transition-colors text-neon-green">
                <ShieldAlert size={16} /> Admin
              </Link>
            )}
          </div>

          <button onClick={toggleLang} className="flex items-center gap-2 rounded-md border border-border-dim px-3 py-1.5 text-xs font-mono hover:border-neon-green hover:text-neon-green transition-colors">
            <Globe className="h-4 w-4" />
            {language.toUpperCase()}
          </button>

          <button onClick={toggleTheme} className="flex items-center gap-2 rounded-md border border-border-dim p-1.5 text-xs font-mono hover:border-neon-green hover:text-neon-green transition-colors">
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          
          <div className="relative group">
            <div className="h-8 w-8 rounded-full border border-neon-green/50 bg-card-bg flex items-center justify-center cursor-pointer">
              <User className="h-4 w-4 text-neon-green" />
            </div>
            <div className="absolute top-full my-2 rtl:left-0 ltr:right-0 w-48 bg-panel border border-border-dim rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all flex flex-col p-2">
              <div className="text-xs font-mono text-text-dim mb-2 px-2 border-b border-border-dim pb-2">Simulate Role:</div>
              {['Trainee', 'Moderator', 'Admin'].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r as UserRole)}
                  className={clsx(
                    "text-left px-2 py-1.5 text-sm font-mono rounded hover:bg-dark-bg transition-colors",
                    role === r ? "text-neon-green font-bold" : "text-text-main"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
