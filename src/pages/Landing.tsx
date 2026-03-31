import { Link } from 'react-router-dom';
import { Waves, Search, Menu, ArrowRight, Bell, Map, HeartPulse } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="flex items-center justify-between px-6 py-4 bg-background-light dark:bg-background-dark/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Waves size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">StreamGuard</span>
        </div>
      </nav>

      <main className="flex-1 flex flex-col max-w-5xl mx-auto w-full">
        <div className="w-full p-4 lg:p-8">
          <div className="relative overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800 aspect-[16/9] flex items-end">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1547683905-f30e61220b22?auto=format&fit=crop&q=80')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent"></div>
            <div className="relative p-6 w-full h-full flex flex-col justify-end">
              <div className="flex items-center gap-4 mb-2 bg-background-dark/40 backdrop-blur-md p-4 rounded-2xl border border-white/10 w-fit">
                <div className="relative flex items-center justify-center size-8">
                  <span className="absolute w-12 h-12 bg-primary/30 rounded-full animate-ping"></span>
                  <span className="absolute w-8 h-8 bg-primary/50 rounded-full animate-pulse"></span>
                  <span className="relative w-4 h-4 bg-primary rounded-full border-2 border-white"></span>
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-lg tracking-wide drop-shadow-md">
                    Live Monitoring Active
                  </span>
                  <span className="text-slate-200 text-xs font-medium flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_5px_rgba(74,222,128,0.8)]"></span>
                    System Nominal • 1,204 Sensors Online
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 pb-12 text-center flex flex-col items-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white leading-tight tracking-tight mb-4 max-w-2xl">
            Stay Ahead of Floods in Your Area
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mb-8 leading-relaxed">
            Real-time monitoring and disaster preparedness at your fingertips. Protect your home and community with precision data.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
            <Link to="/setup/location" className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/25">
              <span>Get Started</span>
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 w-full text-left">
            <div className="p-6 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
              <Bell className="text-primary mb-3" size={32} />
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">Instant Alerts</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Receive push notifications when water levels rise near you.</p>
            </div>
            <div className="p-6 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
              <Map className="text-primary mb-3" size={32} />
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">Risk Maps</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Interactive heatmaps showing flood-prone zones in real-time.</p>
            </div>
            <div className="p-6 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
              <HeartPulse className="text-primary mb-3" size={32} />
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">Preparedness</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Step-by-step guides for emergency scenarios and evacuations.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-auto p-6 border-t border-slate-200 dark:border-slate-800">
        <div className="flex justify-between items-center max-w-5xl mx-auto">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-500 text-sm">
            <Map size={16} />
            <span>Monitoring active in Manhattan area</span>
          </div>
          <div className="flex gap-4">
            <Link to="/privacy" className="text-xs text-slate-400 hover:text-primary uppercase tracking-widest font-bold">Privacy</Link>
            <Link to="/help" className="text-xs text-slate-400 hover:text-primary uppercase tracking-widest font-bold">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
