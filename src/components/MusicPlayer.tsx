import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'NEON_GRID_OVERDRIVE.WAV', artist: 'AI_AGENT_X', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 2, title: 'SYNTH_SERENADE_V2.MP3', artist: 'NEURAL_NET_09', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3' },
  { id: 3, title: 'BYTEBEAT_BOUNCE.FLAC', artist: 'GLITCH_PROTOCOL', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrackIndex, isPlaying]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((e) => console.error("Playback failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev === 0 ? TRACKS.length - 1 : prev - 1));
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress(duration ? (current / duration) : 0);
    }
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  return (
    <div className="bg-neutral-950/80 border-2 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] p-6 flex flex-col gap-4 font-mono w-full max-w-sm ml-auto relative overflow-hidden backdrop-blur-sm">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(transparent_50%,rgba(0,0,0,1)_50%)] bg-[length:100%_4px]"></div>
      
      <div className="flex justify-between items-start mb-2">
        <div>
          <h2 className="text-cyan-400 font-pixel text-xs mb-2 truncate animate-pulse shadow-cyan-400/50 drop-shadow-md">
            {currentTrack.title}
          </h2>
          <p className="text-fuchsia-500 text-xs tracking-widest">{currentTrack.artist}</p>
        </div>
        <div className="bg-cyan-500/10 text-cyan-400 px-2 py-1 text-[10px] border border-cyan-500/50 blink-slow">
          ON_AIR
        </div>
      </div>

      <div className="w-full h-1 bg-neutral-800 relative">
        <div 
          className="absolute top-0 left-0 h-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] transition-all duration-100"
          style={{ width: `${progress * 100}%` }}
        ></div>
      </div>

      <div className="flex items-center justify-between mt-2">
        <div className="flex gap-4 items-center">
          <button 
            onClick={handlePrev}
            className="text-neutral-400 hover:text-cyan-400 transition-colors focus:outline-none"
          >
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="text-neutral-900 bg-cyan-400 hover:bg-cyan-300 hover:shadow-[0_0_15px_#22d3ee] p-2 rounded-none transition-all focus:outline-none"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>

          <button 
            onClick={handleNext}
            className="text-neutral-400 hover:text-cyan-400 transition-colors focus:outline-none"
          >
            <SkipForward size={20} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="text-neutral-400 hover:text-fuchsia-500 transition-colors focus:outline-none"
          >
            {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <input 
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (parseFloat(e.target.value) > 0) setIsMuted(false);
            }}
            className="w-16 accent-fuchsia-500 h-1 bg-neutral-800 appearance-none outline-none cursor-pointer"
          />
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
    </div>
  );
}
