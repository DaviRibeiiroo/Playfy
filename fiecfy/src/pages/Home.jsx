import { useCallback, useEffect, useState } from 'react';
import Layout from '../components/Layout.jsx';
import SongCard from '../components/SongCard.jsx';
import SkeletonCard from '../components/SkeletonCard.jsx';
import { getChartTracks, getTracksByGenre } from '../services/deezer';
import { generos } from '../mockData';
import { toast } from 'react-toastify';
import { usePlayer } from '../context/PlayerContext';

function Home() {
  const [songs, setSongs] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(generos[0]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { playSong } = usePlayer();
  const featured = songs[0];

  function playFeatured() {
    if (!featured?.audio_url) {
      toast.warn('Esta música não tem áudio disponível.');
      return;
    }
    playSong(featured, songs);
  }

  const loadSongs = useCallback(async (genre = generos[0]) => {
    setLoading(true);
    setError(false);
    try {
      const tracks =
        genre.label === 'Todos'
          ? await getChartTracks(30)
          : await getTracksByGenre(genre, 30);
      setSongs(tracks);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSongs(selectedGenre);
  }, [loadSongs, selectedGenre]);

  return (
    <Layout>
      {featured && (
        <section className="rounded-2xl bg-hero p-6 md:p-7 mb-6 flex items-center justify-between gap-6">
          <div className="min-w-0 flex flex-col items-start gap-2">
            <span className="font-semibold text-accent">Em destaque</span>
            <h1 className="font-display font-bold text-3xl md:text-4xl break-words">
              {featured.title}
            </h1>
            <span className="text-muted">{featured.album?.artist}</span>
            <button
              type="button"
              onClick={playFeatured}
              className="mt-2 h-11 px-6 rounded-full bg-accent text-bg font-semibold cursor-pointer hover:scale-105 transition-transform"
            >
              Ouvir agora
            </button>
          </div>
          <div
            aria-hidden="true"
            className="hidden sm:flex w-40 h-40 shrink-0 rounded-full bg-bg items-center justify-center overflow-hidden"
          >
            {featured.album?.cover_image ? (
              <img
                src={featured.album.cover_image}
                alt=""
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-accent" />
            )}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-2">
        {generos.map((genero) => {
          const active = selectedGenre.label === genero.label;
          return (
            <button
              key={genero.label}
              type="button"
              onClick={() => setSelectedGenre(genero)}
              className={`h-9 px-5 rounded-full flex items-center cursor-pointer transition-colors ${
                active
                  ? 'bg-accent text-bg font-semibold'
                  : 'bg-raised hover:bg-hover text-ink'
              }`}
            >
              {genero.label}
            </button>
          );
        })}
      </div>

      <h2 className="font-display text-2xl font-bold my-6">
        {selectedGenre.label === 'Todos' ? 'Músicas em alta' : selectedGenre.label}
      </h2>

      {loading && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="text-center py-16 text-muted flex flex-col items-center gap-4">
          <div>
            <p className="text-xl mb-2">Não foi possível carregar as músicas.</p>
            <p>Verifique sua conexão e tente novamente.</p>
          </div>
          <button
            type="button"
            onClick={() => loadSongs(selectedGenre)}
            className="h-10 px-6 rounded-full bg-accent text-bg font-semibold cursor-pointer hover:scale-105 transition-transform"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && songs.length === 0 && (
        <p className="text-center py-16 text-muted">Nenhuma música encontrada.</p>
      )}

      {!loading && !error && songs.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
          {songs.map((song) => (
            <SongCard key={song.id} song={song} queue={songs} />
          ))}
        </div>
      )}
    </Layout>
  );
}

export default Home;