import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post("/login", { email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success("Login realizado com sucesso!");
      navigate("/");
    } catch (error) {
      const mensagem =
        error.response?.data?.message ||
        "Não foi possível conectar ao servidor.";
      toast.error(mensagem);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-zinc-900 rounded-xl p-8 flex flex-col gap-4"
      >
        <h1 className="text-3xl font-bold text-green-500 text-center">
          ♪ Playfy
        </h1>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="E-mail"
          required
          className="bg-zinc-800 rounded-full px-4 py-3"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Senha"
          required
          className="bg-zinc-800 rounded-full px-4 py-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 text-black font-bold rounded-full py-3 hover:scale-105 transition-transform disabled:opacity-50"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
