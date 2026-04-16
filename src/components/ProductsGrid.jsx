import { motion } from 'framer-motion';
import { productsData } from '../data/productsData';
import { ProductCard } from './ProductCard';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export const ProductsGrid = () => {
  return (
    <section className="py-24 bg-white relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">Har qanday maqsad uchun yechim</h2>
          <p className="text-lg text-slate-500">O'zingizga kerakli shablonni alohida xarid qilishingiz mumkin. Barcha jadvallar avtomatlashtirilgan bo'lib, darhol foydalanishga tayyor.</p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {productsData.map(product => (
            <motion.div key={product.id} variants={itemVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
