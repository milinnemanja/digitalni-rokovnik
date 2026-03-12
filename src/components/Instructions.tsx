import { Info, CheckCircle2, AlertCircle, Clock, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface InstructionsProps {
  onBack: () => void;
}

export default function Instructions({ onBack }: InstructionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 mb-6 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Nazad
      </button>

      <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
            <Info className="w-6 h-6 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-zinc-900">Kako se koristi aplikacija?</h2>
        </div>

        <div className="space-y-8">
          <section>
            <h3 className="text-lg font-semibold text-zinc-800 mb-3">1. Dodavanje proizvoda</h3>
            <p className="text-zinc-600 leading-relaxed">
              Kliknite na dugme <strong>"Dodaj"</strong> u navigaciji. Unesite naziv proizvoda, količinu i izaberite datum isteka roka trajanja. Nakon što kliknete na "Sačuvaj", proizvod će biti dodat u vaš rokovnik.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-zinc-800 mb-3">2. Praćenje statusa</h3>
            <p className="text-zinc-600 mb-4">Aplikacija automatski boji proizvode prema hitnosti:</p>
            
            <div className="grid gap-3">
              <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-100 rounded-2xl">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-red-700">Crveno: Rok je istekao</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-orange-50 border border-orange-100 rounded-2xl">
                <Clock className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-orange-700">Narandžasto: Ističe za 10 dana ili manje</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-100 rounded-2xl">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-700">Zeleno: Proizvod je u roku</span>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-zinc-800 mb-3">3. Upravljanje listom</h3>
            <p className="text-zinc-600 leading-relaxed">
              U listi možete videti tačan broj dana do isteka za svaki proizvod. Ako ste prodali proizvod ili ga bacili, možete ga obrisati klikom na ikonicu kante.
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
