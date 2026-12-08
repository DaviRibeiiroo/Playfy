import { useEffect, useRef, useState } from 'react';
import { RiPlayFill, RiPauseFill } from 'react-icons/ri';
import { toast } from 'react-toastify';
import { usePlayer } from '../context/PlayerContext';

function Player() {
  const {
    currentSong,
    playTrigger,
    isPlaying,
    setIsPlaying,
    nextSong,
    prevSong,
    shuffle,
    toggleShuffle,
    repeat,
    cycleRepeat,
    volume,
    setVolume,
    muted,
    toggleMute,
    isLiked,
    toggleLike,
  } = usePlayer();

  const audioRef = useRef(null);
  const lastTriggerRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!currentSong || !audioRef.current) return;
    if (lastTriggerRef.current === playTrigger) return;
    lastTriggerRef.current = playTrigger;

    setProgress(0);
    setTime(0);
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => setIsPlaying(false));
  }, [currentSong, playTrigger, setIsPlaying]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
  }

  return (
    <footer className="h-20 bg-black border-t border-zinc-800 px-4 flex items-center justify-between">
      <audio
        ref={audioRef}
        src={currentSong?.audio_url}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onTimeUpdate={(e) =>
          setProgress((e.target.currentTime / e.target.duration) * 100 || 0)
        }
        onError={() => currentSong && toast.error('Não foi possível tocar esta música.')}
      />

      {/* Bloco 1: música atual */}
      <div className="flex items-center gap-3 w-1/3">
        <div className="w-14 h-14 bg-zinc-800 rounded overflow-hidden shrink-0">
          {currentSong?.album?.cover_image && (
            <img
              src={currentSong.album.cover_image}
              alt=""
              onError={(e) => (e.currentTarget.style.display = 'none')}
              className="w-full h-full object-cover"
            />
          )}
        </div>
        <div className="flex flex-col min-w-0">
          <strong className="truncate">{currentSong ? currentSong.title : 'Nenhuma música tocando'}</strong>
          <span className="text-sm text-zinc-400 truncate">{currentSong?.album?.artist}</span>
        </div>
      </div>

      {/* Bloco 2: controle */}
      <div className="flex items-center justify-center w-1/3">
        <button
          onClick={togglePlay}
          className="cursor-pointer w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
        >
          {isPlaying ? <RiPauseFill size={24} /> : <RiPlayFill size={24} />}
        </button>
      </div>

      {/* Bloco 3: barra de progresso */}
      <div className="flex items-center justify-end w-1/3">
        <div className="w-40 h-1 bg-zinc-600 rounded-full">
          <div className="h-full bg-white rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </footer>
  );
}

export default Player;