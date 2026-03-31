import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, MapPin, Phone, Shield, Edit2, LogOut, Users } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { useState, useEffect } from 'react';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const [emergencyContact, setEmergencyContact] = useState<{name: string, phone: string, relationship: string} | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('emergency_contact');
    if (saved) {
      try {
        setEmergencyContact(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse emergency contact', e);
      }
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 pb-24">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-start cursor-pointer">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Profile</h2>
      </div>

      <div className="px-4 pt-8 pb-6 flex flex-col items-center">
        <div className="relative mb-4">
          <div className="size-24 rounded-full bg-primary/10 border-4 border-white dark:border-slate-900 flex items-center justify-center text-primary shadow-lg">
            <User size={48} />
          </div>
          <button className="absolute bottom-0 right-0 size-8 bg-primary text-white rounded-full flex items-center justify-center shadow-md border-2 border-white dark:border-slate-900">
            <Edit2 size={14} />
          </button>
        </div>
        <h3 className="text-2xl font-bold">Juan Dela Cruz</h3>
        <p className="text-slate-500 dark:text-slate-400">juan.delacruz@example.com</p>
      </div>

      <div className="px-4 space-y-4">
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Location</p>
                <p className="font-bold">Ampayon, Butuan City</p>
              </div>
            </div>
          </div>
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-green-50 dark:bg-green-500/10 text-green-500 flex items-center justify-center">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Phone</p>
                <p className="font-bold">+63 912 345 6789</p>
              </div>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-purple-50 dark:bg-purple-500/10 text-purple-500 flex items-center justify-center">
                <Shield size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Emergency Role</p>
                <p className="font-bold">Civilian</p>
              </div>
            </div>
          </div>
        </section>

        {emergencyContact && (
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-500 flex items-center justify-center">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Emergency Contact</p>
                  <p className="font-bold">{emergencyContact.name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{emergencyContact.relationship} • {emergencyContact.phone}</p>
                </div>
              </div>
            </div>
          </section>
        )}

        <button className="w-full p-4 rounded-2xl bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-500 font-bold flex items-center justify-center gap-2 border border-red-100 dark:border-red-500/20 hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors">
          <LogOut size={20} />
          Sign Out
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
