import { ArrowLeft, Phone, MapPin, Navigation, Building2, Activity, ShieldPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';

export default function Resources() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      <header className="flex items-center bg-background-light dark:bg-background-dark p-4 justify-between sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800">
        <div 
          onClick={() => navigate(-1)}
          className="flex size-10 items-center justify-center cursor-pointer"
        >
          <ArrowLeft size={24} />
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">Emergency Resources</h2>
        <div className="flex size-10 items-center justify-center">
          <button className="text-primary">
            <Phone size={24} />
          </button>
        </div>
      </header>

      <div className="px-4 py-3 max-w-md mx-auto w-full">
        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <div 
            className="absolute inset-0 bg-slate-200 dark:bg-slate-800 flex items-center justify-center bg-cover bg-center" 
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')" }}
          >
          </div>
          <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-background-dark/90 p-2 rounded-lg shadow-lg flex flex-col gap-2">
            <MapPin className="text-slate-600 dark:text-slate-400" size={20} />
          </div>
        </div>
      </div>

      <div className="sticky top-[73px] bg-background-light dark:bg-background-dark z-40 max-w-md mx-auto w-full">
        <div className="flex border-b border-slate-200 dark:border-slate-800 px-4 overflow-x-auto no-scrollbar">
          <button className="flex shrink-0 flex-col items-center justify-center border-b-[3px] border-primary text-primary pb-3 pt-4 px-2">
            <p className="text-sm font-bold tracking-tight">Hospitals</p>
          </button>
          <button className="flex shrink-0 flex-col items-center justify-center border-b-[3px] border-transparent text-slate-500 dark:text-slate-400 pb-3 pt-4 px-4">
            <p className="text-sm font-bold tracking-tight">Pharmacies</p>
          </button>
          <button className="flex shrink-0 flex-col items-center justify-center border-b-[3px] border-transparent text-slate-500 dark:text-slate-400 pb-3 pt-4 px-4">
            <p className="text-sm font-bold tracking-tight">Evacuation</p>
          </button>
        </div>
      </div>

      <main className="flex-1 px-4 py-4 space-y-4 mb-20 max-w-md mx-auto w-full">
        <h3 className="text-lg font-bold tracking-tight">Nearby Hospitals</h3>
        
        <div className="bg-white dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700/50 flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div className="flex gap-3">
              <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Building2 size={24} />
              </div>
              <div>
                <h4 className="font-bold text-base">City General Hospital</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">24/7 Emergency Care</p>
              </div>
            </div>
            <span className="text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded">Open</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <Navigation size={14} />
            <span>1.2 miles away</span>
            <span className="mx-1 text-slate-400">•</span>
            <MapPin size={14} />
            <span>123 Medical Plaza Dr.</span>
          </div>
          <div className="flex gap-2 pt-2">
            <button className="flex-1 bg-primary text-white font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm hover:opacity-90 transition-opacity">
              <Navigation size={16} /> Navigate
            </button>
            <button className="px-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300">
              <Phone size={16} />
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700/50 flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div className="flex gap-3">
              <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Activity size={24} />
              </div>
              <div>
                <h4 className="font-bold text-base">St. Jude Medical Center</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Trauma Level II</p>
              </div>
            </div>
            <span className="text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded">Open</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <Navigation size={14} />
            <span>2.8 miles away</span>
            <span className="mx-1 text-slate-400">•</span>
            <MapPin size={14} />
            <span>455 Health Way Blvd.</span>
          </div>
          <div className="flex gap-2 pt-2">
            <button className="flex-1 bg-primary text-white font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm hover:opacity-90 transition-opacity">
              <Navigation size={16} /> Navigate
            </button>
            <button className="px-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300">
              <Phone size={16} />
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700/50 flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div className="flex gap-3">
              <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <ShieldPlus size={24} />
              </div>
              <div>
                <h4 className="font-bold text-base">Northside Urgent Care</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Non-emergency Care</p>
              </div>
            </div>
            <span className="text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-1 rounded">15m wait</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <Navigation size={14} />
            <span>3.5 miles away</span>
            <span className="mx-1 text-slate-400">•</span>
            <MapPin size={14} />
            <span>89 Oak St. Ste 100</span>
          </div>
          <div className="flex gap-2 pt-2">
            <button className="flex-1 bg-primary text-white font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm hover:opacity-90 transition-opacity">
              <Navigation size={16} /> Navigate
            </button>
            <button className="px-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300">
              <Phone size={16} />
            </button>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
