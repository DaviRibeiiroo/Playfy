import { useState } from 'react';
import { PiMusicNotes } from 'react-icons/pi';
import { RiAddLine, RiHeartFill, RiHeartLine, RiPauseFill, RiPlayFill } from 'react-icons/ri';
import { formatDuration } from '../utils/formatters';
import { toast } from 'react-toastify';
import { usePlayer } from '../context/PlayerContext';

export default function SongCard({ song, queue = null }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cover = song.album?.cover_image;
  const {
    currentSong,
    isPlaying,
    playSong,
    isLiked,
    toggleLike,
    playlists,
    addSongToPlaylist,
    createPlaylist,
  } = usePlayer();

  const isCurrent = currentSong?.id === song.id;
  const liked = isLiked(song.id);

  function handleClick() {
    if (!song.audio_url) {
      toast.warn('Esta música não tem áudio disponível.');
      return;
    }
    playSong(song, queue);
  }

  function handleLike(e) {
    e.stopPropagation();
    toggleLike(song);
  }

  function handleToggleMenu(e) {
    e.stopPropagation();
    setMenuOpen((prev) => !prev);
  }

  function handleQuickCreate(e) {
    e.stopPropagation();
    const created = createPlaylist(`Playlist #${playlists.length + 1}`);
    if (created) {
      addSongToPlaylist(created.id, song);
    }
    setMenuOpen(false);
  }

  return (
    <div
      onClick={handleClick}
      className="min-w-0 p-3 rounded-2xl bg-raised hover:bg-hover transition-colors cursor-pointer group relative"
    >
      <div className="relative mb-3">
        {cover && !imgFailed ? (
          <img
            src={cover}
            alt={song.album?.title || song.title}
            onError={() => setImgFailed(true)}
            className="w-full aspect-square object-cover rounded-xl"
          />
        ) : (
          <div className="w-full aspect-square rounded-xl bg-hero flex items-center justify-center text-accent">
            <PiMusicNotes size={40} />
          </div>
        )}

        <span
          className={`absolute bottom-2 right-2 w-10 h-10 rounded-full bg-accent text-bg flex items-center justify-center shadow-lg transition-all ${
            isCurrent
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'
          }`}
        >
          {isCurrent && isPlaying ? <RiPauseFill size={22} /> : <RiPlayFill size={22} />}
        </span>
      </div>

      <h3 className={`font-semibold truncate ${isCurrent ? 'text-accent' : ''}`}>{song.title}</h3>
      <p className="text-sm text-muted truncate">{song.album?.artist}</p>

      <div className="flex items-center justify-between gap-2 mt-2">
        <p className="text-xs text-muted">{formatDuration(song.duration_seconds)}</p>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleLike}
            aria-label={liked ? 'Remover das curtidas' : 'Curtir música'}
            className={`p-1 rounded-full transition-colors cursor-pointer ${
              liked ? 'text-accent' : 'text-muted hover:text-ink'
            }`}
          >
            {liked ? <RiHeartFill size={16} /> : <RiHeartLine size={16} />}
          </button>

          <button
            type="button"
            onClick={handleToggleMenu}
            aria-label="Adicionar à playlist"
            className="p-1 rounded-full text-muted hover:text-ink transition-colors cursor-pointer"
          >
            <RiAddLine size={16} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute right-3 bottom-11 w-48 bg-surface border border-hover rounded-xl p-1.5 shadow-2xl z-30 flex flex-col gap-1"
        >
          <span className="text-[11px] font-semibold text-muted px-2 py-1">
            Adicionar à playlist
          </span>
          {playlists.map((pl) => (
            <button
              key={pl.id}
              type="button"
              onClick={() => {
                addSongToPlaylist(pl.id, song);
                setMenuOpen(false);
              }}
              className="text-left text-xs text-ink px-2 py-1.5 rounded-lg hover:bg-raised truncate cursor-pointer"
            >
              {pl.name}
            </button>
          ))}
          <button
            type="button"
            onClick={handleQuickCreate}
            className="text-left text-xs font-semibold text-accent px-2 py-1.5 rounded-lg hover:bg-raised cursor-pointer"
          >
            + Nova playlist
          </button>
        </div>
      )}
    </div>
  );
}