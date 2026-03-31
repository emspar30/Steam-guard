import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BellRing, Smartphone, Mail, PhoneCall, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../hooks/useTheme';

export default function SetupNotifications() {
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const [push, setPush] = useState(true);
  const [sms, setSms] = useState(true);
  const [email, setEmail] = useState(false);
  const [voice, setVoice] = useState(false);

  const handleComplete = () => {
    localStorage.setItem('notification_preferences', JSON.stringify({ push, sms, email, voice }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-start cursor-pointer">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">User Setup</h2>
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="flex gap-6 justify-between items-center">
          <p className="text-base font-medium leading-normal">Preferences</p>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-normal leading-normal">Step 4 of 4</p>
        </div>
        <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-2 overflow-hidden">
          <div className="h-full rounded-full bg-primary" style={{ width: '100%' }}></div>
        </div>
      </div>

      <div className="px-4 pt-5 pb-2">
        <h3 className="tracking-light text-2xl font-bold leading-tight text-left">Finalize your settings</h3>
        <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">Choose how you want to receive critical flood warnings and set your app theme.</p>
      </div>

      <div className="flex flex-col gap-4 p-4 mt-4">
        <label className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center">
              {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold">Dark Mode</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Toggle app appearance</span>
            </div>
          </div>
          <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isDarkMode ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}>
            <input type="checkbox" className="sr-only" checked={isDarkMode} onChange={toggleTheme} />
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-1'}`} />
          </div>
        </label>

        <div className="h-px w-full bg-slate-200 dark:bg-slate-800 my-2"></div>

        <label className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <BellRing size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold">Push Notifications</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Instant alerts on your device</span>
            </div>
          </div>
          <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${push ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}>
            <input type="checkbox" className="sr-only" checked={push} onChange={() => setPush(!push)} />
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${push ? 'translate-x-6' : 'translate-x-1'}`} />
          </div>
        </label>

        <label className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
              <Smartphone size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold">SMS Alerts</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Text messages for offline access</span>
            </div>
          </div>
          <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${sms ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}>
            <input type="checkbox" className="sr-only" checked={sms} onChange={() => setSms(!sms)} />
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${sms ? 'translate-x-6' : 'translate-x-1'}`} />
          </div>
        </label>

        <label className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <PhoneCall size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold">Automated Calls</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Voice calls for severe warnings</span>
            </div>
          </div>
          <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${voice ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}>
            <input type="checkbox" className="sr-only" checked={voice} onChange={() => setVoice(!voice)} />
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${voice ? 'translate-x-6' : 'translate-x-1'}`} />
          </div>
        </label>

        <label className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Mail size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold">Email Updates</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Daily weather summaries</span>
            </div>
          </div>
          <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${email ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}>
            <input type="checkbox" className="sr-only" checked={email} onChange={() => setEmail(!email)} />
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${email ? 'translate-x-6' : 'translate-x-1'}`} />
          </div>
        </label>
      </div>

      <div className="flex-grow"></div>

      <div className="p-4 mt-auto">
        <Link 
          to="/home" 
          onClick={handleComplete}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
        >
          <span>Complete Setup</span>
          <ArrowRight size={20} />
        </Link>
        <p className="text-center text-slate-500 dark:text-slate-400 text-xs mt-4">You're all set to use StreamGuard.</p>
      </div>
      <div className="h-8"></div>
    </div>
  );
}
