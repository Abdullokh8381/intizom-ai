import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductsGrid } from './components/ProductsGrid';
import { ComboOffer } from './components/ComboOffer';

function App() {
  return (
    <div className="font-sans min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1">
        <Hero />
        <ProductsGrid />
        <ComboOffer />
      </main>
      
      <footer className="py-10 border-t border-zinc-100 text-center text-sm text-slate-400 bg-white">
        <p>© {new Date().getFullYear()} IntizomAI. Barcha huquqlar himoyalangan.</p>
        <p className="mt-2">Muvaffaqiyat tizimdan boshlanadi.</p>
      </footer>
    </div>
  );
}

export default App;
