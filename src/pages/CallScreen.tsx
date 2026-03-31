import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, ShieldAlert, Users, Plus, X, PhoneOff, Mic, Volume2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';

type Contact = {
  id: string;
  name: string;
  number: string;
  type: 'hotline' | 'personal';
  icon?: React.ReactNode;
};

const hotlines: Contact[] = [
  { id: 'h1', name: 'National Emergency', number: '911', type: 'hotline', icon: <ShieldAlert size={24} /> },
  { id: 'h2', name: 'Local Disaster Response', number: '(085) 342-1234', type: 'hotline', icon: <ShieldAlert size={24} /> },
  { id: 'h3', name: 'Barangay Emergency Office', number: '0912 345 6789', type: 'hotline', icon: <ShieldAlert size={24} /> },
];

const initialPersonalContacts: Contact[] = [
  { id: 'p1', name: 'Jane Doe (Spouse)', number: '+63 912 345 6789', type: 'personal', icon: <Users size={24} /> },
];

export default function CallScreen() {
  const navigate = useNavigate();
  const [personalContacts, setPersonalContacts] = useState<Contact[]>(() => {
    const saved = localStorage.getItem('flood_personal_contacts');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((c: any) => ({ ...c, icon: <Users size={24} /> }));
      } catch (e) {
        return initialPersonalContacts;
      }
    }
    return initialPersonalContacts;
  });
  
  const [activeCall, setActiveCall] = useState<Contact | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [isAddingContact, setIsAddingContact] = useState(false);
  const [newContactName, setNewContactName] = useState('');
  const [newContactNumber, setNewContactNumber] = useState('');

  useEffect(() => {
    // Save personal contacts to local storage whenever they change
    const contactsToSave = personalContacts.map(({ icon, ...rest }) => rest);
    localStorage.setItem('flood_personal_contacts', JSON.stringify(contactsToSave));
  }, [personalContacts]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeCall) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [activeCall]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startCall = (contact: Contact) => {
    setActiveCall(contact);
  };

  const endCall = () => {
    setActiveCall(null);
  };

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContactName.trim() || !newContactNumber.trim()) return;

    const newContact: Contact = {
      id: `p${Date.now()}`,
      name: newContactName.trim(),
      number: newContactNumber.trim(),
      type: 'personal',
      icon: <Users size={24} />
    };

    setPersonalContacts([...personalContacts, newContact]);
    setIsAddingContact(false);
    setNewContactName('');
    setNewContactNumber('');
  };

  const handleDeleteContact = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPersonalContacts(personalContacts.filter(c => c.id !== id));
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 pb-24">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-start cursor-pointer">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Emergency Call</h2>
      </div>

      <div className="px-4 pt-4 pb-6">
        <h3 className="text-2xl font-bold mb-2 text-red-500">Need Help?</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm">Tap any number below to initiate an emergency call.</p>
      </div>

      <div className="px-4 space-y-6">
        {/* Hotlines Section */}
        <section>
          <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Emergency Hotlines</h4>
          <div className="flex flex-col gap-3">
            {hotlines.map((contact) => (
              <button 
                key={contact.id}
                onClick={() => startCall(contact)}
                className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/30 rounded-2xl shadow-sm hover:border-red-500 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-red-100 dark:bg-red-500/20 text-red-500 flex items-center justify-center">
                    {contact.icon}
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-bold text-slate-900 dark:text-white">{contact.name}</span>
                    <span className="text-sm text-slate-500 dark:text-slate-400 font-mono">{contact.number}</span>
                  </div>
                </div>
                <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-red-500 group-hover:text-white flex items-center justify-center transition-colors">
                  <Phone size={20} />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Personal Contacts Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Personal Contacts</h4>
            <button 
              onClick={() => setIsAddingContact(true)}
              className="text-primary text-sm font-bold flex items-center gap-1 hover:underline"
            >
              <Plus size={16} /> Add New
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {personalContacts.length === 0 ? (
              <div className="p-6 text-center border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl text-slate-500">
                <p className="text-sm mb-2">No personal contacts added yet.</p>
                <button 
                  onClick={() => setIsAddingContact(true)}
                  className="text-primary font-bold text-sm hover:underline"
                >
                  Add an emergency contact
                </button>
              </div>
            ) : (
              personalContacts.map((contact) => (
                <div 
                  key={contact.id}
                  className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:border-primary transition-colors group"
                >
                  <button 
                    onClick={() => startCall(contact)}
                    className="flex items-center gap-4 flex-1 text-left"
                  >
                    <div className="size-12 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-500 flex items-center justify-center shrink-0">
                      {contact.icon}
                    </div>
                    <div className="flex flex-col items-start pr-2">
                      <span className="font-bold text-slate-900 dark:text-white line-clamp-1">{contact.name}</span>
                      <span className="text-sm text-slate-500 dark:text-slate-400 font-mono">{contact.number}</span>
                    </div>
                  </button>
                  <div className="flex items-center gap-2 shrink-0">
                    <button 
                      onClick={(e) => handleDeleteContact(contact.id, e)}
                      className="size-10 rounded-full text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10 flex items-center justify-center transition-colors"
                      aria-label="Delete contact"
                    >
                      <Trash2 size={18} />
                    </button>
                    <button 
                      onClick={() => startCall(contact)}
                      className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors"
                    >
                      <Phone size={20} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Add Contact Modal */}
      <AnimatePresence>
        {isAddingContact && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingContact(false)}
              className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 z-[101] rounded-t-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 max-w-md mx-auto">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add Contact</h2>
                  <button onClick={() => setIsAddingContact(false)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleAddContact} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Name</label>
                    <input 
                      type="text" 
                      id="name"
                      value={newContactName}
                      onChange={(e) => setNewContactName(e.target.value)}
                      placeholder="e.g. Jane Doe (Spouse)"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="number" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
                    <input 
                      type="tel" 
                      id="number"
                      value={newContactNumber}
                      onChange={(e) => setNewContactNumber(e.target.value)}
                      placeholder="e.g. +63 912 345 6789"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={!newContactName.trim() || !newContactNumber.trim()}
                    className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-colors mt-2 shadow-md shadow-primary/20"
                  >
                    Save Contact
                  </button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Simulated Calling Screen Overlay */}
      <AnimatePresence>
        {activeCall && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[200] bg-slate-900 text-white flex flex-col items-center justify-between py-16 px-6"
          >
            <div className="flex flex-col items-center mt-12">
              <div className="size-24 rounded-full bg-slate-800 flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 rounded-full border-4 border-slate-700 animate-ping opacity-20"></div>
                {activeCall.type === 'hotline' ? <ShieldAlert size={48} className="text-red-500" /> : <Users size={48} className="text-blue-500" />}
              </div>
              <h2 className="text-3xl font-bold mb-2 text-center">{activeCall.name}</h2>
              <p className="text-xl text-slate-400 font-mono mb-8">{activeCall.number}</p>
              <p className="text-lg font-mono text-slate-300">
                {callDuration > 0 ? formatTime(callDuration) : 'Calling...'}
              </p>
            </div>

            <div className="w-full max-w-xs flex flex-col gap-8">
              <div className="flex justify-around">
                <button className="flex flex-col items-center gap-2 text-slate-400 hover:text-white">
                  <div className="size-14 rounded-full bg-slate-800 flex items-center justify-center">
                    <Mic size={24} />
                  </div>
                  <span className="text-xs">Mute</span>
                </button>
                <button className="flex flex-col items-center gap-2 text-slate-400 hover:text-white">
                  <div className="size-14 rounded-full bg-slate-800 flex items-center justify-center">
                    <Volume2 size={24} />
                  </div>
                  <span className="text-xs">Speaker</span>
                </button>
              </div>

              <button 
                onClick={endCall}
                className="w-full py-4 rounded-full bg-red-500 hover:bg-red-600 text-white font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 transition-transform active:scale-95"
              >
                <PhoneOff size={24} />
                End Call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
