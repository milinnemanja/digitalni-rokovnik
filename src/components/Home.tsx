import { Store, BookOpen, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeProps {
  onNavigate: (tab: 'list' | 'add' | 'instructions') => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="fixed inset-0 bg-zinc-50 flex flex-col items-center justify-center p-6 text-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="w-20 h-20 bg-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-500/20">
          <Store className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-3xl font-bold text-zinc-900 mb-3 tracking-tight">
          Dobrodošli na aplikaciju <br />
          <span className="text-emerald-600">Digitalni rokovnik</span>
        </h1>
        
        <p className="text-zinc-500 mb-10 text-lg">
          Pratite rokove na najbolji način.
        </p>

        <div className="space-y-4">
          <button
            onClick={() => onNavigate('list')}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-emerald-600/10 group"
          >
            Idi na Rokovnik
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate('instructions')}
            className="w-full bg-white hover:bg-zinc-50 text-zinc-700 font-semibold py-4 rounded-2xl transition-all border border-zinc-200 flex items-center justify-center gap-3"
          >
            <BookOpen className="w-5 h-5 text-zinc-400" />
            Uputstvo
          </button>
        </div>

        <div className="mt-16">
          <p className="text-zinc-400 text-sm font-medium">
            Napravio <span className="text-zinc-600">Nemanja Milin</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
