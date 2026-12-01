import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { updateUser } from "../api/users";
import Navbar from "../components/Navbar";

const SOCIAL_NETWORKS = [
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "x", label: "X" },
  { key: "linkedin", label: "LinkedIn" },
];

// Salva/carrega redes do localStorage (protótipo sem integração real)
function getSocials() {
  try {
    return JSON.parse(localStorage.getItem("kroma_socials")) || {};
  } catch {
    return {};
  }
}

function saveSocials(socials) {
  localStorage.setItem("kroma_socials", JSON.stringify(socials));
}

function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [socials, setSocials] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (user) {
      setUsername(user.username);
      setEmail(user.email);
    }
    setSocials(getSocials());
  }, [user]);

  function toggleSocial(key) {
    setSocials((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsSaving(true);

    try {
      const updatedUser = await updateUser({ username, email });
      refreshUser(updatedUser);
      saveSocials(socials);
      setSuccess("Perfil atualizado com sucesso!");
    } catch (err) {
      if (err.response?.status === 422) {
        setError("Verifique os dados informados.");
      } else {
        setError("Erro ao atualizar perfil. Tente novamente.");
      }
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-mono">
      <Navbar />

      <main className="p-6 md:p-10 max-w-2xl mx-auto">
        <button
          onClick={() => navigate("/dashboard")}
          className="text-xs font-black uppercase text-zinc-500 hover:text-zinc-300 transition-colors mb-6 cursor-pointer"
        >
          ← Voltar ao Dashboard
        </button>

        <div className="bg-zinc-900 border-1 border-zinc-600">
          <header className="border-b-1 border-zinc-600 px-6 py-4">
            <h1 className="text-2xl font-black uppercase tracking-tight">
              Editar Perfil
            </h1>
            <p className="text-xs text-zinc-400 uppercase mt-1 font-bold">
              Atualize suas informações pessoais e redes sociais
            </p>
          </header>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Dados pessoais */}
            <div>
              <label
                htmlFor="username"
                className="block text-xs font-black uppercase mb-1 text-zinc-300 tracking-wide"
              >
                Usuário
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full bg-zinc-950 border-1 border-zinc-600 p-3 text-zinc-100 font-bold focus:outline-none focus:bg-zinc-800 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-black uppercase mb-1 text-zinc-300 tracking-wide"
              >
                E-mail
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-zinc-950 border-1 border-zinc-600 p-3 text-zinc-100 font-bold focus:outline-none focus:bg-zinc-800 transition-colors"
              />
            </div>

            {/* Redes sociais – toggle on/off */}
            <fieldset className="border-t-1 border-zinc-700 pt-6">
              <legend className="text-xs font-black uppercase text-zinc-400 tracking-wide mb-4">
                Redes Sociais Integradas
              </legend>
              <p className="text-xs text-zinc-500 font-bold mb-4">
                Ative as redes onde deseja publicar seus posts. (Protótipo – sem
                integração real)
              </p>

              <div className="space-y-3">
                {SOCIAL_NETWORKS.map((net) => (
                  <div
                    key={net.key}
                    className="flex items-center justify-between bg-zinc-950 border-1 border-zinc-700 p-3"
                  >
                    <span className="text-sm font-black uppercase text-zinc-300">
                      {net.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSocial(net.key)}
                      className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer ${
                        socials[net.key]
                          ? "bg-orange-600"
                          : "bg-zinc-700"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-zinc-100 rounded-full transition-transform ${
                          socials[net.key] ? "translate-x-6" : ""
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </fieldset>

            {/* Feedback */}
            {error && (
              <div className="border-1 border-rose-500 bg-rose-950/50 p-3 text-rose-400 text-xs font-bold uppercase">
                {error}
              </div>
            )}
            {success && (
              <div className="border-1 border-emerald-500 bg-emerald-950/50 p-3 text-emerald-400 text-xs font-bold uppercase">
                {success}
              </div>
            )}

            {/* Botão salvar */}
            <button
              type="submit"
              disabled={isSaving}
              className="w-full bg-zinc-100 text-zinc-950 font-black uppercase p-3 hover:bg-zinc-300 active:translate-x-1 active:translate-y-1 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isSaving ? "Salvando..." : "Salvar Perfil"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default ProfilePage;
