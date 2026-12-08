import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar.jsx';
import Player from '../components/Player.jsx';
import Header from '../components/Header.jsx';
import SongCard from '../components/SongCard.jsx';
import SkeletonCard from '../components/SkeletonCard.jsx';
import api from '../services/api';

function Home() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadSongs() {
      try {
        const { data } = await api.get('/musicas');
        setSongs(data.data);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadSongs();
  }, []);

  return (
    <div className="h-screen bg-black text-white flex flex-col">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-zinc-900 rounded-lg m-2 p-2 overflow-y-auto">
          <Header />

          <h2 className="text-2xl font-bold my-6">Músicas</h2>

          {loading && (
            <div className="flex flex-wrap gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="text-center py-16 text-zinc-400">
              <p className="text-xl mb-2">Não foi possível carregar as músicas.</p>
              <p>Verifique se o servidor está no ar e recarregue a página.</p>
            </div>
          )}

          {!loading && !error && songs.length === 0 && (
            <p className="text-center py-16 text-zinc-400">Nenhuma música encontrada.</p>
          )}

          {!loading && !error && songs.length > 0 && (
            <div className="flex flex-wrap gap-6">
              {songs.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          )}
        </main>
      </div>
      <Player />
    </div>
  );
}

export default Home;