import { ArrowLeft, MapPin, Waves, AlertTriangle, AlertOctagon, Camera, X, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Report() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 pb-10">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
        <div 
          onClick={() => navigate(-1)}
          className="flex size-12 shrink-0 items-center justify-center cursor-pointer"
        >
          <ArrowLeft size={24} />
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Submit Flood Report</h2>
      </div>

      <div className="flex flex-col gap-6 p-4 max-w-md mx-auto w-full">
        <section>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold uppercase tracking-wider">Incident Location</h3>
            <span className="text-primary text-xs font-medium flex items-center gap-1">
              <MapPin size={14} />
              Auto-detected
            </span>
          </div>
          <div className="relative w-full h-40 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <div 
              className="absolute inset-0 bg-slate-200 dark:bg-slate-800 flex items-center justify-center bg-cover bg-center" 
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')" }}
            >
              <div className="relative">
                <MapPin className="text-primary animate-bounce" size={40} />
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-black/20 rounded-full blur-sm"></div>
              </div>
            </div>
            <div className="absolute bottom-2 left-2 right-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-2 rounded-lg text-xs border border-slate-200 dark:border-slate-700">
              <p className="font-medium">832 SE 2nd Ave, Miami, FL 33131</p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider mb-3">Flood Depth</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex flex-1 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 items-center transition-colors hover:border-primary/50 focus:ring-2 focus:ring-primary">
              <div className="text-primary">
                <Waves size={32} />
              </div>
              <div className="text-left">
                <h2 className="text-base font-bold leading-tight">Ankle</h2>
                <p className="text-slate-500 text-xs mt-0.5">~10-15cm</p>
              </div>
            </button>
            <button className="flex flex-1 gap-3 rounded-xl border border-primary bg-primary/10 p-4 items-center">
              <div className="text-primary">
                <Waves size={32} />
              </div>
              <div className="text-left">
                <h2 className="text-base font-bold leading-tight">Knee</h2>
                <p className="text-slate-500 text-xs mt-0.5">~50cm</p>
              </div>
            </button>
            <button className="flex flex-1 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 items-center transition-colors hover:border-primary/50">
              <div className="text-primary">
                <Waves size={32} />
              </div>
              <div className="text-left">
                <h2 className="text-base font-bold leading-tight">Waist</h2>
                <p className="text-slate-500 text-xs mt-0.5">~100cm</p>
              </div>
            </button>
            <button className="flex flex-1 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 items-center transition-colors hover:border-primary/50">
              <div className="text-primary">
                <AlertOctagon size={32} />
              </div>
              <div className="text-left">
                <h2 className="text-base font-bold leading-tight">Chest+</h2>
                <p className="text-slate-500 text-xs mt-0.5">150cm+</p>
              </div>
            </button>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider">Evidence Photos</h3>
            <span className="text-slate-500 text-xs">Max 4 photos</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
              <div 
                className="absolute inset-0 bg-cover bg-center" 
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1547683905-f30e61220b22?auto=format&fit=crop&q=80')" }}
              />
              <button className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 backdrop-blur-md">
                <X size={14} />
              </button>
            </div>
            <div className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
              <div 
                className="absolute inset-0 bg-cover bg-center" 
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1547683905-f30e61220b22?auto=format&fit=crop&q=80')" }}
              />
              <button className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 backdrop-blur-md">
                <X size={14} />
              </button>
            </div>
            <button className="aspect-square rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center gap-1 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Camera className="text-slate-400" size={24} />
              <span className="text-[10px] font-medium text-slate-500">Add Photo</span>
            </button>
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider mb-2">Additional Details</h3>
          <textarea 
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-sm focus:ring-primary focus:border-primary outline-none min-h-[100px] placeholder-slate-400" 
            placeholder="Describe the situation (e.g. blocked drains, trapped vehicles, electrical hazards)..."
          ></textarea>
        </section>

        <div className="mt-4 pb-8">
          <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]">
            <Send size={20} />
            Submit Emergency Report
          </button>
          <p className="text-center text-slate-500 text-xs mt-4 px-8 leading-relaxed">
            By submitting, you confirm the accuracy of this data. False reports may be subject to investigation.
          </p>
        </div>
      </div>
    </div>
  );
}
