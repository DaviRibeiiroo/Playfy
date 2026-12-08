import { useState } from 'react';
import { PiMusicNotes } from 'react-icons/pi';
import { formatDuration } from '../utils/formatters';
import { toast } from 'react-toastify';
import { usePlayer } from '../context/PlayerContext';

export default function SongCard({ song }) {
  const [imgFailed, setImgFailed] = useState(false);
  const cover = song.album?.cover_image;
  const { currentSong, playSong } = usePlayer();
  const isCurrent = currentSong?.id === song.id;

  function handleClick() {
    if (!song.audio_url) {
      toast.warn('Esta música não tem áudio disponível.');
      return;
    }
    playSong(song);
  }

  return (
    <div onClick={handleClick} className="w-48 p-3 rounded-md bg-zinc-800/60 hover:bg-zinc-700/70 transition-colors cursor-pointer">
      {cover && !imgFailed ? (
        <img
          src={cover}
          alt={song.album?.title}
          onError={() => setImgFailed(true)}
          className="w-full aspect-square object-cover rounded-md mb-3"
        />
      ) : (
        <div className="w-full aspect-square rounded-md mb-3 bg-zinc-700 flex items-center justify-center text-zinc-400">
          <PiMusicNotes size={40} />
        </div>
      )}
      <h3 className={`font-semibold truncate ${isCurrent ? 'text-green-500' : ''}`}>{song.title}</h3>
      <p className="text-sm text-zinc-400 truncate">{song.album?.artist}</p>
      <p className="text-xs text-zinc-500 mt-1">{formatDuration(song.duration_seconds)}</p>
    </div>
  );
}