import { PiMusicNotes } from 'react-icons/pi';
import { RiHeartFill, RiHeartLine } from 'react-icons/ri';
import { usePlayer } from '../context/PlayerContext';

export default function NowPlaying() {
  const { currentSong, queue, playSong, isLiked, toggleLike } = usePlayer();
  if (!currentSong) return null;

  const cover = currentSong.album?.cover_image;
  const liked = isLiked(currentSong.id);
  const currentIndex = queue.findIndex((item) => item.id === currentSong.id);
  const upNext = currentIndex >= 0 ? queue.slice(currentIndex + 1, currentIndex + 6) : [];

  return (
    <aside className="hidden xl:flex w-72 shrink-0 bg-surface rounded-2xl p-5 flex-col gap-4 overflow-y-auto">
      <h2 className="font-semibold">Tocando agora</h2>

      <div className="relative aspect-square shrink-0 rounded-2xl overflow-hidden bg-hero flex items-center justify-center text-accent">
        <PiMusicNotes size={56} />
        {cover && (
          <img
            key={cover}
            src={cover}
            alt=""
            onError={(e) => (e.currentTarget.style.display = 'none')}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </div>

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-display font-bold text-xl truncate">{currentSong.title}</p>
          <p className="text-muted truncate">{currentSong.album?.artist}</p>
          {currentSong.album?.title && (
            <p className="text-xs text-muted truncate mt-1">{currentSong.album.title}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleLike(currentSong)}
          aria-label={liked ? 'Remover das curtidas' : 'Curtir música'}
          className={`p-2 rounded-full hover:bg-raised transition-colors cursor-pointer shrink-0 ${
            liked ? 'text-accent' : 'text-muted hover:text-ink'
          }`}
        >
          {liked ? <RiHeartFill size={20} /> : <RiHeartLine size={20} />}
        </button>
      </div>

      {upNext.length > 0 && (
        <div className="pt-3 border-t border-hover flex flex-col gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
            A seguir na fila
          </h3>
          <div className="flex flex-col gap-1">
            {upNext.map((song) => (
              <button
                key={song.id}
                type="button"
                onClick={() => playSong(song, queue)}
                className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-raised transition-colors cursor-pointer text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-hero overflow-hidden shrink-0 flex items-center justify-center text-accent">
                  {song.album?.cover_image ? (
                    <img src={song.album.cover_image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <PiMusicNotes size={16} />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">{song.title}</p>
                  <p className="text-xs text-muted truncate">{song.album?.artist}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}