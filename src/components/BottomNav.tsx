import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Map, PhoneCall, BookOpen, Menu as MenuIcon, User, MessageSquare, Bell, Settings, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getIconClass = (path: string) => 
    cn(
      "flex flex-col items-center gap-1 transition-colors relative",
      location.pathname === path 
        ? "text-primary" 
        : "text-slate-500 dark:text-slate-400 hover:text-primary"
    );

  const handleMenuClick = () => {
    setIsMenuOpen(true);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navigateTo = (path: string) => {
    closeMenu();
    navigate(path);
  };

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-6 pb-safe-area pt-2 h-[72px]">
        <div className="max-w-md mx-auto flex justify-between items-center h-full relative">
          
          <Link to="/home" className={getIconClass('/home')}>
            <Home size={24} className={location.pathname === '/home' ? 'fill-current' : ''} />
            <span className="text-[10px] font-bold mt-1">Home</span>
          </Link>
          
          <Link to="/map" className={getIconClass('/map')}>
            <Map size={24} className={location.pathname === '/map' ? 'fill-current' : ''} />
            <span className="text-[10px] font-bold mt-1">Map</span>
          </Link>

          {/* Center FAB for Call */}
          <div className="relative flex flex-col items-center justify-center -mt-8">
            <Link 
              to="/call" 
              className="flex items-center justify-center size-14 rounded-full bg-red-500 text-white shadow-lg shadow-red-500/30 border-4 border-white dark:border-slate-950 hover:bg-red-600 transition-transform active:scale-95"
            >
              <PhoneCall size={24} className={location.pathname === '/call' ? 'fill-current' : ''} />
            </Link>
            <span className={cn("text-[10px] font-bold mt-1", location.pathname === '/call' ? "text-red-500" : "text-slate-500 dark:text-slate-400")}>Call</span>
          </div>

          <Link to="/guide" className={getIconClass('/guide')}>
            <BookOpen size={24} className={location.pathname === '/guide' ? 'fill-current' : ''} />
            <span className="text-[10px] font-bold mt-1">Guide</span>
          </Link>

          <button onClick={handleMenuClick} className={cn("flex flex-col items-center gap-1 transition-colors", isMenuOpen ? "text-primary" : "text-slate-500 dark:text-slate-400 hover:text-primary")}>
            <MenuIcon size={24} />
            <span className="text-[10px] font-bold mt-1">Menu</span>
          </button>
        </div>
      </nav>

      {/* Menu Drawer Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 z-[101] rounded-t-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-4 pb-8 max-w-md mx-auto">
                <div className="w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-6"></div>
                
                <div className="flex justify-between items-center mb-6 px-2">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Menu</h2>
                  <button onClick={closeMenu} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
                    <X size={24} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => navigateTo('/profile')} className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-colors">
                    <div className="size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      <User size={24} />
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Profile</span>
                  </button>

                  <button onClick={() => navigateTo('/feed')} className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-colors">
                    <div className="size-12 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
                      <MessageSquare size={24} />
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Community</span>
                  </button>

                  <button onClick={() => navigateTo('/alerts')} className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-colors">
                    <div className="size-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center">
                      <Bell size={24} />
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Alerts</span>
                  </button>

                  <button onClick={() => navigateTo('/checklist')} className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-colors">
                    <div className="size-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                      <BookOpen size={24} />
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Checklist</span>
                  </button>

                  <button onClick={() => navigateTo('/settings')} className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-colors">
                    <div className="size-12 rounded-full bg-slate-500/10 text-slate-500 dark:text-slate-400 flex items-center justify-center">
                      <Settings size={24} />
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Settings</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
