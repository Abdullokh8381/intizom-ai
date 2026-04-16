import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden">
      {/* Background decoration elements - Performance Optimized */}
      <div className="absolute top-0 right-0 -mr-40 mt-20 w-96 h-96 bg-[radial-gradient(circle,rgba(63,234,88,0.15)_0%,transparent_70%)] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 mb-20 w-80 h-80 bg-[radial-gradient(circle,rgba(16,185,129,0.1)_0%,transparent_70%)] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
           className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand/30 text-brand font-medium mb-8 shadow-sm"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand"></span>
          </span>
          Yangi: Habit Tracker Ultimate
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6 max-w-4xl"
        >
          Hayotingizni <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-brand">tizimlashtiring.</span><br/> Natijalarni his qiling.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed"
        >
          Bizning maxsus Google Sheets shablonlarimiz yordamida o'z vaqtingizni, moliyangizni va sog'lig'ingizni to'liq nazoratga oling. 9 yillik tajriba asosida yaratilgan premium yechim.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button 
            onClick={() => document.getElementById('combo-offer')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-8 py-4 bg-brand hover:bg-brand-hover text-black font-bold rounded-2xl text-lg flex items-center justify-center gap-3 transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-brand/30"
          >
            Barchasini olish
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center gap-6 mt-8 text-sm text-slate-500 font-medium"
        >
          <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand" /> Bir martalik to'lov</div>
          <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand" /> Umrbod ruxsat</div>
        </motion.div>
        
        {/* Hero Image Mockup (Google Sheets visual abstraction) */}
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.5 }}
           className="w-full mt-20 p-4 sm:p-6 bg-white rounded-3xl border border-zinc-200 shadow-xl relative"
        >
           {/* macOS like window header */}
           <div className="w-full h-8 flex items-center gap-2 mb-4 border-b border-zinc-200/60 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-brand"></div>
              <div className="ml-4 text-xs font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-md">Habit_Tracker_Ultimate_v2.gsheet</div>
           </div>
           
           {/* Precisely Drawn CSS Spreadsheet Mockup based on Screenshot */}
           <div className="w-full bg-white rounded-xl shadow-2xl border border-zinc-200 overflow-hidden flex flex-col text-[#404040]">
              {/* Google Sheets Header Mockup */}
              <div className="bg-slate-50 border-b border-zinc-200 p-3 space-y-2">
                 <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-4">
                       <div className="w-8 h-8 rounded bg-green-600 flex items-center justify-center text-white font-bold text-xs uppercase px-1">田</div>
                       <span className="text-sm font-medium">Intizom ai Haftalik Planner</span>
                    </div>
                    <div className="flex gap-2">
                       <div className="w-24 h-6 bg-zinc-200/50 rounded-full"></div>
                       <div className="w-8 h-8 rounded-full bg-brand/40"></div>
                    </div>
                 </div>
                 <div className="flex gap-4 text-[10px] font-medium text-slate-500 px-2 overflow-x-auto whitespace-nowrap">
                    <span>Fayl</span><span>Pravka</span><span>Vid</span><span>Vstavka</span><span>Format</span><span>Dannie</span><span>Instrumenti</span><span>Gemini</span><span>Rasshireniya</span><span>Spravka</span>
                 </div>
              </div>

              {/* Main Spreadsheet Content */}
              <div className="p-4 bg-[#F1F3F4] space-y-4 overflow-x-auto">
                 {/* Top Row: Intro, Charts, Habit Tracker */}
                 <div className="flex flex-col md:flex-row gap-4">
                    {/* Left: Inspiration Card */}
                    <div className="flex-1 bg-white border border-zinc-200 p-6 flex flex-col items-center justify-center text-center rounded-sm">
                       <h4 className="text-lg md:text-xl font-bold italic mb-6 leading-tight">"Inspiration comes only<br/>during work"</h4>
                       <div className="flex w-full rounded overflow-hidden text-xs border border-zinc-200">
                          <div className="flex-1 bg-brand text-black font-bold py-2">Start of the week</div>
                          <div className="flex-1 bg-white py-2">05.01.2026</div>
                       </div>
                    </div>

                    {/* Middle: Overall Progress */}
                    <div className="flex-[2] bg-white border border-zinc-200 p-4 rounded-sm">
                       <div className="bg-brand text-white text-center text-xs font-bold py-1 mb-4 uppercase">Overall Progress</div>
                       <div className="flex gap-6 items-center">
                          {/* Bar Chart Mockup */}
                          <div className="flex-1 flex items-end gap-2 h-32">
                             {[80, 40, 90, 60, 20, 70, 50].map((h, i) => (
                                <div key={i} className="flex-1 bg-brand/30 rounded-t-sm relative group" style={{ height: `${h}%` }}>
                                   <div className="absolute inset-0 bg-brand opacity-0 group-hover:opacity-40 transition-opacity"></div>
                                </div>
                             ))}
                          </div>
                          {/* Circular Chart */}
                          <div className="w-32 h-32 relative flex items-center justify-center">
                             <svg className="w-full h-full transform -rotate-90">
                                <circle cx="64" cy="64" r="50" fill="transparent" stroke="#F1F3F4" strokeWidth="12" />
                                <circle cx="64" cy="64" r="50" fill="transparent" stroke="#3FEA58" strokeWidth="12" strokeDasharray="314" strokeDashoffset="122" />
                             </svg>
                             <div className="absolute flex flex-col items-center">
                                <span className="text-2xl font-black">61%</span>
                                <span className="text-[10px] text-zinc-400 font-bold">25/41 Completed</span>
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Right: Habit Tracker Table */}
                    <div className="flex-[1.5] bg-white border border-zinc-200 p-4 rounded-sm overflow-x-auto">
                      <div className="bg-brand text-white text-center text-xs font-bold py-1 mb-2 uppercase">Habit Tracker</div>
                      <table className="w-full text-[10px]">
                        <thead>
                          <tr className="border-b border-zinc-100">
                            <th className="text-left py-1 text-brand font-bold uppercase">Habit</th>
                            {['M','T','W','T','F','S','S'].map(d => <th key={d} className="py-1 text-zinc-400">{d}</th>)}
                            <th className="text-right py-1 text-brand font-bold uppercase">Progress</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-50">
                          {['Wake up at 06:00', 'No alcohol', 'Cold shower'].map((habit, idx) => (
                            <tr key={habit}>
                              <td className="py-1.5 font-medium">{habit}</td>
                              {[...Array(7)].map((_, i) => (
                                <td key={i} className="py-1.5 text-center px-0.5">
                                  <div className={`w-3 h-3 mx-auto rounded-sm border ${i < 4 - idx ? 'bg-brand/40 border-brand/60' : 'border-zinc-200'}`}></div>
                                </td>
                              ))}
                              <td className="py-1.5 px-0.5">
                                <div className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                                  <div className="bg-brand h-full" style={{ width: `${80 - idx*20}%` }}></div>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                 </div>

                 {/* Bottom Row: 7 Day Grid */}
                 <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, i) => (
                       <div key={day} className="bg-white border border-zinc-200 flex flex-col rounded-sm overflow-hidden">
                          {/* Card Header */}
                          <div className="bg-brand/10 border-b border-zinc-100 p-2 text-center">
                             <div className="text-[10px] font-black text-brand uppercase">{day}</div>
                             <div className="text-[8px] text-zinc-400">0{5+i}.01.2026</div>
                          </div>
                          {/* Progress Circle */}
                          <div className="p-4 flex items-center justify-center">
                             <div className="w-16 h-16 relative flex items-center justify-center">
                                <svg className="w-full h-full transform -rotate-90">
                                   <circle cx="32" cy="32" r="28" fill="transparent" stroke="#F1F3F4" strokeWidth="6" />
                                   <circle cx="32" cy="32" r="28" fill="transparent" stroke="#3FEA58" strokeWidth="6" strokeDasharray="175.9" strokeDashoffset={175.9 * (1 - (0.8 - i*0.1))} />
                                </svg>
                                <span className="absolute text-xs font-bold">{Math.round((0.8 - i*0.1)*100)}%</span>
                             </div>
                          </div>
                          {/* Task List */}
                          <div className="flex-1 bg-white p-2 space-y-1">
                             <div className="bg-brand/10 text-[8px] font-bold text-center py-0.5 mb-1 uppercase">Tasks</div>
                             {[1, 2, 3].map(t => (
                                <div key={t} className="flex items-center gap-1.5 px-1 py-0.5">
                                   <div className={`w-2.5 h-2.5 rounded-[1px] border border-zinc-200 ${i < 2 ? 'bg-brand/60 border-brand' : ''}`}></div>
                                   <div className={`h-1 flex-1 bg-zinc-100 rounded-full ${i < 2 ? 'bg-zinc-200' : ''}`}></div>
                                </div>
                             ))}
                             <div className="border-t border-zinc-50 pt-1 mt-2 space-y-1 text-[7px] font-bold">
                                <div className="flex justify-between items-center text-zinc-400">
                                  <span>COMPLETED</span>
                                  <span>{i<2 ? '3' : '1'}</span>
                                </div>
                                <div className="flex justify-between items-center text-zinc-400">
                                  <span>PENDING</span>
                                  <span>{i<2 ? '0' : '2'}</span>
                                </div>
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </motion.div>

      </div>
    </section>
  );
};
