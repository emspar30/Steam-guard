import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, ChevronRight, MessageCircle, Phone, Mail } from 'lucide-react';

export default function HelpCenter() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-start cursor-pointer">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Help Center</h2>
      </div>

      <div className="px-4 pt-6 pb-12 space-y-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={20} className="text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700 rounded-xl leading-5 bg-white dark:bg-slate-900 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-colors"
            placeholder="Search for help..."
          />
        </div>

        <section>
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 px-2">Frequently Asked Questions</h3>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <button className="w-full p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left">
              <span className="font-medium text-slate-700 dark:text-slate-300">How do I update my location?</span>
              <ChevronRight size={20} className="text-slate-400 shrink-0" />
            </button>
            <button className="w-full p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left">
              <span className="font-medium text-slate-700 dark:text-slate-300">What do the alert levels mean?</span>
              <ChevronRight size={20} className="text-slate-400 shrink-0" />
            </button>
            <button className="w-full p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left">
              <span className="font-medium text-slate-700 dark:text-slate-300">How do I add emergency contacts?</span>
              <ChevronRight size={20} className="text-slate-400 shrink-0" />
            </button>
            <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left">
              <span className="font-medium text-slate-700 dark:text-slate-300">Why am I not receiving notifications?</span>
              <ChevronRight size={20} className="text-slate-400 shrink-0" />
            </button>
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 px-2">Contact Us</h3>
          <div className="grid grid-cols-1 gap-3">
            <button className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-primary/50 transition-colors text-left">
              <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MessageCircle size={20} />
              </div>
              <div>
                <p className="font-bold">Live Chat</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Available 24/7 for emergencies</p>
              </div>
            </button>
            
            <button className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-primary/50 transition-colors text-left">
              <div className="size-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-bold">Call Support</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">1-800-STREAM-GD</p>
              </div>
            </button>

            <button className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-primary/50 transition-colors text-left">
              <div className="size-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <p className="font-bold">Email Us</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">support@streamguard.app</p>
              </div>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
