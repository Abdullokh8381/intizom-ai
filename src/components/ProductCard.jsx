import { motion } from 'framer-motion';
import { Check, ShoppingCart } from 'lucide-react';

export const ProductCard = ({ product }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-3xl overflow-hidden border border-zinc-100 flex flex-col group h-full shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="h-44 bg-slate-50 relative overflow-hidden flex items-center justify-center border-b border-zinc-50 group">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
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
          
          <button className="w-12 h-12 rounded-2xl bg-zinc-100 hover:bg-brand text-slate-700 hover:text-black flex items-center justify-center transition-all group-hover:shadow-md">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
