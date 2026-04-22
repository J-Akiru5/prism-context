import { Link, Outlet, useLocation } from 'react-router-dom';
import { User } from 'firebase/auth';
import { logout } from '../lib/firebase';
import { Menu, Box, BarChart3, Terminal, Settings, LogOut } from 'lucide-react';
import { Logo } from '../components/Logo';
import { cn } from '../lib/utils';

export const DashboardLayout = ({ user }: { user: User }) => {
  const location = useLocation();
  
  const navItems = [
    { path: '/dashboard', icon: Menu, label: 'Dashboard' },
    { path: '/projects', icon: Box, label: 'Projects' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/console', icon: Terminal, label: 'Console' },
  ];

  return (
    <div className="h-screen w-full flex flex-col bg-[#0b0b0c] relative overflow-hidden text-sm font-sans">
      <div className="absolute inset-0 prism-grid opacity-30 pointer-events-none" />
      
      {/* Header */}
      <header className="h-14 border-b border-white/10 flex items-center justify-between px-6 z-10 glass">
        <div className="flex items-center gap-4">
          <Logo className="w-5 h-5" />
          <div className="flex items-center gap-3">
            <span className="font-bold tracking-[0.2em] text-white uppercase mt-0.5">Syntaxure Labs</span>
            <span className="text-[10px] text-white/30 border-l border-white/10 pl-3 uppercase font-bold tracking-widest hidden sm:inline-block mt-1">
              Prism Context Engine
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] text-green-500/80 font-mono font-bold tracking-wider uppercase">SYNCED: ASIA-SE1</span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
               <div className="text-[10px] font-bold text-white tracking-widest uppercase truncate max-w-[120px]">{user.displayName}</div>
               <div className="text-[8px] text-white/30 font-mono uppercase">{user.email?.split('@')[0]}</div>
            </div>
            <div className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center font-bold text-[10px] text-white overflow-hidden">
               {user.photoURL ? <img src={user.photoURL} alt={user.displayName || 'U'} referrerPolicy="no-referrer" /> : user.displayName?.charAt(0) || 'U'}
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden z-10">
        {/* Navigation Sidebar */}
        <aside className="w-16 border-r border-white/10 flex flex-col items-center py-8 gap-8 glass">
          <div className="p-2 rounded bg-white/5 text-white active:bg-white/10 cursor-pointer shadow-inner mb-2">
            <Logo className="w-4 h-4 opacity-50" />
          </div>
          
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} className={cn(
              "p-2 rounded transition-colors cursor-pointer group relative",
              location.pathname === item.path ? "bg-white/10 text-white shadow-inner" : "text-white/40 hover:text-white"
            )}>
              <item.icon size={18} />
              <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.label}
              </div>
            </Link>
          ))}
          
          <div className="mt-auto flex flex-col gap-6 items-center">
            <Link to="/settings" className={cn(
              "p-2 transition-colors cursor-pointer group relative border-t border-white/10 pt-6",
              location.pathname === '/settings' ? "text-white" : "text-white/40 hover:text-white"
            )}>
              <Settings size={18} />
              <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                Settings
              </div>
            </Link>
            <button 
              onClick={logout}
              className="p-2 text-white/40 hover:text-[#ff3e3e] transition-colors group relative"
            >
              <LogOut size={18} />
              <div className="absolute left-full ml-4 px-2 py-1 bg-[#ff3e3e] text-white text-[10px] font-bold uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                Disconnect
              </div>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-black/20">
          <Outlet context={{ user }} />
        </main>
      </div>
    </div>
  );
};
