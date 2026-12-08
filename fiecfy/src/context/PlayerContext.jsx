import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const PlayerContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [playTrigger, setPlayTrigger] = useState(0);
  const [queue, setQueue] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState('off');
  const [volume, setVolumeState] = useState(() => Number(readStorage('playfy_volume', 0.8)));
  const [muted, setMuted] = useState(false);

  const [likedSongs, setLikedSongs] = useState(() => readStorage('playfy_liked', []));
  const [playlists, setPlaylists] = useState(() => readStorage('playfy_playlists', []));
  const [recentSongs, setRecentSongs] = useState(() => readStorage('playfy_recent', []));
  const [user, setUser] = useState(() => readStorage('user', null));

  useEffect(() => {
    localStorage.setItem('playfy_liked', JSON.stringify(likedSongs));
  }, [likedSongs]);

  useEffect(() => {
    localStorage.setItem('playfy_playlists', JSON.stringify(playlists));
  }, [playlists]);

  useEffect(() => {
    localStorage.setItem('playfy_recent', JSON.stringify(recentSongs));
  }, [recentSongs]);

  useEffect(() => {
    localStorage.setItem('playfy_volume', JSON.stringify(volume));
  }, [volume]);

  const setAuthUser = useCallback((nextUser, token = null) => {
    if (token) localStorage.setItem('token', token);
    if (nextUser) {
      localStorage.setItem('user', JSON.stringify(nextUser));
    } else {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
    setUser(nextUser);
  }, []);

  const addToRecent = useCallback((song) => {
    if (!song?.id) return;
    setRecentSongs((prev) => [song, ...prev.filter((item) => item.id !== song.id)].slice(0, 30));
  }, []);

  const playSong = useCallback(
    (song, list = null) => {
      if (!song?.audio_url) {
        toast.warn('Esta música não tem áudio disponível.');
        return;
      }

      if (Array.isArray(list) && list.length > 0) {
        const playable = list.filter((item) => item.audio_url);
        setQueue(playable.length > 0 ? playable : [song]);
      } else {
        setQueue((prev) => (prev.some((item) => item.id === song.id) ? prev : [song, ...prev]));
      }

      setCurrentSong(song);
      setPlayTrigger((prev) => prev + 1);
      setIsPlaying(true);
      addToRecent(song);
    },
    [addToRecent]
  );

  const nextSong = useCallback(
    (fromEnded = false) => {
      if (!currentSong || queue.length === 0) return;

      if (fromEnded && repeat === 'one') {
        setPlayTrigger((prev) => prev + 1);
        setIsPlaying(true);
        return;
      }

      const currentIndex = queue.findIndex((item) => item.id === currentSong.id);

      if (shuffle && queue.length > 1) {
        let randomIndex = currentIndex;
        while (randomIndex === currentIndex) {
          randomIndex = Math.floor(Math.random() * queue.length);
        }
        const next = queue[randomIndex];
        setCurrentSong(next);
        setPlayTrigger((prev) => prev + 1);
        setIsPlaying(true);
        addToRecent(next);
        return;
      }

      const nextIndex = currentIndex + 1;
      if (nextIndex < queue.length) {
        const next = queue[nextIndex];
        setCurrentSong(next);
        setPlayTrigger((prev) => prev + 1);
        setIsPlaying(true);
        addToRecent(next);
      } else if (repeat === 'all' || !fromEnded) {
        const first = queue[0];
        setCurrentSong(first);
        setPlayTrigger((prev) => prev + 1);
        setIsPlaying(true);
        addToRecent(first);
      } else {
        setIsPlaying(false);
      }
    },
    [addToRecent, currentSong, queue, repeat, shuffle]
  );

  const prevSong = useCallback(() => {
    if (!currentSong || queue.length === 0) return;
    const currentIndex = queue.findIndex((item) => item.id === currentSong.id);
    const prevIndex = currentIndex <= 0 ? queue.length - 1 : currentIndex - 1;
    const prev = queue[prevIndex];
    setCurrentSong(prev);
    setPlayTrigger((t) => t + 1);
    setIsPlaying(true);
    addToRecent(prev);
  }, [addToRecent, currentSong, queue]);

  const toggleShuffle = useCallback(() => {
    setShuffle((prev) => !prev);
  }, []);

  const cycleRepeat = useCallback(() => {
    setRepeat((prev) => {
      if (prev === 'off') return 'all';
      if (prev === 'all') return 'one';
      return 'off';
    });
  }, []);

  const setVolume = useCallback((val) => {
    const clamped = Math.max(0, Math.min(1, Number(val)));
    setVolumeState(clamped);
    if (clamped > 0) setMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => !prev);
  }, []);

  const isLiked = useCallback(
    (songId) => likedSongs.some((item) => item.id === songId),
    [likedSongs]
  );

  const toggleLike = useCallback((song) => {
    if (!song?.id) return;
    setLikedSongs((prev) => {
      const exists = prev.some((item) => item.id === song.id);
      if (exists) {
        toast.info('Removida das curtidas.');
        return prev.filter((item) => item.id !== song.id);
      }
      toast.success('Adicionada às curtidas!');
      return [song, ...prev];
    });
  }, []);

  const createPlaylist = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const newPlaylist = {
      id: `pl_${Date.now()}`,
      name: trimmed,
      songs: [],
      createdAt: new Date().toISOString(),
    };
    setPlaylists((prev) => [newPlaylist, ...prev]);
    toast.success(`Playlist "${trimmed}" criada!`);
    return newPlaylist;
  }, []);

  const deletePlaylist = useCallback((playlistId) => {
    setPlaylists((prev) => prev.filter((pl) => pl.id !== playlistId));
    toast.info('Playlist removida.');
  }, []);

  const addSongToPlaylist = useCallback((playlistId, song) => {
    if (!song?.id) return;
    setPlaylists((prev) =>
      prev.map((pl) => {
        if (pl.id !== playlistId) return pl;
        if (pl.songs.some((s) => s.id === song.id)) {
          toast.info(`"${song.title}" já está em "${pl.name}".`);
          return pl;
        }
        toast.success(`Adicionada em "${pl.name}"!`);
        return { ...pl, songs: [...pl.songs, song] };
      })
    );
  }, []);

  const removeSongFromPlaylist = useCallback((playlistId, songId) => {
    setPlaylists((prev) =>
      prev.map((pl) =>
        pl.id === playlistId
          ? { ...pl, songs: pl.songs.filter((s) => s.id !== songId) }
          : pl
      )
    );
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        playTrigger,
        queue,
        isPlaying,
        setIsPlaying,
        playSong,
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
        likedSongs,
        isLiked,
        toggleLike,
        playlists,
        createPlaylist,
        deletePlaylist,
        addSongToPlaylist,
        removeSongFromPlaylist,
        recentSongs,
        user,
        setAuthUser,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer deve ser usado dentro de PlayerProvider');
  return ctx;
}