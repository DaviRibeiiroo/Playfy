import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { IoIosSearch } from 'react-icons/io';
import Layout from '../components/Layout.jsx';
import SongCard from '../components/SongCard.jsx';
import SkeletonCard from '../components/SkeletonCard.jsx';
import { generos } from '../mockData';
import { getArtistTopTracks, searchArtists, searchTracks } from '../services/deezer';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') || '';

  const [songs, setSongs] = useState([]);
  const [artists, setArtists] = useState([]);
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setSongs([]);
      setArtists([]);
      setSelectedArtist(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setSelectedArtist(null);

    const timer = setTimeout(async () => {
      try {
        const [tracksRes, artistsRes] = await Promise.all([
          searchTracks(trimmed, 30),
          searchArtists(trimmed, 6),
        ]);
        if (!cancelled) {
          setSongs(tracksRes);
          setArtists(artistsRes);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  async function handleArtistClick(artist) {
    setSelectedArtist(artist);
    setLoading(true);
    try {
      const tracks = await getArtistTopTracks(artist.id, 25);
      setSongs(tracks);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="font-display text-2xl md:text-3xl font-bold">
          {selectedArtist
            ? `Mais ouvidas de ${selectedArtist.name}`
            : query.trim()
              ? `Resultados para "${query.trim()}"`
              : 'Buscar músicas e artistas'}
        </h1>
        {selectedArtist && (
          <button
            type="button"
            onClick={() => navigate(`/buscar?q=${encodeURIComponent(query)}`)}
            className="h-9 px-4 rounded-full bg-raised hover:bg-hover text-sm font-medium cursor-pointer"
          >
            Voltar aos resultados
          </button>
        )}
      </div>

      {!query.trim() && (
        <div>
          <p className="text-muted mb-5">
            Digite na barra acima ou explore um gênero abaixo:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {generos
              .filter((g) => g.label !== 'Todos')
              .map((genero) => (
                <button
                  key={genero.label}
                  type="button"
                  onClick={() =>
                    setSearchParams({ q: genero.query || genero.label })
                  }
                  className="h-28 p-5 rounded-2xl bg-hero hover:bg-hover transition-colors text-left flex flex-col justify-between cursor-pointer group"
                >
                  <IoIosSearch
                    size={22}
                    className="text-accent group-hover:scale-110 transition-transform"
                  />
                  <span className="font-display font-bold text-lg text-ink">
                    {genero.label}
                  </span>
                </button>
              ))}
          </div>
        </div>
      )}

      {query.trim() && loading && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {query.trim() && !loading && (
        <div className="flex flex-col gap-8">
          {!selectedArtist && artists.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold mb-4">Artistas</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                {artists.map((artist) => (
                  <button
                    key={artist.id}
                    type="button"
                    onClick={() => handleArtistClick(artist)}
                    className="p-3 rounded-2xl bg-raised hover:bg-hover transition-colors flex flex-col items-center gap-3 cursor-pointer text-center"
                  >
                    <img
                      src={artist.picture_medium || artist.picture}
                      alt={artist.name}
                      className="w-24 h-24 rounded-full object-cover bg-hero"
                    />
                    <span className="font-semibold text-sm truncate w-full">
                      {artist.name}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="font-display text-xl font-bold mb-4">Músicas</h2>
            {songs.length === 0 ? (
              <p className="text-center py-12 text-muted">
                Nenhuma música encontrada para "{query.trim()}".
              </p>
            ) : (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
                {songs.map((song) => (
                  <SongCard key={song.id} song={song} queue={songs} />
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </Layout>
  );
}