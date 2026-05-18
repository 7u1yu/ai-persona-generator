import { create } from 'zustand';
import { DEMO_PERSONAS, type PersonaData } from '../data/demoPersonas';

type AppState = 'input' | 'generating' | 'results' | 'error';

interface PersonaStore {
  state: AppState; mode: 'demo' | 'live';
  productName: string; productDesc: string; tags: string[];
  data: PersonaData | null; error: string | null;

  setState: (s: AppState) => void; setMode: (m: 'demo' | 'live') => void;
  setProductName: (n: string) => void; setProductDesc: (d: string) => void;
  addTag: (t: string) => void; removeTag: (i: number) => void;
  loadDemo: (key: string) => void; startDemo: () => void;
  reset: () => void;
}

export const usePersonaStore = create<PersonaStore>((set) => ({
  state: 'input', mode: 'demo', productName: '', productDesc: '', tags: [],
  data: null, error: null,

  setState: (s) => set({ state: s }), setMode: (m) => set({ mode: m }),
  setProductName: (n) => set({ productName: n }), setProductDesc: (d) => set({ productDesc: d }),
  addTag: (t) => set((s) => s.tags.includes(t) ? s : { tags: [...s.tags, t] }),
  removeTag: (i) => set((s) => ({ tags: s.tags.filter((_, idx) => idx !== i) })),

  loadDemo: (key) => {
    const d = DEMO_PERSONAS[key];
    if (!d) return;
    set({ productName: d.productName, productDesc: d.productDesc, state: 'generating' });
    setTimeout(() => set({ data: d, state: 'results' }), 3000);
  },
  startDemo: () => {
    set({ state: 'generating' });
    const keys = Object.keys(DEMO_PERSONAS);
    const d = DEMO_PERSONAS[keys[Math.floor(Math.random() * keys.length)]];
    setTimeout(() => set({ data: d, state: 'results' }), 3000);
  },
  reset: () => set({ state: 'input', data: null, error: null, tags: [] }),
}));
