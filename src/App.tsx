import { Header } from './components/Header';
import { InputState } from './components/InputState';
import { GeneratingState } from './components/GeneratingState';
import { ResultsState } from './components/ResultsState';
import { ErrorState } from './components/ErrorState';
import { usePersonaStore } from './store/usePersonaStore';

export default function App() {
  const state = usePersonaStore((s) => s.state);

  return (
    <div className="h-screen flex flex-col bg-surface-950">
      <Header />
      {state === 'input' && <InputState />}
      {state === 'generating' && <GeneratingState />}
      {state === 'results' && <ResultsState />}
      {state === 'error' && <ErrorState />}
    </div>
  );
}
