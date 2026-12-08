import { useEffect, useState } from 'react';
import ProfileBadge from './ProfileBadge';
import Logo from './Logo';
import { IoIosSearch, IoMdClose } from 'react-icons/io';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';
import { usePlayer } from '../context/PlayerContext';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { setAuthUser } = usePlayer();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  useEffect(() => {
    if (location.pathname === '/buscar') {
      setQuery(searchParams.get('q') || '');
    }
  }, [location.pathname, searchParams]);

  function handleSearchChange(e) {
    const value = e.target.value;
    setQuery(value);
    if (value.trim()) {
      navigate(`/buscar?q=${encodeURIComponent(value)}`, {
        replace: location.pathname === '/buscar',
      });
    } else if (location.pathname === '/buscar') {
      navigate('/buscar', { replace: true });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/buscar?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/buscar');
    }
  }

  function clearSearch() {
    setQuery('');
    if (location.pathname === '/buscar') {
      navigate('/buscar', { replace: true });
    }
  }

  async function handleLogout() {
    try {
      await api.post('/logout');
    } catch {
      // Continua logout local mesmo se a API estiver indisponível
    } finally {
      setAuthUser(null, null);
      toast.info('Você saiu da conta.');
      navigate('/login');
    }
  }

  return (
    <header className="h-16 shrink-0 flex items-center justify-between gap-4 px-3">
      <Logo />

      <form
        onSubmit={handleSubmit}
        className="flex-1 max-w-lg min-w-0 h-11 flex items-center gap-2 bg-raised rounded-full px-4 focus-within:ring-2 ring-accent"
      >
        <button
          type="submit"
          aria-label="Pesquisar"
          className="text-muted hover:text-ink cursor-pointer shrink-0"
        >
          <IoIosSearch size={20} />
        </button>
        <input
          type="text"
          value={query}
          onChange={handleSearchChange}
          aria-label="Buscar"
          placeholder="O que vai tocar agora?"
          className="flex-1 min-w-0 bg-transparent outline-none text-ink placeholder:text-muted"
        />
        {query && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Limpar busca"
            className="text-muted hover:text-ink cursor-pointer shrink-0"
          >
            <IoMdClose size={18} />
          </button>
        )}
      </form>

      <div className="flex gap-4 items-center">
        <ProfileBadge onLogout={handleLogout} />
      </div>
    </header>
  );
};

export default Header;