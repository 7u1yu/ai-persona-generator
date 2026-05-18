import { motion } from 'framer-motion';

interface Props { summary: string; points: string[]; }

export function InsightsBox({ summary, points }: Props) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
      className="p-6 rounded-2xl bg-gradient-to-br from-violet-500/5 to-blue-500/5 border border-violet-500/15">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">💡</span>
        <h3 className="font-semibold text-surface-100">AI 综合分析</h3>
      </div>
      <p className="text-sm text-surface-300 leading-relaxed mb-4">{summary}</p>
      <div className="space-y-2">
        {points.map((p, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-surface-900/40">
            <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 text-[10px] flex items-center justify-center font-bold shrink-0 mt-0.5">{i + 1}</span>
            <span className="text-sm text-surface-300">{p}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
