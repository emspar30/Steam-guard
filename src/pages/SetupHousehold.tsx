import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Home, Building, Building2, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

export default function SetupHousehold() {
  const navigate = useNavigate();
  const [residents, setResidents] = useState(3);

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
          <p className="text-base font-medium leading-normal">Household Details</p>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-normal leading-normal">Step 2 of 4</p>
        </div>
        <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-2 overflow-hidden">
          <div className="h-full rounded-full bg-primary" style={{ width: '50%' }}></div>
        </div>
      </div>

      <div className="px-4 pt-5 pb-2">
        <h3 className="tracking-light text-2xl font-bold leading-tight text-left">Tell us about your household.</h3>
        <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">This helps us personalize your experience and optimize energy suggestions.</p>
      </div>

      <h3 className="text-lg font-bold leading-tight tracking-tight px-4 pb-2 pt-6">House Type</h3>
      <div className="flex flex-col gap-3 p-4">
        <label className="flex items-center gap-4 rounded-xl border border-solid border-slate-200 dark:border-slate-700 p-4 flex-row-reverse cursor-pointer hover:border-primary transition-colors group">
          <input type="radio" name="house-type" defaultChecked className="h-5 w-5 border-2 border-slate-300 dark:border-slate-600 text-primary focus:ring-primary" />
          <div className="flex grow items-center gap-3">
            <Home className="text-slate-500 dark:text-slate-400 group-has-[:checked]:text-primary" size={24} />
            <p className="text-sm font-medium leading-normal">1 Floor House</p>
          </div>
        </label>
        
        <label className="flex items-center gap-4 rounded-xl border border-solid border-slate-200 dark:border-slate-700 p-4 flex-row-reverse cursor-pointer hover:border-primary transition-colors group">
          <input type="radio" name="house-type" className="h-5 w-5 border-2 border-slate-300 dark:border-slate-600 text-primary focus:ring-primary" />
          <div className="flex grow items-center gap-3">
            <Building className="text-slate-500 dark:text-slate-400 group-has-[:checked]:text-primary" size={24} />
            <p className="text-sm font-medium leading-normal">2 Floor House</p>
          </div>
        </label>
        
        <label className="flex items-center gap-4 rounded-xl border border-solid border-slate-200 dark:border-slate-700 p-4 flex-row-reverse cursor-pointer hover:border-primary transition-colors group">
          <input type="radio" name="house-type" className="h-5 w-5 border-2 border-slate-300 dark:border-slate-600 text-primary focus:ring-primary" />
          <div className="flex grow items-center gap-3">
            <Building2 className="text-slate-500 dark:text-slate-400 group-has-[:checked]:text-primary" size={24} />
            <p className="text-sm font-medium leading-normal">Apartment</p>
          </div>
        </label>
      </div>

      <h3 className="text-lg font-bold leading-tight tracking-tight px-4 pb-2 pt-6">Number of residents</h3>
      <div className="px-4 pb-8">
        <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
          <button 
            onClick={() => setResidents(Math.max(1, residents - 1))}
            className="flex items-center justify-center size-10 rounded-lg bg-white dark:bg-slate-700 shadow-sm text-primary"
          >
            <Minus size={20} />
          </button>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold">{residents}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">People</span>
          </div>
          <button 
            onClick={() => setResidents(residents + 1)}
            className="flex items-center justify-center size-10 rounded-lg bg-primary shadow-sm text-white"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      <div className="flex-grow"></div>

      <div className="p-4 mt-auto">
        <Link to="/setup/contacts" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
          <span>Next</span>
          <ArrowRight size={20} />
        </Link>
        <p className="text-center text-slate-500 dark:text-slate-400 text-xs mt-4">You can change these settings later in your profile.</p>
      </div>
      <div className="h-8"></div>
    </div>
  );
}
