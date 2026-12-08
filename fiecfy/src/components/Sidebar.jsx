import { HiMiniHome } from 'react-icons/hi2';
import { IoIosSearch } from 'react-icons/io';
import { PiMusicNotes } from 'react-icons/pi';
import { RiAddLine, RiHeartFill } from 'react-icons/ri';
import { NavLink, useNavigate } from 'react-router-dom';
import { usePlayer } from '../context/PlayerContext';

const menuItems = [
  {
    id: '1',
    label: 'Início',
    to: '/',
    icon: <HiMiniHome size={24} />,
  },
  {
    id: '2',
    label: 'Buscar',
    to: '/buscar',
    icon: <IoIosSearch size={24} />,
  },
  {
    id: '3',
    label: 'Sua Biblioteca',
    to: '/biblioteca',
    icon: <PiMusicNotes size={24} />,
  },
];

function Sidebar() {
  const { likedSongs, playlists } = usePlayer();
  const navigate = useNavigate();

  return (
    <aside className="w-16 md:w-64 shrink-0 bg-surface rounded-2xl p-3 flex flex-col gap-4 overflow-hidden">
      <nav className="flex flex-col gap-1">
        {menuItems.map((menu) => (
          <NavLink
            key={menu.id}
            to={menu.to}
            end={menu.to === '/'}
            aria-label={menu.label}
            className={({ isActive }) =>
              `h-11 px-2 md:px-3 rounded-xl flex items-center justify-center md:justify-start gap-4 font-semibold transition-colors ${
                isActive
                  ? 'bg-raised text-ink'
                  : 'text-muted hover:text-ink hover:bg-raised'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={isActive ? 'text-accent' : ''}>{menu.icon}</span>
                <span className="hidden md:inline">{menu.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="hidden md:flex flex-col gap-2 pt-3 border-t border-hover flex-1 min-h-0">
        <div className="flex items-center justify-between px-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Coleção
          </span>
          <button
            type="button"
            onClick={() => navigate('/biblioteca?tab=playlists&new=1')}
            title="Nova playlist"
            aria-label="Criar playlist"
            className="w-7 h-7 rounded-full hover:bg-raised text-muted hover:text-ink flex items-center justify-center cursor-pointer transition-colors"
          >
            <RiAddLine size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-1 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => navigate('/biblioteca?tab=curtidas')}
            className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-raised transition-colors cursor-pointer text-left"
          >
            <span className="w-9 h-9 rounded-lg bg-hero text-accent flex items-center justify-center shrink-0">
              <RiHeartFill size={16} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink truncate">Músicas Curtidas</p>
              <p className="text-xs text-muted">{likedSongs.length} músicas</p>
            </div>
          </button>

          {playlists.map((pl) => (
            <button
              key={pl.id}
              type="button"
              onClick={() => navigate(`/biblioteca?tab=playlists&playlist=${pl.id}`)}
              className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-raised transition-colors cursor-pointer text-left"
            >
              <span className="w-9 h-9 rounded-lg bg-raised text-muted flex items-center justify-center shrink-0">
                <PiMusicNotes size={16} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink truncate">{pl.name}</p>
                <p className="text-xs text-muted">{pl.songs.length} músicas</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;