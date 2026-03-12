import { Trash2, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ProductListProps {
  products: Product[];
  onDelete: (id: number) => void;
}

export default function ProductList({ products, onDelete }: ProductListProps) {
  const calculateDaysLeft = (expiryDate: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(expiryDate);
    expiry.setHours(0, 0, 0, 0);
    
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const getStatusColor = (days: number) => {
    if (days < 0) return 'text-red-600 bg-red-50 border-red-100';
    if (days <= 10) return 'text-orange-600 bg-orange-50 border-orange-100';
    return 'text-emerald-600 bg-emerald-50 border-emerald-100';
  };

  const getStatusIcon = (days: number) => {
    if (days < 0) return <AlertCircle className="w-4 h-4" />;
    if (days <= 10) return <Clock className="w-4 h-4" />;
    return <CheckCircle2 className="w-4 h-4" />;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2 px-1">
        <h2 className="text-xl font-semibold text-zinc-800">Lista rokova</h2>
        <span className="text-xs font-medium bg-zinc-100 text-zinc-500 px-2 py-1 rounded-lg">
          {products.length} proizvoda
        </span>
      </div>

      <AnimatePresence mode="popLayout">
        {products.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 bg-white rounded-2xl border border-dashed border-zinc-300"
          >
            <Package className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
            <p className="text-zinc-500">Nema unetih proizvoda.</p>
          </motion.div>
        ) : (
          <div className="grid gap-3">
            {products.map((product) => {
              const daysLeft = calculateDaysLeft(product.expiry_date);
              const statusClass = getStatusColor(daysLeft);

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between group hover:border-emerald-200 transition-colors gap-3"
                >
                  <div className="flex-1">
                    <div className="flex items-start justify-between sm:block">
                      <h3 className="font-semibold text-zinc-900 text-base sm:text-lg">{product.name}</h3>
                      <button
                        onClick={() => onDelete(product.id)}
                        className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all sm:hidden"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                      <span className="text-xs sm:text-sm text-zinc-500 flex items-center gap-1">
                        Količina: <span className="font-medium text-zinc-700">{product.quantity}</span>
                      </span>
                      <span className="text-xs sm:text-sm text-zinc-500 flex items-center gap-1">
                        Ističe: <span className="font-medium text-zinc-700">{formatDate(product.expiry_date)}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className={`px-3 py-1.5 rounded-full border text-[10px] sm:text-xs font-semibold flex items-center gap-1.5 ${statusClass}`}>
                      {getStatusIcon(daysLeft)}
                      {daysLeft < 0 
                        ? `Isteklo pre ${Math.abs(daysLeft)} dana` 
                        : daysLeft === 0 
                          ? 'Ističe danas' 
                          : `Ističe za ${daysLeft} dana`}
                    </div>
                    
                    <button
                      onClick={() => onDelete(product.id)}
                      className="hidden sm:block p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { Package } from 'lucide-react';
