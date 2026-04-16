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
            
            {/* Visual Bundle Image mockup */}
            {/* High-Performance CSS Mockup Bundle */}
            <div className="flex-1 relative w-full aspect-square md:aspect-auto h-64 md:h-auto select-none flex items-center justify-center">
              {/* Stacked CSS Cards */}
              <div className="absolute w-44 h-56 bg-zinc-50 rounded-2xl border border-zinc-100 shadow-lg transform -rotate-12 -translate-x-12 opacity-60"></div>
              <div className="absolute w-44 h-56 bg-brand/5 rounded-2xl border border-brand/10 shadow-xl transform rotate-6 translate-x-8 opacity-80"></div>
              <div className="relative z-10 w-48 h-60 bg-white rounded-2xl border border-zinc-200 shadow-2xl p-4 flex flex-col gap-3">
                 <div className="w-8 h-8 rounded-lg bg-brand/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-brand" />
                 </div>
                 <div className="h-3 w-3/4 bg-zinc-100 rounded-full"></div>
                 <div className="h-2 w-full bg-zinc-50 rounded-full"></div>
                 <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="h-12 bg-slate-50 rounded-lg"></div>
                    <div className="h-12 bg-slate-50 rounded-lg"></div>
                 </div>
                 <div className="mt-auto h-10 w-full bg-brand/10 rounded-xl border border-brand/20"></div>
              </div>
            </div>

            {/* Pricing and Timer Details */}
            <div className="flex-1 flex flex-col items-center md:items-start w-full">
              
              <CountdownTimer minutes={minutes} seconds={seconds} isCritical={isCritical} />

              <div className="mt-10 mb-8 flex items-baseline gap-4">
                <span className="text-3xl text-slate-300 font-bold line-through">${comboOfferData.originalPrice}</span>
                <span className="text-6xl md:text-7xl font-black text-slate-900 tracking-tighter">${comboOfferData.discountedPrice}</span>
              </div>

              <button className="w-full sm:w-auto px-10 py-5 bg-brand hover:bg-brand-hover text-black font-extrabold rounded-2xl text-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-brand/40 animate-glow">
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
