import { useState, useEffect } from 'react';
import { ArrowLeft, Lightbulb, CheckCircle2, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { motion } from 'motion/react';

type Task = {
  id: string;
  text: string;
  completed: boolean;
};

type Category = {
  id: string;
  title: string;
  tasks: Task[];
};

const initialCategories: Category[] = [
  {
    id: 'before',
    title: 'Before Flood',
    tasks: [
      { id: 'b1', text: 'Charge power banks', completed: false },
      { id: 'b2', text: 'Store drinking water', completed: false },
      { id: 'b3', text: 'Prepare canned goods', completed: false },
      { id: 'b4', text: 'Prepare flashlight', completed: false },
      { id: 'b5', text: 'Check drainage', completed: false },
      { id: 'b6', text: 'Move appliances to higher ground', completed: false },
    ]
  },
  {
    id: 'during',
    title: 'During Flood',
    tasks: [
      { id: 'd1', text: 'Avoid walking in strong currents', completed: false },
      { id: 'd2', text: 'Turn off electricity', completed: false },
      { id: 'd3', text: 'Stay on higher level', completed: false },
      { id: 'd4', text: 'Keep emergency contacts ready', completed: false },
    ]
  },
  {
    id: 'evacuation',
    title: 'Evacuation Essentials',
    tasks: [
      { id: 'e1', text: 'Emergency bag ready', completed: false },
      { id: 'e2', text: 'Clothes packed', completed: false },
      { id: 'e3', text: 'Important documents secured', completed: false },
      { id: 'e4', text: 'Medicine ready', completed: false },
    ]
  }
];

export default function Checklist() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('flood_checklist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialCategories;
      }
    }
    return initialCategories;
  });

  useEffect(() => {
    localStorage.setItem('flood_checklist', JSON.stringify(categories));
  }, [categories]);

  const toggleTask = (categoryId: string, taskId: string) => {
    setCategories(prev => prev.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          tasks: cat.tasks.map(task => 
            task.id === taskId ? { ...task, completed: !task.completed } : task
          )
        };
      }
      return cat;
    }));
  };

  const totalTasks = categories.reduce((acc, cat) => acc + cat.tasks.length, 0);
  const completedTasks = categories.reduce((acc, cat) => acc + cat.tasks.filter(t => t.completed).length, 0);
  const progressPercentage = Math.round((completedTasks / totalTasks) * 100) || 0;

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 pb-24">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-start cursor-pointer">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Preparedness Checklist</h2>
      </div>

      <main className="flex-1 overflow-y-auto w-full">
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">Overall Progress</span>
              <p className="text-xl font-bold flex items-center gap-2">
                {progressPercentage}% Ready
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Completed</span>
              <p className="text-xl font-bold">{completedTasks}/{totalTasks}</p>
            </div>
          </div>
          
          <div className="relative w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute top-0 left-0 h-full bg-primary rounded-full" 
            />
          </div>
        </div>

        <div className="px-4 space-y-8 pb-6">
          {categories.map(category => {
            const catCompleted = category.tasks.filter(t => t.completed).length;
            const catTotal = category.tasks.length;
            const isAllCompleted = catCompleted === catTotal;

            return (
              <section key={category.id}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    {category.title}
                    {isAllCompleted && <CheckCircle2 size={18} className="text-green-500" />}
                  </h3>
                  <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">{catCompleted}/{catTotal}</span>
                </div>
                
                <div className="flex flex-col gap-2">
                  {category.tasks.map(task => (
                    <button
                      key={task.id}
                      onClick={() => toggleTask(category.id, task.id)}
                      className={`flex items-center gap-4 p-4 rounded-2xl border transition-all text-left ${
                        task.completed 
                          ? 'bg-primary/5 border-primary/20 dark:border-primary/20' 
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-primary/30'
                      }`}
                    >
                      <div className={`shrink-0 transition-colors ${task.completed ? 'text-primary' : 'text-slate-300 dark:text-slate-600'}`}>
                        {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                      </div>
                      <span className={`text-base font-medium transition-all ${
                        task.completed ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-900 dark:text-white'
                      }`}>
                        {task.text}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mx-4 mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-4">
          <Lightbulb className="text-amber-500 shrink-0 mt-0.5" size={24} />
          <div>
            <h4 className="text-sm font-bold text-amber-600 dark:text-amber-500">Pro Tip</h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">Keep your emergency kit in a waterproof bag and place it near your primary exit route.</p>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
