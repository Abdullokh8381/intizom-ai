import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

export const Header = () => {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 glass border-b border-zinc-200/50"
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center shadow-lg shadow-brand/20">
            <Target className="w-6 h-6 text-black" strokeWidth={2.5}/>
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">
            Intizom<span className="text-brand">AI</span>
          </span>
        </div>
        
        <button 
          onClick={() => {
            document.getElementById('combo-offer')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-black hover:bg-zinc-800 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md active:scale-95"
        >
          Xarid qilish
        </button>
      </div>
    </motion.header>
  );
};
