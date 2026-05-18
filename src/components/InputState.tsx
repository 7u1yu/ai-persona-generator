import { motion } from 'framer-motion';
import { usePersonaStore } from '../store/usePersonaStore';
import { TagInput } from './TagInput';

const demos = [
  { key: 'smartHome', label: '智能家居', desc: '全屋智能控制中心' },
  { key: 'aiNote', label: 'AI 笔记', desc: '智能知识管理工具' },
  { key: 'fitness', label: '健身社交', desc: 'AI 健身社区平台' },
];

export function InputState() {
  const productName = usePersonaStore((s) => s.productName);
  const productDesc = usePersonaStore((s) => s.productDesc);
  const setProductName = usePersonaStore((s) => s.setProductName);
  const setProductDesc = usePersonaStore((s) => s.setProductDesc);
  const startDemo = usePersonaStore((s) => s.startDemo);
  const loadDemo = usePersonaStore((s) => s.loadDemo);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-violet-500/10 flex items-center justify-center text-3xl">👥</div>
          <h1 className="text-2xl font-display font-bold text-surface-100 mb-2">从产品描述到用户画像</h1>
          <p className="text-sm text-surface-400 max-w-md mx-auto">输入产品信息，AI 将生成 3-4 个精细化的用户画像，包括行为模式、痛点分析和使用场景</p>
          <div className="flex justify-center gap-3 mt-4 flex-wrap">
            {['3-5 张画像', '痛点分析', '场景地图', '行为洞察'].map((b) => (
              <span key={b} className="px-2.5 py-1 rounded-full text-[10px] bg-violet-500/5 text-violet-400 border border-violet-500/15">{b}</span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="space-y-4 p-6 rounded-2xl bg-surface-900/40 border border-surface-700/30">
          <div>
            <label className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-2 block">产品名称</label>
            <input value={productName} onChange={(e) => setProductName(e.target.value)}
              placeholder="例如：智能家居控制中心" className="w-full px-3 py-2.5 bg-surface-800/40 border border-surface-700/40 rounded-lg text-sm text-surface-200 placeholder-surface-500 outline-none focus:border-violet-500/50" />
          </div>
          <div>
            <label className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-2 block">产品描述</label>
            <textarea value={productDesc} onChange={(e) => setProductDesc(e.target.value)} rows={4}
              placeholder="描述产品的核心功能、目标用户和使用场景..." className="w-full px-3 py-2.5 bg-surface-800/40 border border-surface-700/40 rounded-lg text-sm text-surface-200 placeholder-surface-500 outline-none focus:border-violet-500/50 resize-none" />
          </div>
          <TagInput />
          <motion.button whileTap={{ scale: 0.97 }} onClick={startDemo}
            className="w-full py-3 bg-violet-500 hover:bg-violet-600 text-white font-medium rounded-xl text-sm transition-colors flex items-center justify-center gap-2">
            ✨ 生成用户画像
          </motion.button>
        </motion.div>

        <div className="relative"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-surface-700/30" /></div>
          <div className="relative flex justify-center"><span className="px-3 bg-surface-950 text-xs text-surface-500">快速 Demo</span></div></div>
        <div className="grid grid-cols-3 gap-3">
          {demos.map((d) => (
            <motion.button key={d.key} whileTap={{ scale: 0.95 }} onClick={() => loadDemo(d.key)}
              className="py-3 rounded-xl bg-surface-800/40 border border-surface-700/30 hover:border-violet-500/30 hover:bg-surface-800/60 transition-all">
              <div className="text-xs font-medium text-surface-200">{d.label}</div><div className="text-[10px] text-surface-500 mt-0.5">{d.desc}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
