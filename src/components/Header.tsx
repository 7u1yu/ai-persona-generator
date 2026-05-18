import { useState } from 'react';
import { usePersonaStore } from '../store/usePersonaStore';

export function Header() {
  const mode = usePersonaStore((s) => s.mode);
  const setMode = usePersonaStore((s) => s.setMode);
  const reset = usePersonaStore((s) => s.reset);
  const [showKey, setShowKey] = useState(false);
  const [key, setKey] = useState(() => localStorage.getItem('persona_api_key') || '');

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-surface-950/80 border-b border-surface-700/30">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <button onClick={reset} className="flex items-center gap-2 text-sm text-surface-400 hover:text-surface-200 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          返回
        </button>
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-surface-200">AI 人设生成器</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-violet-500/10 text-violet-400 border border-violet-500/20">AI × UX Research</span>
        </div>
        <div className="flex items-center gap-2">
          {showKey ? (
            <div className="flex items-center gap-2">
              <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="Anthropic API Key" type="password"
                className="px-2 py-1 text-xs bg-surface-800 border border-surface-700 rounded-lg text-surface-200 w-40 outline-none focus:border-violet-500" />
              <button onClick={() => { localStorage.setItem('persona_api_key', key.trim()); setShowKey(false); setMode('live'); }}
                className="px-2 py-1 text-xs bg-violet-500 text-white rounded-lg hover:bg-violet-600">确定</button>
            </div>
          ) : (
            <button onClick={mode === 'demo' ? () => (localStorage.getItem('persona_api_key') ? setMode('live') : setShowKey(true)) : () => setMode('demo')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                mode === 'live' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-surface-800 text-surface-400 border border-surface-700/30'
              }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${mode === 'live' ? 'bg-emerald-400' : 'bg-surface-500'}`} />
              {mode === 'demo' ? 'Demo' : 'Live'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
