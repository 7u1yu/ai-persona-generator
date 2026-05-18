import { motion } from 'framer-motion';
import { usePersonaStore } from '../store/usePersonaStore';

export function ErrorState() {
  const error = usePersonaStore((s) => s.error);
  const reset = usePersonaStore((s) => s.reset);

  return (
    <div className="flex-1 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 flex items-center justify-center text-3xl">⚠️</div>
        <h3 className="text-lg font-semibold text-surface-100 mb-2">生成遇到问题</h3>
        <p className="text-sm text-surface-400 mb-6">{error || '发生未知错误'}</p>
        <motion.button whileTap={{ scale: 0.97 }} onClick={reset}
          className="px-8 py-2.5 bg-surface-800 border border-surface-700/40 rounded-xl text-sm text-surface-300 hover:text-surface-200">返回重试</motion.button>
      </div>
    </div>
  );
}
