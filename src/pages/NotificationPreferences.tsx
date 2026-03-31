import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BellRing, Smartphone, Mail, PhoneCall } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function NotificationPreferences() {
  const navigate = useNavigate();
  const [push, setPush] = useState(true);
  const [sms, setSms] = useState(true);
  const [email, setEmail] = useState(false);
  const [voice, setVoice] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('notification_preferences');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPush(parsed.push ?? true);
        setSms(parsed.sms ?? true);
        setEmail(parsed.email ?? false);
        setVoice(parsed.voice ?? false);
      } catch (e) {
        console.error('Failed to parse notification preferences', e);
      }
    }
  }, []);

  const savePreferences = (newPrefs: any) => {
    localStorage.setItem('notification_preferences', JSON.stringify(newPrefs));
  };

  const handleToggle = (key: string, value: boolean) => {
    const newPrefs = { push, sms, email, voice, [key]: value };
    if (key === 'push') setPush(value);
    if (key === 'sms') setSms(value);
    if (key === 'email') setEmail(value);
    if (key === 'voice') setVoice(value);
    savePreferences(newPrefs);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-start cursor-pointer">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Notifications</h2>
      </div>

      <div className="px-4 pt-6 pb-2">
        <h3 className="tracking-light text-2xl font-bold leading-tight text-left">Alert Preferences</h3>
        <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">Choose how you want to receive critical flood warnings and evacuation notices.</p>
      </div>

      <div className="flex flex-col gap-4 p-4 mt-4">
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
            <input type="checkbox" className="sr-only" checked={push} onChange={(e) => handleToggle('push', e.target.checked)} />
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
            <input type="checkbox" className="sr-only" checked={sms} onChange={(e) => handleToggle('sms', e.target.checked)} />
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
            <input type="checkbox" className="sr-only" checked={voice} onChange={(e) => handleToggle('voice', e.target.checked)} />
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
            <input type="checkbox" className="sr-only" checked={email} onChange={(e) => handleToggle('email', e.target.checked)} />
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${email ? 'translate-x-6' : 'translate-x-1'}`} />
          </div>
        </label>
      </div>
    </div>
  );
}
