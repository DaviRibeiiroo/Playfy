import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PiMusicNotes } from 'react-icons/pi';
import { RiAddLine, RiDeleteBin6Line, RiHeartFill, RiPlayFill } from 'react-icons/ri';
import Layout from '../components/Layout.jsx';
import SongCard from '../components/SongCard.jsx';
import { usePlayer } from '../context/PlayerContext';

export default function Library() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'curtidas';
  const initialPlaylistId = searchParams.get('playlist') || null;
  const openNew = searchParams.get('new') === '1';

  const [tab, setTab] = useState(initialTab);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(initialPlaylistId);
  const [creating, setCreating] = useState(openNew);
  const [playlistName, setPlaylistName] = useState('');

  const {
    likedSongs,
    playlists,
    recentSongs,
    playSong,
    createPlaylist,
    deletePlaylist,
    removeSongFromPlaylist,
  } = usePlayer();

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    const paramPlaylist = searchParams.get('playlist');
    const paramNew = searchParams.get('new');
    if (paramTab) setTab(paramTab);
    if (paramPlaylist) setSelectedPlaylistId(paramPlaylist);
    if (paramNew === '1') setCreating(true);
  }, [searchParams]);

  const activePlaylist = playlists.find((pl) => pl.id === selectedPlaylistId) || null;

  function handleTabChange(nextTab) {
    setTab(nextTab);
    setSelectedPlaylistId(null);
    setSearchParams({ tab: nextTab });
  }

  function handleCreatePlaylist(e) {
    e.preventDefault();
    if (!playlistName.trim()) return;
    const created = createPlaylist(playlistName);
    setPlaylistName('');
    setCreating(false);
    if (created) {
      setTab('playlists');
      setSelectedPlaylistId(created.id);
      setSearchParams({ tab: 'playlists', playlist: created.id });
    }
  }

  return (
    <Layout>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-2xl md:text-3xl font-bold">Sua Biblioteca</h1>

        <button
          type="button"
          onClick={() => {
            setTab('playlists');
            setCreating((prev) => !prev);
          }}
          className="h-10 px-5 rounded-full bg-accent text-bg font-semibold flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
        >
          <RiAddLine size={18} />
          Nova playlist
        </button>
      </div>

      {creating && (
        <form
          onSubmit={handleCreatePlaylist}
          className="mb-6 p-4 rounded-2xl bg-raised flex flex-wrap items-center gap-3"
        >
          <input
            type="text"
            value={playlistName}
            onChange={(e) => setPlaylistName(e.target.value)}
            placeholder="Nome da playlist"
            autoFocus
            className="flex-1 min-w-[200px] bg-surface rounded-full px-4 py-2.5 outline-accent text-ink placeholder:text-muted"
          />
          <button
            type="submit"
            className="h-10 px-6 rounded-full bg-accent text-bg font-semibold cursor-pointer"
          >
            Criar
          </button>
          <button
            type="button"
            onClick={() => setCreating(false)}
            className="h-10 px-5 rounded-full bg-hover text-muted hover:text-ink cursor-pointer"
          >
            Cancelar
          </button>
        </form>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          onClick={() => handleTabChange('curtidas')}
          className={`h-9 px-5 rounded-full cursor-pointer transition-colors ${
            tab === 'curtidas'
              ? 'bg-accent text-bg font-semibold'
              : 'bg-raised hover:bg-hover text-ink'
          }`}
        >
          Curtidas ({likedSongs.length})
        </button>
        <button
          type="button"
          onClick={() => handleTabChange('playlists')}
          className={`h-9 px-5 rounded-full cursor-pointer transition-colors ${
            tab === 'playlists'
              ? 'bg-accent text-bg font-semibold'
              : 'bg-raised hover:bg-hover text-ink'
          }`}
        >
          Playlists ({playlists.length})
        </button>
        <button
          type="button"
          onClick={() => handleTabChange('recentes')}
          className={`h-9 px-5 rounded-full cursor-pointer transition-colors ${
            tab === 'recentes'
              ? 'bg-accent text-bg font-semibold'
              : 'bg-raised hover:bg-hover text-ink'
          }`}
        >
          Recentes ({recentSongs.length})
        </button>
      </div>

      {tab === 'curtidas' && (
        <>
          {likedSongs.length > 0 && (
            <div className="rounded-2xl bg-hero p-5 mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-accent text-bg flex items-center justify-center shrink-0">
                  <RiHeartFill size={28} />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold">Músicas Curtidas</h2>
                  <p className="text-sm text-muted">{likedSongs.length} músicas salvas</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => playSong(likedSongs[0], likedSongs)}
                className="h-11 px-6 rounded-full bg-accent text-bg font-semibold flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
              >
                <RiPlayFill size={20} />
                Ouvir tudo
              </button>
            </div>
          )}

          {likedSongs.length === 0 ? (
            <p className="text-center py-16 text-muted">
              Você ainda não curtiu nenhuma música. Clique no coração de uma música para salvá-la aqui.
            </p>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
              {likedSongs.map((song) => (
                <SongCard key={song.id} song={song} queue={likedSongs} />
              ))}
            </div>
          )}
        </>
      )}

      {tab === 'playlists' && !activePlaylist && (
        <>
          {playlists.length === 0 ? (
            <p className="text-center py-16 text-muted">
              Nenhuma playlist criada ainda. Clique em "Nova playlist" para começar.
            </p>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
              {playlists.map((pl) => (
                <div
                  key={pl.id}
                  onClick={() => {
                    setSelectedPlaylistId(pl.id);
                    setSearchParams({ tab: 'playlists', playlist: pl.id });
                  }}
                  className="p-4 rounded-2xl bg-raised hover:bg-hover transition-colors cursor-pointer flex flex-col gap-3 group"
                >
                  <div className="aspect-square rounded-xl bg-hero flex items-center justify-center text-accent overflow-hidden">
                    {pl.songs[0]?.album?.cover_image ? (
                      <img
                        src={pl.songs[0].album.cover_image}
                        alt={pl.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <PiMusicNotes size={42} />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-semibold truncate">{pl.name}</h3>
                      <p className="text-xs text-muted">{pl.songs.length} músicas</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePlaylist(pl.id);
                      }}
                      aria-label={`Excluir ${pl.name}`}
                      className="p-1.5 rounded-full text-muted hover:text-ink hover:bg-surface cursor-pointer"
                    >
                      <RiDeleteBin6Line size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {tab === 'playlists' && activePlaylist && (
        <div>
          <div className="rounded-2xl bg-hero p-5 mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlaylistId(null);
                  setSearchParams({ tab: 'playlists' });
                }}
                className="text-xs font-semibold text-accent hover:underline cursor-pointer mb-1"
              >
                ← Voltar às playlists
              </button>
              <h2 className="font-display text-2xl font-bold">{activePlaylist.name}</h2>
              <p className="text-sm text-muted">{activePlaylist.songs.length} músicas</p>
            </div>

            <div className="flex items-center gap-3">
              {activePlaylist.songs.length > 0 && (
                <button
                  type="button"
                  onClick={() => playSong(activePlaylist.songs[0], activePlaylist.songs)}
                  className="h-11 px-6 rounded-full bg-accent text-bg font-semibold flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
                >
                  <RiPlayFill size={20} />
                  Ouvir tudo
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  deletePlaylist(activePlaylist.id);
                  setSelectedPlaylistId(null);
                  setSearchParams({ tab: 'playlists' });
                }}
                className="h-11 px-4 rounded-full bg-raised hover:bg-hover text-muted hover:text-ink cursor-pointer"
              >
                Excluir
              </button>
            </div>
          </div>

          {activePlaylist.songs.length === 0 ? (
            <p className="text-center py-12 text-muted">
              Esta playlist está vazia. Use o botão "+" nos cards de música para adicionar faixas.
            </p>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
              {activePlaylist.songs.map((song) => (
                <div key={song.id} className="flex flex-col gap-1">
                  <SongCard song={song} queue={activePlaylist.songs} />
                  <button
                    type="button"
                    onClick={() => removeSongFromPlaylist(activePlaylist.id, song.id)}
                    className="text-xs text-muted hover:text-ink py-1 cursor-pointer"
                  >
                    Remover da playlist
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'recentes' && (
        <>
          {recentSongs.length === 0 ? (
            <p className="text-center py-16 text-muted">
              Nenhuma música reproduzida recentemente.
            </p>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
              {recentSongs.map((song) => (
                <SongCard key={song.id} song={song} queue={recentSongs} />
              ))}
            </div>
          )}
        </>
      )}
    </Layout>
  );
}