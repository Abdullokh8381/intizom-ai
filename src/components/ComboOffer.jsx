import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCountdown } from '../hooks/useCountdown';
import { CountdownTimer } from './CountdownTimer';
import { comboOfferData } from '../data/productsData';

export const ComboOffer = () => {
  const { minutes, seconds, isCritical } = useCountdown(900); // 15 mins

  return (
    <section id="combo-offer" className="py-24 bg-zinc-50 relative overflow-hidden">
       {/* Background accent - Performance Optimized */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-[radial-gradient(circle,rgba(63,234,88,0.1)_0%,transparent_70%)] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-[2.5rem] p-8 md:p-14 border border-brand/20 shadow-2xl flex flex-col items-center text-center relative overflow-hidden"
        >
          {/* Badge */}
          <div className="absolute top-0 right-0 bg-brand text-black font-bold text-sm tracking-widest uppercase px-6 py-2 rounded-bl-3xl shadow-md">
            Eng Foydali Taklif
          </div>

          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-brand" />
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">{comboOfferData.title}</h2>
            <Sparkles className="w-8 h-8 text-brand" />
          </div>
          
          <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10">{comboOfferData.description}</p>
          
          <div className="flex w-full flex-col md:flex-row items-center gap-10 md:gap-16">
            {/* Identifiable Perspective Staircase Bundle Visual */}
            <div className="flex-1 relative w-full h-[400px] md:h-[500px] select-none flex items-center justify-center group overflow-visible">
               
               {/* Decorative Glow */}
               <div className="absolute w-72 h-72 bg-brand/5 blur-[100px] rounded-full" />

               {/* Card 1 - Vazifa Tracker (Backmost, Top-Left) */}
               <div className="absolute w-56 md:w-80 h-40 md:h-60 bg-white rounded-xl border border-zinc-200 shadow-lg z-0 transition-all duration-700 group-hover:-translate-x-8 group-hover:-translate-y-8 overflow-hidden -translate-x-28 -translate-y-36 rotate-[-6deg] opacity-50">
                  <div className="h-4 md:h-6 bg-[#F1F3F4] border-b border-zinc-100 flex items-center px-2">
                     <div className="w-2 h-2 rounded-sm bg-green-600 mr-2"></div>
                     <span className="text-[5px] md:text-[7px] font-bold text-zinc-500">Intizom ai Vazifa traker</span>
                  </div>
                  <div className="p-4">
                     <div className="h-4 w-full bg-zinc-50 rounded mb-4 flex items-center justify-center font-black text-[10px] tracking-tighter text-zinc-300">TASK LIST</div>
                     <div className="space-y-1">
                       {[...Array(6)].map((_, i) => <div key={i} className="h-1.5 w-full bg-zinc-50 rounded"></div>)}
                     </div>
                  </div>
               </div>

               {/* Card 2 - Finance Tracker */}
               <div className="absolute w-56 md:w-80 h-40 md:h-60 bg-white rounded-xl border border-zinc-200 shadow-xl z-10 transition-all duration-700 group-hover:-translate-x-4 group-hover:-translate-y-4 overflow-hidden -translate-x-16 -translate-y-16 rotate-[-3deg] opacity-70">
                  <div className="h-4 md:h-6 bg-[#F1F3F4] border-b border-zinc-100 flex items-center px-2">
                     <div className="w-2 h-2 rounded-sm bg-green-600 mr-2"></div>
                     <span className="text-[5px] md:text-[7px] font-bold text-zinc-500">Intizom ai Daromad trekeri</span>
                  </div>
                  <div className="p-3 flex gap-3 h-full items-center">
                     <div className="w-20 h-20 rounded-full border-[8px] border-blue-50 border-t-blue-500"></div>
                     <div className="flex-1 space-y-2">
                        <div className="h-4 bg-zinc-50 rounded"></div>
                        <div className="h-4 bg-zinc-50 rounded"></div>
                     </div>
                  </div>
               </div>

               {/* Card 3 - Habit Tracker */}
               <div className="absolute w-56 md:w-80 h-40 md:h-60 bg-white rounded-xl border border-zinc-300 shadow-2xl z-20 transition-all duration-700 group-hover:translate-x-4 group-hover:translate-y-4 overflow-hidden -translate-x-4 -translate-y-2 rotate-[0deg] opacity-95">
                  <div className="h-4 md:h-6 bg-[#F1F3F4] border-b border-zinc-100 flex items-center px-2">
                     <div className="w-2 h-2 rounded-sm bg-green-600 mr-2"></div>
                     <span className="text-[5px] md:text-[7px] font-bold text-zinc-500">Intizom ai Odatlar shakllantirish</span>
                  </div>
                  <div className="p-4 bg-zinc-100 border-b border-zinc-200 flex justify-between">
                     <span className="text-[10px] font-black italic">November</span>
                     <div className="w-20 bg-zinc-300 h-2 rounded-full overflow-hidden self-center"><div className="bg-brand h-full w-[45%]"></div></div>
                  </div>
                  <div className="p-3 grid grid-cols-10 gap-1 opacity-40">
                     {[...Array(40)].map((_, i) => <div key={i} className="h-2 w-full bg-zinc-100 rounded-[1px]"></div>)}
                  </div>
               </div>

               {/* Card 4 - Weekly Planner (Frontmost, Bottom-Right) */}
               <motion.div 
                  initial={{ x: 32, y: 32, rotate: 3 }}
                  whileInView={{ y: [32, 25, 32] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-30 w-56 md:w-[400px] h-44 md:h-64 bg-white rounded-2xl border-4 border-white shadow-[0_30px_70px_rgba(63,234,88,0.3)] overflow-hidden"
               >
                 <div className="bg-[#f1f3f4] h-full flex flex-col p-4 text-[4px] leading-tight select-none">
                    <div className="flex items-center gap-2 mb-3">
                       <div className="w-6 h-6 rounded-lg bg-green-600 flex items-center justify-center text-white text-[6px]">田</div>
                       <span className="font-extrabold text-zinc-600 text-[10px] tracking-tight">Haftalik Planner</span>
                    </div>
                    {/* 7 Circle Matrix Mini */}
                    <div className="grid grid-cols-7 gap-2 flex-1">
                      {[67, 86, 80, 60, 17, 80, 71].map((p, i) => (
                         <div key={i} className="bg-white border border-zinc-100 rounded-lg p-2 flex flex-col items-center shadow-sm">
                            <div className="w-10 h-10 relative flex items-center justify-center mb-2">
                               <svg className="w-full h-full transform -rotate-90">
                                  <circle cx="20" cy="20" r="16" fill="transparent" stroke="#f1f3f4" strokeWidth="4" />
                                  <circle cx="20" cy="20" r="16" fill="transparent" stroke="#3FEA58" strokeWidth="4" strokeDasharray="100.5" strokeDashoffset={100.5 * (1 - p/100)} />
                               </svg>
                               <span className="absolute text-[6px] font-black">{p}%</span>
                            </div>
                            <div className="h-1 w-full bg-brand rounded-full mb-2"></div>
                            <div className="space-y-1 w-full">
                               {[...Array(5)].map((_, j) => <div key={j} className="h-1 w-full bg-zinc-50 rounded-full"></div>)}
                            </div>
                         </div>
                      ))}
                    </div>
                 </div>
               </motion.div>
            </div>

            {/* Pricing and Timer Details */}
            <div className="flex-1 flex flex-col items-center md:items-start w-full">
              
              <CountdownTimer minutes={minutes} seconds={seconds} isCritical={isCritical} />

              <div className="mt-10 mb-8 flex items-baseline gap-4">
                <span className="text-3xl text-slate-300 font-bold line-through">${comboOfferData.originalPrice}</span>
                <span className="text-6xl md:text-7xl font-black text-slate-900 tracking-tighter">${comboOfferData.discountedPrice}</span>
              </div>

              <button 
                onClick={() => {
                  const message = `Assalomu aleykum, ${comboOfferData.title} plannerini harid qilmoqchiman`;
                  const encodedMessage = encodeURIComponent(message);
                  window.location.href = `tg://resolve?domain=Abdulloh_asrarov&text=${encodedMessage}`;
                  setTimeout(() => {
                    window.open(`https://t.me/Abdulloh_asrarov?text=${encodedMessage}`, '_blank');
                  }, 500);
                }}
                className="w-full sm:w-auto px-10 py-5 bg-brand hover:bg-brand-hover text-black font-extrabold rounded-2xl text-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-brand/40 animate-glow"
              >
                Hozir xarid qilish
                <ArrowRight className="w-6 h-6" />
              </button>

              <div className="mt-6 flex items-center gap-2 text-sm text-slate-500 font-medium bg-slate-50 px-4 py-2 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                Umrbod ruxsat va kafolatlangan xavfsiz to'lov
              </div>
            </div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};
