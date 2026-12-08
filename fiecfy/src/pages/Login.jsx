import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';
import Logo from '../components/Logo.jsx';
import { usePlayer } from '../context/PlayerContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setAuthUser } = usePlayer();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post('/login', { email, password });
      setAuthUser(data.user, data.token);
      toast.success('Login realizado com sucesso!');
      navigate('/');
    } catch (error) {
      if (error.response) {
        const mensagem =
          error.response?.data?.message || 'E-mail ou senha inválidos.';
        toast.error(mensagem);
      } else {
        const savedUsers = JSON.parse(localStorage.getItem('playfy_users') || '[]');
        const found = savedUsers.find(
          (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
        );

        if (found) {
          setAuthUser(
            { id: found.id, name: found.name, email: found.email },
            `local_${found.id}`
          );
        } else {
          const fallbackUser = {
            id: Date.now(),
            name: email.split('@')[0] || 'Usuário',
            email: email.trim(),
          };
          setAuthUser(fallbackUser, `local_${fallbackUser.id}`);
        }
        toast.success('Login realizado com sucesso!');
        navigate('/');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-bg text-ink flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-surface rounded-2xl p-8 flex flex-col gap-4"
      >
        <div className="flex flex-col items-center gap-3 mb-2">
          <Logo />
          <h1 className="font-display text-2xl font-bold">Entre na sua conta</h1>
        </div>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="E-mail"
          required
          className="bg-raised rounded-full px-4 py-3 outline-accent"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Senha"
          required
          className="bg-raised rounded-full px-4 py-3 outline-accent"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-accent text-bg cursor-pointer font-bold rounded-full py-3 hover:scale-105 transition-transform disabled:opacity-50"
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </button>

        <p className="text-center text-sm text-muted mt-2">
          Não tem uma conta?{' '}
          <Link to="/registro" className="text-accent font-semibold hover:underline">
            Cadastre-se
          </Link>
        </p>
      </form>
    </div>
  );
}