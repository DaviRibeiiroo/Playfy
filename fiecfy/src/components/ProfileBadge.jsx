import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { RiLoginBoxLine, RiLogoutBoxRLine, RiUser3Line, RiUserAddLine } from 'react-icons/ri';
import { PiMusicNotes } from 'react-icons/pi';
import { usePlayer } from '../context/PlayerContext';

function ProfileBadge({ onLogout }) {
  const { user } = usePlayer();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  const initial = user?.name?.[0]?.toUpperCase() || 'P';

  useEffect(() => {
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        title={user?.name || 'Perfil'}
        aria-expanded={open}
        aria-label="Menu do perfil"
        className="w-10 h-10 shrink-0 rounded-full bg-hero text-ink font-semibold flex items-center justify-center cursor-pointer ring-2 ring-transparent hover:ring-accent transition-all overflow-hidden"
      >
        {user?.avatar ? (
          <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
        ) : (
          initial
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-60 bg-surface border border-hover rounded-2xl p-2 shadow-2xl z-50 flex flex-col gap-1">
          {user ? (
            <>
              <div className="px-3 py-2 border-b border-hover mb-1">
                <p className="font-semibold text-ink truncate flex items-center gap-2">
                  <RiUser3Line className="text-accent shrink-0" />
                  <span className="truncate">{user.name}</span>
                </p>
                {user.email && (
                  <p className="text-xs text-muted truncate mt-0.5">{user.email}</p>
                )}
              </div>

              <Link
                to="/biblioteca"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-raised transition-colors"
              >
                <PiMusicNotes size={18} className="text-accent" />
                Sua Biblioteca
              </Link>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onLogout?.();
                }}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-muted hover:text-ink hover:bg-raised transition-colors cursor-pointer text-left w-full"
              >
                <RiLogoutBoxRLine size={18} className="text-accent" />
                Sair
              </button>
            </>
          ) : (
            <>
              <div className="px-3 py-2 border-b border-hover mb-1">
                <p className="font-semibold text-ink text-sm">Conta Playfy</p>
                <p className="text-xs text-muted">Entre ou crie sua conta</p>
              </div>

              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-raised transition-colors"
              >
                <RiLoginBoxLine size={18} className="text-accent" />
                Entrar
              </Link>

              <Link
                to="/registro"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-raised transition-colors"
              >
                <RiUserAddLine size={18} className="text-accent" />
                Criar conta
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default ProfileBadge;