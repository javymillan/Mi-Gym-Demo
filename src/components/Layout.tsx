import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Dumbbell, Apple, CreditCard, ShieldAlert, LogOut, Rocket, Sun, Moon, Globe, User, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export default function Layout() {
  const { language, setLanguage, theme, toggleTheme, role, toggleRole, t } = useApp();

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: t('dashboard'), roles: ['client'] },
    { path: '/workout', icon: Dumbbell, label: t('workouts'), roles: ['client'] },
    { path: '/nutrition', icon: Apple, label: t('nutrition'), roles: ['client'] },
    { path: '/billing', icon: CreditCard, label: t('billing'), roles: ['client'] },
    { path: '/admin', icon: ShieldAlert, label: t('admin'), roles: ['admin'] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(role));

  const handleLogout = () => {
    toast.info(language === 'es' ? 'Cerrando sesión...' : 'Logging out...');
  };

  const handleToggleRole = () => {
    toggleRole();
    toast.success(role === 'client' ? t('admin_mode') : t('client_mode'));
  };

  return (
    <div className="flex h-screen bg-bg-dark text-slate-100 font-sans overflow-hidden selection:bg-primary selection:text-bg-dark">
      {/* Sidebar */}
      <aside className="w-72 flex flex-col border-r border-primary/10 bg-card-dark p-6 justify-between shrink-0 hidden lg:flex">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3 text-primary px-2">
            <Rocket className="w-8 h-8" />
            <h2 className="text-2xl font-black tracking-tighter uppercase italic">Antigravity</h2>
          </div>
          <nav className="flex flex-col gap-2">
            {filteredNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors group ${
                    isActive
                      ? 'bg-primary/20 text-primary border border-primary/20'
                      : 'text-slate-400 hover:bg-primary/10 hover:text-primary'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 px-2 mb-2">
            <div className="flex items-center justify-between">
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button 
                onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-xs font-bold"
              >
                <Globe className="w-4 h-4" />
                {language === 'es' ? 'EN' : 'ES'}
              </button>
            </div>
            <button 
              onClick={handleToggleRole}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all font-black text-[10px] uppercase tracking-[0.2em]"
            >
              {role === 'client' ? <ShieldCheck className="w-4 h-4" /> : <User className="w-4 h-4" />}
              {role === 'client' ? t('admin_mode') : t('client_mode')}
            </button>
          </div>
          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 overflow-hidden shrink-0">
              <img src="https://i.pravatar.cc/150?u=alex" alt="User" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <p className="text-sm font-bold truncate text-slate-100">Alex Rivera</p>
              <p className="text-xs text-primary/70">{role === 'admin' ? t('super_admin') : t('pro_member')}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="ml-auto text-slate-400 hover:text-white"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden bg-bg-dark/50">
        <Outlet />
      </main>
    </div>
  );
}
