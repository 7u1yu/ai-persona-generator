import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const steps = ['分析产品定位', '识别用户群体', '构建行为模式', '生成画像卡片'];
const colors = ['bg-violet-400','bg-blue-400','bg-emerald-400','bg-amber-400'];

export function GeneratingState() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setStep((s) => Math.min(s + 1, steps.length)), 750);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex-1 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center gap-3 mb-8">
          {[0,1,2,3].map((i) => (
            <motion.div key={i}
              animate={{ scale: step > i ? [1, 1.2, 1] : 1 }}
              transition={{ repeat: step > i ? 0 : Infinity, duration: 1.2, delay: i * 0.3 }}
              className={`w-12 h-12 rounded-full ${colors[i]} flex items-center justify-center text-white font-bold text-sm`}>
              {step > i ? '✓' : '?'}
            </motion.div>
          ))}
        </div>
        <h3 className="text-lg font-display font-semibold text-surface-100 mb-6">AI 正在分析目标用户...</h3>
        <div className="space-y-2">
          {steps.map((s, i) => (
            <div key={s} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all ${
              i <= step ? 'text-surface-200' : 'text-surface-500'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                i < step ? 'bg-emerald-500/20 text-emerald-400' : i === step ? 'bg-violet-500/20 text-violet-400 animate-pulse' : 'bg-surface-800 text-surface-500'}`}>
                {i < step ? '✓' : i + 1}
              </span>
              {s}
              {i < step && <span className="ml-auto text-emerald-400">✓</span>}
            </div>
          ))}
        </div>
        <div className="mt-6 h-1 bg-surface-800 rounded-full overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full"
            initial={{ width: 0 }} animate={{ width: `${(step / steps.length) * 100}%` }} transition={{ duration: 0.5 }} />
        </div>
      </div>
    </div>
  );
}
