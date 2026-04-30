import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050510] relative overflow-hidden flex flex-col">
      {/* Glitch Overlay */ }
      <div className="pointer-events-none fixed inset-0 z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-30 mix-blend-overlay"></div>
      
      {/* Header */ }
      <header className="p-6 md:p-8 flex items-center justify-between z-10 font-pixel">
        <h1 className="text-cyan-400 text-xl md:text-2xl drop-shadow-[2px_2px_0px_rgba(236,72,153,0.8)] mix-blend-screen tracking-tighter">
          GLITCH<span className="text-fuchsia-500 drop-shadow-none">_SNAKE</span>
        </h1>
        <div className="text-neutral-500 font-mono text-xs">v0.9.1.beta</div>
      </header>

      {/* Main Content */ }
      <main className="flex-1 flex flex-col md:flex-row items-center justify-center p-4 md:p-8 gap-8 lg:gap-16 z-10 w-full max-w-7xl mx-auto">
        <div className="flex-1 w-full max-w-2xl flex justify-center">
          <SnakeGame />
        </div>
        
        <div className="w-full md:w-80 flex flex-col gap-8 md:self-end">
          <MusicPlayer />
        </div>
      </main>

      {/* Decorative ambient lights */ }
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/20 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-600/20 blur-[100px] rounded-full pointer-events-none -z-10"></div>
    </div>
  );
}
