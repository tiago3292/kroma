import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { getPosts } from "../api/posts";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";
import PostModal from "../components/PostModal";

const SECTIONS = [
  { key: "rascunho", label: "Rascunhos" },
  { key: "agendado", label: "Agendados" },
  { key: "publicado", label: "Publicados" },
  { key: "falhou", label: "Falhou" },
];

// Redes sociais salvas no localStorage (protótipo)
function getSocials() {
  try {
    return JSON.parse(localStorage.getItem("kroma_socials")) || {};
  } catch {
    return {};
  }
}

function DashboardPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch {
        setError("Não foi possível carregar os posts.");
      } finally {
        setIsLoading(false);
      }
    }
    loadPosts();
  }, []);

  // Agrupa posts por status
  const grouped = {};
  for (const s of SECTIONS) {
    grouped[s.key] = posts.filter((p) => p.status === s.key);
  }

  // Callback quando o modal atualiza/deleta um post
  function handlePostUpdated(updatedPost) {
    if (updatedPost === null) {
      // post foi deletado
      setPosts((prev) => prev.filter((p) => p.id !== selectedPost.id));
      setSelectedPost(null);
    } else {
      setPosts((prev) =>
        prev.map((p) => (p.id === updatedPost.id ? updatedPost : p))
      );
      setSelectedPost(updatedPost);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 font-mono">
        <Navbar />
        <div className="p-8 flex items-center justify-center">
          <div className="border-1 border-zinc-600 p-6 bg-zinc-900 animate-pulse">
            <p className="text-xl font-black uppercase">
              Carregando dashboard...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 font-mono">
        <Navbar />
        <div className="p-8 flex items-center justify-center">
          <div className="border-1 border-rose-500 p-6 bg-zinc-900 text-rose-400">
            <p className="text-xl font-black uppercase">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-mono">
      <Navbar />

      <main className="p-6 md:p-10 space-y-10 max-w-7xl mx-auto">
        {/* Saudação */}
        <header>
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
            Olá, <span className="text-orange-500">{user?.username || "Usuário"}</span>!
          </h1>
          <p className="text-sm text-zinc-500 font-bold uppercase mt-1">
            Gerencie seus posts agendados
          </p>
        </header>

        {/* Seções por status */}
        {SECTIONS.map((section) => (
          <section key={section.key}>
            <div className="flex items-center gap-3 mb-4 border-b-1 border-zinc-800 pb-2">
              <h2 className="text-lg font-black uppercase text-zinc-300 tracking-tight">
                {section.label}
              </h2>
              <span className="bg-zinc-800 text-zinc-500 font-black text-xs px-2 py-0.5">
                {grouped[section.key].length}
              </span>
            </div>

            {grouped[section.key].length === 0 ? (
              <p className="text-sm text-zinc-600 font-bold italic">
                Nenhum post com este status.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {grouped[section.key].map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onClick={setSelectedPost}
                  />
                ))}
              </div>
            )}
          </section>
        ))}
      </main>

      {/* Modal de detalhes do post */}
      {selectedPost && (
        <PostModal
          post={selectedPost}
          socials={getSocials()}
          onClose={() => setSelectedPost(null)}
          onUpdated={handlePostUpdated}
        />
      )}
    </div>
  );
}

export default DashboardPage;
