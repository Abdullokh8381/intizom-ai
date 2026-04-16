import { motion } from 'framer-motion';
import { Check, ShoppingCart } from 'lucide-react';

export const ProductCard = ({ product }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-3xl overflow-hidden border border-zinc-100 flex flex-col group h-full shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="h-44 bg-slate-50 relative overflow-hidden flex flex-col border-b border-zinc-50 group">
        {product.id === 1 ? (
          /* Mini Odatlar Shakllantirish Mockup - Pure CSS */
          <div className="w-full h-full bg-[#f8f9fa] flex flex-col p-2 text-[4px] leading-tight overflow-hidden select-none">
             {/* Header */}
             <div className="flex items-center gap-1 mb-1 opacity-60">
                <div className="w-3 h-3 rounded-sm bg-green-600 flex items-center justify-center text-white text-[3px]">田</div>
                <span className="font-semibold text-zinc-500">Intizom ai Odatlar shakllantirish</span>
             </div>

             {/* Summary Bar */}
             <div className="bg-zinc-100 border border-zinc-200 p-1 mb-1 flex items-center justify-around rounded-sm font-bold">
                <div className="text-[6px]">November</div>
                <div className="flex flex-col items-center"><span>Habits</span><span>10</span></div>
                <div className="flex flex-col items-center"><span>Done</span><span>135</span></div>
                <div className="flex flex-col items-center"><span>Progress</span><div className="w-8 bg-zinc-300 h-1 rounded-full"><div className="bg-brand h-full w-[45%] rounded-full"></div></div></div>
                <div className="text-zinc-600">45.00%</div>
             </div>

             {/* 4-Week Habit Matrix Miniature */}
             <div className="flex-1 flex gap-1">
                <div className="flex-[3] bg-white border border-zinc-200 p-1">
                   <div className="grid grid-cols-12 gap-px bg-zinc-100 text-[3px] font-bold text-center border-b border-zinc-200 mb-1">
                      <div className="col-span-2 text-left px-0.5">My Habits</div>
                      <div className="col-span-3 bg-zinc-50">Week 1</div>
                      <div className="col-span-3 bg-zinc-50">Week 2</div>
                      <div className="col-span-2 bg-zinc-50">W3</div>
                      <div className="col-span-2 bg-zinc-50">W4</div>
                   </div>
                   {[...Array(6)].map((_, r) => (
                      <div key={r} className="grid grid-cols-12 gap-px border-b border-zinc-50">
                         <div className="col-span-2 h-2.5 bg-zinc-50/50"></div>
                         {[...Array(10)].map((_, c) => (
                            <div key={c} className={`h-2.5 border-l border-zinc-50 flex items-center justify-center`}>
                               <div className={`w-1.5 h-1.5 rounded-[0.3px] border ${ (r+c)%3 === 0 ? 'bg-zinc-800' : 'border-zinc-200'}`}></div>
                            </div>
                         ))}
                      </div>
                   ))}
                </div>
                {/* Small Analysis Sidebar */}
                <div className="flex-1 bg-white border border-zinc-200 p-1 space-y-1">
                   <div className="text-center font-bold border-b border-zinc-100 pb-0.5 uppercase">Analysis</div>
                   {[...Array(5)].map((_, i) => (
                      <div key={i} className="flex flex-col gap-0.5">
                         <div className="bg-brand/20 h-1 rounded-full w-full"><div className="bg-brand h-full rounded-full" style={{width: `${80-i*15}%`}}></div></div>
                      </div>
                   ))}
                </div>
             </div>

             {/* Wavy Chart Miniature */}
             <div className="h-6 mt-1 bg-white border border-zinc-100 relative overflow-hidden">
                <svg className="w-full h-full" preserveAspectRatio="none">
                   <path d="M0 20 Q 10 5, 20 15 T 40 10 T 60 18 T 80 8 T 100 15 L 100 30 L 0 30 Z" fill="rgba(63, 234, 88, 0.1)" stroke="#3FEA58" strokeWidth="0.5" />
                </svg>
             </div>

             {/* Bottom Mental State Mini-Bar */}
             <div className="mt-1 bg-zinc-100 p-0.5 grid grid-cols-12 gap-px text-[2.5px] font-bold text-zinc-400">
                <div className="col-span-2 text-zinc-600">Mental State</div>
                {[...Array(10)].map((_, i) => <div key={i} className="text-center">9</div>)}
             </div>
          </div>
        ) : product.id === 4 ? (
          /* Mini Vazifa Traker Mockup - Pure CSS */
          <div className="w-full h-full bg-[#f8f9fa] flex flex-col p-2 text-[6px] leading-[1.2] overflow-hidden select-none">
            {/* Sheets Header */}
            <div className="flex items-center gap-1 mb-1 opacity-60">
               <div className="w-4 h-4 rounded-sm bg-green-600 flex items-center justify-center text-white text-[5px]">田</div>
               <span className="font-semibold text-zinc-500">Intizom ai Vazifa traker</span>
            </div>
            
            {/* Summary Bar */}
            <div className="grid grid-cols-6 gap-0.5 bg-white border border-zinc-100 p-1 mb-1 rounded-sm shadow-sm">
               <div className="flex flex-col items-center">
                  <span className="text-zinc-400">Date</span>
                  <span className="font-bold underline">4/16/2026</span>
               </div>
               <div className="col-span-2 flex items-center justify-center">
                  <span className="text-[10px] font-black tracking-tighter">TASK LIST</span>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-zinc-400">Overdue</span>
                  <div className="bg-red-100 px-1 font-bold text-red-600">8</div>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-zinc-400">Total</span>
                  <span className="font-bold">13</span>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-zinc-400">Done</span>
                  <span className="font-bold">5</span>
               </div>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center overflow-hidden mb-1 border border-zinc-100 rounded-sm">
               <div className="flex-1 bg-zinc-200 text-center py-0.5 font-bold">38.5%</div>
               <div className="flex-[3] bg-brand h-3"></div>
            </div>

            {/* Table Mockup */}
            <div className="flex-1 bg-white border border-zinc-100 font-medium overflow-hidden">
               <div className="grid grid-cols-5 bg-zinc-100 border-b border-zinc-200 py-0.5 font-bold px-1 text-zinc-500 uppercase">
                  <span className="col-span-2">Task</span>
                  <span>Due Date</span>
                  <span>Priority</span>
                  <span>Status</span>
               </div>
               {[
                 { t: "Create development plan", d: "28.11.2025", p: "High", c: true, s: "Not Started" },
                 { t: "Write scripts for reels", d: "29.11.2025", p: "High", c: true, s: "In Progress" },
                 { t: "Set up website traffic", d: "11.12.2025", p: "Med", c: false, s: "In Progress" },
                 { t: "Organize personal finances", d: "15.11.2025", p: "High", c: false, s: "Not Started" }
               ].map((item, i) => (
                 <div key={i} className={`grid grid-cols-5 px-1 py-1 border-b border-zinc-50 ${item.c ? 'bg-zinc-50/50' : ''}`}>
                    <div className="col-span-2 flex items-center gap-1 overflow-hidden whitespace-nowrap">
                       <div className={`w-2 h-2 rounded-sm border ${item.c ? 'bg-brand/40 border-brand/60' : 'border-zinc-300'}`}></div>
                       <span className={`${item.c ? 'line-through text-zinc-300' : 'text-zinc-600'}`}>{item.t}</span>
                    </div>
                    <span className="text-red-500 font-bold">{item.d}</span>
                    <div className="flex items-center gap-0.5">
                       <div className={`w-1 h-1 rounded-full ${item.p === 'High' ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
                       <span>{item.p}</span>
                    </div>
                    <span>{item.s}</span>
                 </div>
               ))}
            </div>
          </div>
        ) : product.id === 2 ? (
          /* Mini Daromad Trekeri Mockup - Pure CSS */
          <div className="w-full h-full bg-[#f8f9fa] flex flex-col p-2 text-[4px] leading-tight overflow-hidden select-none">
             {/* Header */}
             <div className="flex items-center gap-1 mb-1 opacity-60">
                <div className="w-3 h-3 rounded-sm bg-green-600 flex items-center justify-center text-white text-[3px]">田</div>
                <span className="font-semibold text-zinc-500">Intizom ai Daromad trekeri</span>
             </div>

             {/* Summary Row */}
             <div className="grid grid-cols-4 gap-1 mb-1.5 font-bold">
                <div className="bg-zinc-100 border border-zinc-200 p-0.5 rounded-sm">
                   <div className="text-[5px]">November</div>
                   <div className="text-brand">8,000</div>
                </div>
                <div className="bg-brand/10 border border-brand/20 p-0.5 rounded-sm">
                   <div className="text-zinc-400">Income</div>
                   <div className="flex justify-between"><span>7.1k</span></div>
                </div>
                <div className="bg-red-50 border border-red-100 p-0.5 rounded-sm">
                   <div className="text-zinc-400">Expenses</div>
                   <div className="flex justify-between"><span>3.2k</span></div>
                </div>
                <div className="bg-zinc-100 border border-zinc-200 p-0.5 rounded-sm">
                   <div className="text-zinc-400">Balance</div>
                   <div className="text-green-600">3,902</div>
                </div>
             </div>

             {/* Charts Row */}
             <div className="flex-1 grid grid-cols-3 gap-1.5 mb-1.5">
                {/* Expenses Pie */}
                <div className="bg-white border border-zinc-200 p-1 flex flex-col items-center">
                   <div className="bg-brand/10 text-brand text-[3px] font-black w-full text-center py-0.5 mb-1 uppercase tracking-tighter">Expenses Category</div>
                   <div className="w-14 h-14 rounded-full" style={{ background: 'conic-gradient(#3b82f6 0% 40%, #ef4444 40% 60%, #f59e0b 60% 75%, #10b981 75% 85%, #8b5cf6 85% 100%)' }}></div>
                   <div className="grid grid-cols-2 gap-x-1 mt-1 transform scale-[0.8]">
                      <div className="flex items-center gap-0.5"> <div className="w-1 h-1 bg-blue-500 rounded-full"></div> <span>Rent</span> </div>
                      <div className="flex items-center gap-0.5"> <div className="w-1 h-1 bg-red-500 rounded-full"></div> <span>Food</span> </div>
                   </div>
                </div>

                {/* Bar Chart Plan/Actual */}
                <div className="bg-white border border-zinc-200 p-1 flex flex-col items-center">
                   <div className="bg-brand/10 text-brand text-[3px] font-black w-full text-center py-0.5 mb-2 uppercase tracking-tighter">Plan / Actual</div>
                   <div className="flex-1 flex items-end gap-1.5 h-16 w-full px-2">
                      <div className="flex-1 bg-blue-500 rounded-t-sm h-[90%]"></div>
                      <div className="flex-1 bg-red-500 rounded-t-sm h-[40%]"></div>
                   </div>
                </div>

                {/* Income Pie */}
                <div className="bg-white border border-zinc-200 p-1 flex flex-col items-center">
                   <div className="bg-brand/10 text-brand text-[3px] font-black w-full text-center py-0.5 mb-1 uppercase tracking-tighter">Income Category</div>
                   <div className="w-14 h-14 rounded-full" style={{ background: 'conic-gradient(#3b82f6 0% 75%, #ef4444 75% 100%)' }}></div>
                   <div className="grid grid-cols-1 gap-x-1 mt-1 transform scale-[0.8]">
                      <div className="flex items-center gap-0.5"> <div className="w-1 h-1 bg-blue-500 rounded-full"></div> <span>Salary</span> </div>
                   </div>
                </div>
             </div>

             {/* Mini Tables Row */}
             <div className="grid grid-cols-3 gap-1 grid-rows-1">
                <div className="bg-white border border-zinc-200 flex flex-col rounded-sm overflow-hidden">
                   <div className="bg-brand text-white font-bold py-0.5 text-center">Planned Expenses</div>
                   <div className="space-y-0.5 p-0.5">
                      {[...Array(3)].map((_, i) => <div key={i} className="flex justify-between border-b border-zinc-50"><span>Item</span><span>3,000</span></div>)}
                   </div>
                </div>
                <div className="bg-white border border-zinc-200 flex flex-col rounded-sm overflow-hidden">
                   <div className="bg-brand text-white font-bold py-0.5 text-center">Planned Income</div>
                   <div className="space-y-0.5 p-0.5">
                      {[...Array(3)].map((_, i) => <div key={i} className="flex justify-between border-b border-zinc-50"><span>Source</span><span>5,000</span></div>)}
                   </div>
                </div>
                <div className="bg-white border border-zinc-200 flex flex-col rounded-sm overflow-hidden text-red-500 font-bold">
                   <div className="bg-brand text-white py-0.5 text-center uppercase">Debts</div>
                   <div className="flex justify-between p-0.5"><span>Total</span><span>0.00</span></div>
                </div>
             </div>
          </div>
        ) : product.id === 3 ? (
          /* Mini Haftalik Planner Mockup - Pure CSS */
          <div className="w-full h-full bg-[#f1f3f4] flex flex-col p-2 text-[5px] overflow-hidden select-none">
             {/* Sheets Header */}
             <div className="flex items-center gap-1 mb-2 opacity-60">
                <div className="w-3.5 h-3.5 rounded-sm bg-green-600 flex items-center justify-center text-white text-[4px]">田</div>
                <span className="font-semibold text-zinc-500">Intizom ai Haftalik Planner</span>
             </div>

             {/* 7 Day Matrix Miniature */}
             <div className="grid grid-cols-7 gap-1 h-full">
                {['MON','TUE','WED','THU','FRI','SAT','SUN'].map((day, i) => (
                   <div key={day} className="bg-white border border-zinc-200 flex flex-col rounded-[1px] overflow-hidden">
                      {/* Circle */}
                      <div className="p-1 flex justify-center">
                         <div className="w-7 h-7 relative flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                               <circle cx="14" cy="14" r="11" fill="transparent" stroke="#F1F3F4" strokeWidth="3" />
                               <circle cx="14" cy="14" r="11" fill="transparent" stroke="#3FEA58" strokeWidth="3" strokeDasharray="69.1" strokeDashoffset={69.1 * (1 - (0.7 - i*0.1))} />
                            </svg>
                            <span className="absolute text-[4px] font-bold">{Math.round((0.7 - i*0.1)*100)}%</span>
                         </div>
                      </div>
                      {/* Tasks Header */}
                      <div className="bg-brand text-white text-center py-0.5 font-bold uppercase">Tasks</div>
                      {/* Tiny Tasks */}
                      <div className="p-1 space-y-0.5">
                         {[1, 2, 3, 4].map(t => (
                            <div key={t} className="flex items-center gap-0.5">
                               <div className={`w-1.5 h-1.5 rounded-[0.5px] border ${t < 3 ? 'bg-brand/50 border-brand/70' : 'border-zinc-200'}`}></div>
                               <div className="h-0.5 flex-1 bg-zinc-50 rounded-full"></div>
                            </div>
                         ))}
                      </div>
                      {/* Completed Footer */}
                      <div className="mt-auto bg-brand/10 p-1 space-y-0.5 font-bold">
                         <div className="flex justify-between text-zinc-400 uppercase"><span>C</span><span>{i<3 ? '3' : '1'}</span></div>
                         <div className="flex justify-between text-zinc-400 uppercase"><span>P</span><span>{i<3 ? '1' : '3'}</span></div>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        ) : (
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        )}
      </div>
      
      <div className="p-6 md:p-8 flex-1 flex flex-col">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">{product.name}</h3>
        <p className="text-slate-500 text-sm mb-6 leading-relaxed">{product.description}</p>
        
        <ul className="space-y-3 mb-8 flex-1">
          {product.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
              <div className="mt-0.5 w-5 h-5 rounded-full bg-brand/20 flex items-center justify-center flex-shrink-0">
                 <Check className="w-3.5 h-3.5 text-green-700" strokeWidth={3} />
              </div>
              <span className="leading-snug">{feature}</span>
            </li>
          ))}
        </ul>
        
        <div className="mt-auto pt-6 border-t border-zinc-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Narxi</span>
            <span className="text-3xl font-extrabold text-slate-900">${product.price}</span>
          </div>
          
          <button 
            onClick={() => {
              const message = `Assalomu aleykum, ${product.name} plannerini harid qilmoqchiman`;
              const encodedMessage = encodeURIComponent(message);
              // Try deep link first, then fallback to web link
              window.location.href = `tg://resolve?domain=Abdulloh_asrarov&text=${encodedMessage}`;
              setTimeout(() => {
                window.open(`https://t.me/Abdulloh_asrarov?text=${encodedMessage}`, '_blank');
              }, 500);
            }}
            className="w-12 h-12 rounded-2xl bg-zinc-100 hover:bg-brand text-slate-700 hover:text-black flex items-center justify-center transition-all group-hover:shadow-md"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
