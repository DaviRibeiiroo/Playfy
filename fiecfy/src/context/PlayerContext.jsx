import { createContext, useContext, useState } from 'react';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  function playSong(song) {
    setCurrentSong(song);
  }

  return (
    <PlayerContext.Provider value={{ currentSong, isPlaying, setIsPlaying, playSong }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  return useContext(PlayerContext);
}