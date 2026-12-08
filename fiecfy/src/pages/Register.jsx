import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';
import Logo from '../components/Logo.jsx';
import { usePlayer } from '../context/PlayerContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setAuthUser } = usePlayer();

  async function handleSubmit(e) {
    e.preventDefault();

    if (password.length < 8) {
      toast.warn('A senha deve ter pelo menos 8 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('As senhas não coincidem.');
      return;
    }

    setLoading(true);

    try {
      const { data } = await api.post('/register', {
        name: name.trim(),
        email: email.trim(),
        password,
      });
      setAuthUser(data.user, data.token);
      toast.success('Conta criada com sucesso!');
      navigate('/');
    } catch (error) {
      if (error.response) {
        const mensagem =
          error.response?.data?.message || 'Não foi possível criar a conta.';
        toast.error(mensagem);
      } else {
        const savedUsers = JSON.parse(localStorage.getItem('playfy_users') || '[]');
        const exists = savedUsers.some(
          (u) => u.email.toLowerCase() === email.trim().toLowerCase()
        );
        if (exists) {
          toast.error('Já existe uma conta com este e-mail.');
          setLoading(false);
          return;
        }

        const newUser = {
          id: Date.now(),
          name: name.trim(),
          email: email.trim(),
          password,
        };
        localStorage.setItem('playfy_users', JSON.stringify([...savedUsers, newUser]));
        setAuthUser(
          { id: newUser.id, name: newUser.name, email: newUser.email },
          `local_${newUser.id}`
        );
        toast.success('Conta criada com sucesso!');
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
          <h1 className="font-display text-2xl font-bold">Crie sua conta</h1>
        </div>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nome completo"
          required
          className="bg-raised rounded-full px-4 py-3 outline-accent"
        />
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
          placeholder="Senha (mín. 8 caracteres)"
          required
          className="bg-raised rounded-full px-4 py-3 outline-accent"
        />
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirmar senha"
          required
          className="bg-raised rounded-full px-4 py-3 outline-accent"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-accent text-bg cursor-pointer font-bold rounded-full py-3 hover:scale-105 transition-transform disabled:opacity-50"
        >
          {loading ? 'Criando conta...' : 'Cadastrar'}
        </button>

        <p className="text-center text-sm text-muted mt-2">
          Já tem uma conta?{' '}
          <Link to="/login" className="text-accent font-semibold hover:underline">
            Entrar
          </Link>
        </p>
      </form>
    </div>
  );
}