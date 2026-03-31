import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Droplets, Zap, Home, AlertTriangle, ShieldCheck, CheckCircle2, Info } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { motion, AnimatePresence } from 'motion/react';

type GuideSection = {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: string[];
};

const guideData: GuideSection[] = [
  {
    id: 'before',
    title: 'Before a Flood',
    icon: <ShieldCheck size={24} className="text-blue-500" />,
    content: [
      'Prepare an emergency kit with food, water, and medicine for at least 3 days.',
      'Charge all mobile devices and power banks.',
      'Move essential items and appliances to higher ground.',
      'Know your local evacuation routes and centers.',
      'Secure important documents in waterproof containers.'
    ]
  },
  {
    id: 'during',
    title: 'During a Flood',
    icon: <AlertTriangle size={24} className="text-amber-500" />,
    content: [
      'Do not walk, swim, or drive through floodwaters. Turn Around, Don\'t Drown!',
      'Turn off electricity at the main breaker if water enters your home.',
      'Move to higher ground immediately if instructed to evacuate.',
      'Stay tuned to local news and weather alerts via battery-powered radio or phone.',
      'Avoid contact with floodwater, which may be contaminated or electrically charged.'
    ]
  },
  {
    id: 'after',
    title: 'After a Flood',
    icon: <CheckCircle2 size={24} className="text-green-500" />,
    content: [
      'Return home only when authorities say it is safe.',
      'Do not use water that could be contaminated to wash dishes, brush teeth, or prepare food.',
      'Wear protective clothing (rubber boots, gloves) when cleaning up.',
      'Check for structural damage before entering buildings.',
      'Document property damage with photos for insurance claims.'
    ]
  }
];

const scenarios = [
  {
    title: 'Water entering your house',
    icon: <Home size={24} className="text-red-500" />,
    action: 'Turn off main power immediately. Move to the highest floor or roof. Call for rescue if trapped.'
  },
  {
    title: 'Stuck in a vehicle',
    icon: <AlertTriangle size={24} className="text-amber-500" />,
    action: 'If water is rising around your car, abandon it immediately and move to higher ground.'
  },
  {
    title: 'Need Evacuation',
    icon: <Droplets size={24} className="text-blue-500" />,
    action: 'Grab your Go-Bag. Lock doors. Follow designated evacuation routes. Do not take shortcuts.'
  },
  {
    title: 'Power Outage',
    icon: <Zap size={24} className="text-yellow-500" />,
    action: 'Use flashlights, not candles. Keep refrigerator doors closed to preserve food.'
  }
];

export default function GuideScreen() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<string | null>('before');
  const [activeScenario, setActiveScenario] = useState<number | null>(null);

  const toggleSection = (id: string) => {
    setActiveSection(activeSection === id ? null : id);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 pb-24">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-start cursor-pointer">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Survival Guide</h2>
      </div>

      <div className="px-4 pt-6 pb-4">
        <h3 className="text-2xl font-bold mb-2 text-primary flex items-center gap-2">
          <BookOpen size={28} /> Flood Preparedness
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm">Essential information to keep you and your family safe before, during, and after a flood.</p>
      </div>

      <div className="px-4 space-y-6">
        {/* Timeline Guide Section */}
        <section>
          <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Phases of a Flood</h4>
          <div className="flex flex-col gap-3">
            {guideData.map((section) => (
              <div key={section.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center justify-between p-4 focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                      {section.icon}
                    </div>
                    <span className="font-bold text-lg">{section.title}</span>
                  </div>
                  <div className={`transition-transform duration-300 ${activeSection === section.id ? 'rotate-180' : ''}`}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </button>
                <AnimatePresence>
                  {activeSection === section.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30">
                        <ul className="space-y-3 mt-3">
                          {section.content.map((item, index) => (
                            <li key={index} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                              <div className="mt-1 size-1.5 rounded-full bg-primary shrink-0"></div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* Scenario-Based Guides */}
        <section>
          <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Specific Scenarios</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {scenarios.map((scenario, index) => (
              <button 
                key={index}
                onClick={() => setActiveScenario(activeScenario === index ? null : index)}
                className={`flex flex-col items-start p-4 rounded-2xl border transition-all text-left ${
                  activeScenario === index 
                    ? 'bg-primary/10 border-primary shadow-md' 
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3 mb-2 w-full">
                  <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    {scenario.icon}
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white leading-tight">{scenario.title}</span>
                </div>
                
                <AnimatePresence>
                  {activeScenario === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden w-full"
                    >
                      <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2">
                          <Info size={16} className="shrink-0 mt-0.5 text-primary" />
                          {scenario.action}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
