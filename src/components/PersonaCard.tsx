import { motion } from 'framer-motion';
import type { Persona } from '../data/demoPersonas';

const avatarGradients = ['from-violet-500 to-purple-600', 'from-blue-500 to-cyan-600', 'from-emerald-500 to-teal-600', 'from-amber-500 to-orange-600', 'from-rose-500 to-pink-600'];

export function PersonaCard({ persona, index }: { persona: Persona; index: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.12 }}
      className="p-5 rounded-2xl bg-surface-900/40 border border-surface-700/30 hover:border-surface-600/50 transition-all">
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${avatarGradients[persona.avatarColor - 1] || avatarGradients[0]} flex items-center justify-center text-white font-bold text-lg shrink-0`}>
          {persona.initials}
        </div>
        <div className="min-w-0">
          <h4 className="font-semibold text-surface-100">{persona.name}</h4>
          <p className="text-xs text-surface-400 truncate">{persona.role}</p>
        </div>
      </div>

      {/* Quote */}
      <blockquote className="text-sm text-surface-300 italic border-l-2 border-violet-500/30 pl-3 mb-4 leading-relaxed">"{persona.quote}"</blockquote>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {persona.stats.map((st) => (
          <div key={st.label} className="p-2 rounded-lg bg-surface-800/30 text-center">
            <div className="text-xs font-bold text-surface-200">{st.value}</div>
            <div className="text-[10px] text-surface-500">{st.label}</div>
          </div>
        ))}
      </div>

      {/* Goals & Pain Points */}
      <div className="space-y-3 text-sm">
        <Section title="核心目标" items={persona.goals} color="text-emerald-400" />
        <Section title="痛点" items={persona.painPoints} color="text-red-400" />
        <Section title="行为特征" items={persona.behaviors} color="text-blue-400" />
      </div>

      {/* Scenarios */}
      <div className="mt-4 space-y-2">
        {persona.scenarios.map((sc, i) => (
          <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-surface-800/20 border border-surface-700/20 text-xs">
            <span className="text-base shrink-0">{sc.icon}</span>
            <span className="text-surface-300">{sc.text}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function Section({ title, items, color }: { title: string; items: string[]; color: string }) {
  return (
    <div>
      <h5 className={`text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${color}`}>{title}</h5>
      <ul className="space-y-1">
        {items.map((it, i) => <li key={i} className="text-surface-400 flex items-start gap-1.5"><span className="mt-1.5 w-1 h-1 rounded-full bg-surface-600 shrink-0" />{it}</li>)}
      </ul>
    </div>
  );
}
