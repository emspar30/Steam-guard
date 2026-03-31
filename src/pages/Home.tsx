import { Link } from 'react-router-dom';
import { MapPin, Bell, AlertTriangle, ArrowRight, Cloud, CloudRain, CloudLightning, Waves, Megaphone, ClipboardList, ShieldAlert, Map, CheckCircle2, PhoneCall, BookOpen } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { useState, useEffect } from 'react';

export default function Home() {
  const [checklistProgress, setChecklistProgress] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('flood_checklist');
    if (saved) {
      try {
        const categories = JSON.parse(saved);
        const total = categories.reduce((acc: number, cat: any) => acc + cat.tasks.length, 0);
        const completed = categories.reduce((acc: number, cat: any) => acc + cat.tasks.filter((t: any) => t.completed).length, 0);
        setChecklistProgress(Math.round((completed / total) * 100) || 0);
      } catch (e) {
        // ignore
      }
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 pb-24">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="text-primary" size={24} />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">Current Location</p>
              <h1 className="text-lg font-bold leading-none">Butuan City</h1>
            </div>
          </div>
          <Link to="/alerts" className="relative p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
            <Bell size={24} />
            <span className="absolute top-2 right-2 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full px-4 space-y-6">
        
        {/* Prepare Now Banner */}
        <section className="mt-4">
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-4 shadow-sm">
            <div className="size-10 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-500 flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-amber-700 dark:text-amber-500 text-lg leading-tight mb-1">Prepare Now</h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">Heavy rainfall expected in the next 12 hours. Complete your checklist to stay safe.</p>
              <Link to="/checklist" className="inline-flex items-center gap-2 text-sm font-bold text-amber-700 dark:text-amber-500 hover:text-amber-800 dark:hover:text-amber-400 transition-colors">
                Open Checklist <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Flood Risk Status Card */}
        <section>
          <div className="relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div 
              className="h-32 w-full bg-cover bg-center" 
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')" }}
            />
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Current Status</span>
                <span className="flex items-center gap-1 text-xs font-semibold text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30 px-2 py-0.5 rounded-full">
                  <AlertTriangle size={14} /> Moderate Risk
                </span>
              </div>
              <h2 className="text-xl font-bold mb-1">Moderate Flood Risk</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Water levels are rising in low-lying areas. Heavy rains expected in the next 3 hours.
              </p>
              <Link to="/map" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md shadow-primary/20">
                View Live Map
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Checklist Progress */}
        <section>
          <Link to="/checklist" className="block p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary/50 transition-colors group">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-primary" size={20} />
                <h3 className="font-bold text-slate-900 dark:text-white">Preparedness</h3>
              </div>
              <span className="text-sm font-bold text-primary">{checklistProgress}% Ready</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
              <div className="bg-primary h-full transition-all duration-500" style={{ width: `${checklistProgress}%` }}></div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Tap to continue your emergency checklist</p>
          </Link>
        </section>

        {/* Quick Actions */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-4 gap-3">
            <Link to="/report" className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-primary/5 transition-all group">
              <div className="size-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-sm">
                <Megaphone size={24} />
              </div>
              <span className="text-[11px] font-bold text-center">Report</span>
            </Link>
            <Link to="/guide" className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-primary/5 transition-all group">
              <div className="size-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform shadow-sm">
                <BookOpen size={24} />
              </div>
              <span className="text-[11px] font-bold text-center">Guide</span>
            </Link>
            <Link to="/call" className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-red-500/50 hover:bg-red-500/5 transition-all group">
              <div className="size-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform shadow-sm">
                <PhoneCall size={24} />
              </div>
              <span className="text-[11px] font-bold text-center">SOS Call</span>
            </Link>
            <Link to="/map" className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-primary/5 transition-all group">
              <div className="size-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform shadow-sm">
                <Map size={24} />
              </div>
              <span className="text-[11px] font-bold text-center">Evac Map</span>
            </Link>
          </div>
        </section>

        {/* Latest Alerts Preview */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Latest Alerts</h3>
            <Link to="/alerts" className="text-xs text-primary font-bold hover:underline">View All</Link>
          </div>
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-4 shadow-sm">
              <div className="size-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0">
                <AlertTriangle className="text-red-600 dark:text-red-400" size={20} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm font-bold">Red Rainfall Warning</span>
                  <span className="text-[10px] font-medium text-slate-500">10m ago</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">Severe flooding expected in low-lying areas. Evacuation is highly recommended for residents near the river.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <BottomNav />
    </div>
  );
}
