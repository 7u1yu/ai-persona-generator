import { motion } from 'framer-motion';
import { usePersonaStore } from '../store/usePersonaStore';
import { PersonaCard } from './PersonaCard';
import { InsightsBox } from './InsightsBox';

export function ResultsState() {
  const data = usePersonaStore((s) => s.data);
  const startDemo = usePersonaStore((s) => s.startDemo);
  const reset = usePersonaStore((s) => s.reset);
  if (!data) return null;

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-2xl font-display font-bold text-surface-100">{data.productName}</h1>
          <p className="text-sm text-surface-400 mt-1 max-w-lg mx-auto">{data.productDesc}</p>
        </motion.div>

        <div className="flex justify-center gap-3">
          <button onClick={startDemo} className="px-6 py-2 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-xl text-sm hover:bg-violet-500/20 transition-colors">
            🔄 重新生成</button>
          <button onClick={reset} className="px-6 py-2 bg-surface-800/40 border border-surface-700/30 rounded-xl text-sm text-surface-400 hover:text-surface-200 transition-colors">
            ← 返回输入</button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.personas.map((p, i) => <PersonaCard key={p.name} persona={p} index={i} />)}
        </div>

        <InsightsBox summary={data.insights.summary} points={data.insights.points} />
      </div>
    </div>
  );
}
