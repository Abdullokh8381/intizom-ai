import { motion } from 'framer-motion';
import { Timer } from 'lucide-react';

export const CountdownTimer = ({ minutes, seconds, isCritical }) => {
  return (
    <div className={`p-4 rounded-2xl flex flex-col items-center justify-center transition-colors duration-300 ${isCritical ? 'bg-red-50/80 border border-red-200' : 'bg-white/40 glass'}`}>
      <div className="flex items-center gap-2 mb-2">
        <Timer className={`w-5 h-5 ${isCritical ? 'text-red-500 animate-pulse' : 'text-slate-600'}`} />
        <span className={`text-sm font-semibold uppercase tracking-widest ${isCritical ? 'text-red-500' : 'text-slate-500'}`}>
          Maxsus Taklif Vaqti
        </span>
      </div>
      
      <div className="flex items-center gap-3">
        <div className={`w-16 h-16 rounded-xl flex items-center justify-center shadow-inner text-3xl font-extrabold ${isCritical ? 'bg-red-500 text-white animate-shake' : 'bg-white text-slate-800 border border-zinc-100'}`}>
          {minutes}
        </div>
        <span className="text-2xl font-bold text-slate-300">:</span>
        <div className={`w-16 h-16 rounded-xl flex items-center justify-center shadow-inner text-3xl font-extrabold ${isCritical ? 'bg-red-500 text-white animate-shake' : 'bg-white text-slate-800 border border-zinc-100'}`}>
          {seconds}
        </div>
      </div>
      
      <div className="flex gap-14 mt-1">
        <span className="text-[10px] text-slate-400 font-medium ml-1">DAQIQA</span>
        <span className="text-[10px] text-slate-400 font-medium">SONIYA</span>
      </div>
    </div>
  );
};
