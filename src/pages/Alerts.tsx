import { ArrowLeft, MoreVertical, Droplets, AlertTriangle, AlertOctagon, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';

export default function Alerts() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 justify-between max-w-md mx-auto w-full">
          <div 
            onClick={() => navigate(-1)}
            className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer transition-colors"
          >
            <ArrowLeft size={24} />
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">Alerts Center</h2>
          <div className="flex size-10 items-center justify-end">
            <button className="flex items-center justify-center rounded-full size-10 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <MoreVertical size={24} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto overflow-y-auto pb-24">
        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Today</h3>
            <button className="text-primary text-sm font-medium">Mark all as read</button>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-4 bg-white dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors cursor-pointer">
              <div className="flex items-center justify-center rounded-lg bg-primary/20 text-primary shrink-0 size-12">
                <Droplets size={24} />
              </div>
              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start">
                  <p className="text-base font-semibold leading-snug">Water levels rising in Ampayon drainage</p>
                  <span className="size-2 bg-primary rounded-full mt-2"></span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Sensor detected 15% increase in last 30 mins.</p>
                <p className="text-slate-400 dark:text-slate-500 text-xs font-medium mt-2">10 minutes ago</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors cursor-pointer">
              <div className="flex items-center justify-center rounded-lg bg-amber-500/20 text-amber-500 shrink-0 size-12">
                <AlertTriangle size={24} />
              </div>
              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start">
                  <p className="text-base font-semibold leading-snug">Possible flooding within 3 hours</p>
                  <span className="size-2 bg-amber-500 rounded-full mt-2"></span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Moderate risk detected based on current precipitation.</p>
                <p className="text-slate-400 dark:text-slate-500 text-xs font-medium mt-2">2 hours ago</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors cursor-pointer border-l-4 border-l-red-500">
              <div className="flex items-center justify-center rounded-lg bg-red-500/20 text-red-500 shrink-0 size-12">
                <AlertOctagon size={24} />
              </div>
              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start">
                  <p className="text-base font-bold leading-snug">Severe flood warning</p>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Immediate action required. Water levels at critical stage.</p>
                <p className="text-slate-400 dark:text-slate-500 text-xs font-medium mt-2">4 hours ago</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4 mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Yesterday</h3>
          </div>

          <div className="flex items-start gap-4 bg-white/50 dark:bg-slate-900/30 p-4 rounded-xl border border-slate-200 dark:border-slate-800/50 opacity-80">
            <div className="flex items-center justify-center rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-500 shrink-0 size-12">
              <Info size={24} />
            </div>
            <div className="flex flex-col flex-1">
              <p className="text-base font-medium leading-snug">Weather update: Clear skies</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">No flood risks anticipated for the next 24 hours.</p>
              <p className="text-slate-400 dark:text-slate-500 text-xs font-medium mt-2">Yesterday, 09:15 AM</p>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
