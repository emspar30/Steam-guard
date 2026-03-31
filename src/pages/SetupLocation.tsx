import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, MapPin } from 'lucide-react';
import React, { useState } from 'react';

export default function SetupLocation() {
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [barangay, setBarangay] = useState('');

  const handleNext = (e: React.MouseEvent) => {
    if (!city.trim() || !barangay.trim()) {
      e.preventDefault();
      // Optional: could show an error state here
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      <nav className="flex items-center justify-between p-4 bg-background-light dark:bg-background-dark">
        <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold leading-tight">Setup</h1>
        <div className="w-10"></div>
      </nav>

      <div className="flex flex-col gap-3 px-6 py-4">
        <div className="flex justify-between items-center">
          <span className="text-slate-700 dark:text-slate-300 text-sm font-medium">Profile Setup</span>
          <span className="text-slate-500 dark:text-slate-400 text-sm">1 of 4</span>
        </div>
        <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-1/4 rounded-full"></div>
        </div>
      </div>

      <main className="flex-1 px-6 pt-8 max-w-lg mx-auto w-full">
        <header className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">Where do you live?</h2>
          <p className="text-slate-500 dark:text-slate-400">Please provide your current location details to customize your experience.</p>
        </header>

        <form className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="city" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">
              City
            </label>
            <div className="relative">
              <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                id="city" 
                name="city" 
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter your city" 
                className="w-full h-14 pl-12 pr-4 rounded-xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="barangay" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">
              Barangay
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                id="barangay" 
                name="barangay" 
                value={barangay}
                onChange={(e) => setBarangay(e.target.value)}
                placeholder="Enter your barangay" 
                className="w-full h-14 pl-12 pr-4 rounded-xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all"
              />
            </div>
          </div>

          <div className="pt-4 opacity-50">
            <div className="w-full h-32 rounded-xl bg-primary/10 border-2 border-dashed border-primary/20 flex items-center justify-center overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80" 
                alt="Map" 
                className="w-full h-full object-cover grayscale opacity-40"
              />
            </div>
          </div>
        </form>
      </main>

      <footer className="p-6 max-w-lg mx-auto w-full mt-auto">
        <Link 
          to="/setup/household" 
          onClick={handleNext}
          className={`w-full h-14 font-bold rounded-xl transition-all flex items-center justify-center gap-2 group ${
            !city.trim() || !barangay.trim() 
              ? 'bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-not-allowed' 
              : 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20'
          }`}
        >
          <span>Next Step</span>
          <ArrowRight className={`transition-transform ${(!city.trim() || !barangay.trim()) ? '' : 'group-hover:translate-x-1'}`} size={20} />
        </Link>
        <p className="text-center text-xs text-slate-500 mt-4">Geographic Profile</p>
      </footer>
    </div>
  );
}
