import { useState } from 'react';
import { usePersonaStore } from '../store/usePersonaStore';

export function TagInput() {
  const tags = usePersonaStore((s) => s.tags);
  const addTag = usePersonaStore((s) => s.addTag);
  const removeTag = usePersonaStore((s) => s.removeTag);
  const [val, setVal] = useState('');

  const handleAdd = () => {
    if (val.trim()) { addTag(val.trim()); setVal(''); }
  };

  return (
    <div>
      <label className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-2 block">目标用户标签</label>
      <div className="flex flex-wrap gap-1.5 mb-2">
        {tags.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-violet-500/10 text-violet-400 border border-violet-500/20">
            {t}
            <button onClick={() => removeTag(i)} className="text-violet-400/60 hover:text-violet-300">×</button>
          </span>
        ))}
      </div>
      <input value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAdd())}
        placeholder="输入标签后按回车添加..." className="w-full px-3 py-2 bg-surface-800/40 border border-surface-700/40 rounded-lg text-sm text-surface-200 placeholder-surface-500 outline-none focus:border-violet-500/50" />
    </div>
  );
}
