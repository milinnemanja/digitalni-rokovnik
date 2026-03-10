import { useState, useEffect } from 'react';
import { LayoutDashboard, List, Store, Home as HomeIcon, Info } from 'lucide-react';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import Home from './components/Home';
import Instructions from './components/Instructions';
import { Product } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'home' | 'list' | 'add' | 'instructions'>('home');
  const [loading, setLoading] = useState(true);

  const loadProducts = () => {
    setLoading(true);
    try {
      const savedProducts = localStorage.getItem('digitalni_rokovnik_products');
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      }
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveProducts = (newProducts: Product[]) => {
    try {
      localStorage.setItem('digitalni_rokovnik_products', JSON.stringify(newProducts));
      setProducts(newProducts);
    } catch (error) {
      console.error('Failed to save products:', error);
    }
  };

  const addProduct = (newProduct: Omit<Product, 'id'>) => {
    const productWithId: Product = {
      ...newProduct,
      id: Date.now(), // Simple unique ID
    };
    const updatedProducts = [...products, productWithId].sort((a, b) => 
      new Date(a.expiry_date).getTime() - new Date(b.expiry_date).getTime()
    );
    saveProducts(updatedProducts);
    setActiveTab('list');
  };

  const deleteProduct = (id: number) => {
    const updatedProducts = products.filter(p => p.id !== id);
    saveProducts(updatedProducts);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 pb-24 md:pb-8">
      <AnimatePresence>
        {activeTab === 'home' && (
          <Home onNavigate={(tab) => setActiveTab(tab)} />
        )}
      </AnimatePresence>

      {/* Header - Hidden on Home */}
      {activeTab !== 'home' && (
        <header className="bg-white border-b border-zinc-200 sticky top-0 z-10">
          <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
            <button 
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Store className="w-5 h-5 text-white" />
              </div>
              <h1 className="font-bold text-lg tracking-tight hidden sm:block">Digitalni rokovnik</h1>
            </button>
            
            <nav className="hidden md:flex bg-zinc-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('list')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'list' 
                  ? 'bg-white text-emerald-600 shadow-sm' 
                  : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                <List className="w-4 h-4" />
                Lista
              </button>
              <button
                onClick={() => setActiveTab('add')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'add' 
                  ? 'bg-white text-emerald-600 shadow-sm' 
                  : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dodaj
              </button>
              <button
                onClick={() => setActiveTab('instructions')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'instructions' 
                  ? 'bg-white text-emerald-600 shadow-sm' 
                  : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                <Info className="w-4 h-4" />
                Uputstvo
              </button>
            </nav>
          </div>
        </header>
      )}

      <main className="max-w-3xl mx-auto px-4 py-6 md:py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'add' && (
            <motion.div
              key="add"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ProductForm onAdd={addProduct} />
            </motion.div>
          )}
          
          {activeTab === 'list' && (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : (
                <ProductList products={products} onDelete={deleteProduct} />
              )}
            </motion.div>
          )}

          {activeTab === 'instructions' && (
            <motion.div
              key="instructions"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Instructions onBack={() => setActiveTab('home')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Navigation - Hidden on Home */}
      {activeTab !== 'home' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-zinc-200 px-6 py-3 flex justify-around items-center md:hidden z-20">
          <button
            onClick={() => setActiveTab('home')}
            className="flex flex-col items-center gap-1 transition-colors text-zinc-400"
          >
            <HomeIcon className="w-6 h-6" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Početna</span>
          </button>
          <button
            onClick={() => setActiveTab('list')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'list' ? 'text-emerald-600' : 'text-zinc-400'
            }`}
          >
            <List className="w-6 h-6" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Lista</span>
          </button>
          <button
            onClick={() => setActiveTab('add')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'add' ? 'text-emerald-600' : 'text-zinc-400'
            }`}
          >
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Dodaj</span>
          </button>
          <button
            onClick={() => setActiveTab('instructions')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'instructions' ? 'text-emerald-600' : 'text-zinc-400'
            }`}
          >
            <Info className="w-6 h-6" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Uputstvo</span>
          </button>
        </div>
      )}

      {/* Footer info */}
      <footer className="max-w-3xl mx-auto px-4 py-8 text-center border-t border-zinc-200 mt-8 hidden md:block">
        <p className="text-sm text-zinc-400">
          Digitalni rokovnik &copy; {new Date().getFullYear()} | Napravio Nemanja Milin
        </p>
      </footer>
    </div>
  );
}

