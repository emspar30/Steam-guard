import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, User, Phone, Heart } from 'lucide-react';
import { useState } from 'react';

export default function SetupContacts() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('');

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
          <p className="text-base font-medium leading-normal">Emergency Contacts</p>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-normal leading-normal">Step 3 of 4</p>
        </div>
        <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-2 overflow-hidden">
          <div className="h-full rounded-full bg-primary" style={{ width: '75%' }}></div>
        </div>
      </div>

      <div className="px-4 pt-5 pb-2">
        <h3 className="tracking-light text-2xl font-bold leading-tight text-left">Who should we contact?</h3>
        <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">Add a primary emergency contact. We'll notify them automatically if you report a severe emergency.</p>
      </div>

      <div className="flex flex-col gap-4 p-4 mt-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold tracking-tight">Full Name</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
              <User size={20} />
            </div>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jane Doe" 
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl py-3 pl-10 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold tracking-tight">Relationship</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
              <Heart size={20} />
            </div>
            <select 
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl py-3 pl-10 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
            >
              <option value="" disabled>Select relationship</option>
              <option value="spouse">Spouse / Partner</option>
              <option value="parent">Parent</option>
              <option value="sibling">Sibling</option>
              <option value="child">Child</option>
              <option value="friend">Friend</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold tracking-tight">Phone Number</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
              <Phone size={20} />
            </div>
            <input 
              type="tel" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+63 912 345 6789" 
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl py-3 pl-10 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
        </div>
      </div>

      <div className="flex-grow"></div>

      <div className="p-4 mt-auto">
        <Link 
          to="/setup/notifications" 
          onClick={(e) => {
            if (!name.trim() || !phone.trim()) {
              e.preventDefault();
            } else {
              localStorage.setItem('emergency_contact', JSON.stringify({ name, phone, relationship }));
            }
          }}
          className={`w-full h-14 font-bold rounded-xl transition-all flex items-center justify-center gap-2 group ${
            !name.trim() || !phone.trim() 
              ? 'bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-not-allowed' 
              : 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20'
          }`}
        >
          <span>Next</span>
          <ArrowRight className={`transition-transform ${(!name.trim() || !phone.trim()) ? '' : 'group-hover:translate-x-1'}`} size={20} />
        </Link>
        <p className="text-center text-slate-500 dark:text-slate-400 text-xs mt-4">You can add more contacts later in your profile.</p>
      </div>
      <div className="h-8"></div>
    </div>
  );
}
