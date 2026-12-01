import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../api/posts";
import Navbar from "../components/Navbar";

function CreatePostPage() {
  const navigate = useNavigate();

  const [imagePrompt, setImagePrompt] = useState("");
  const [textPrompt, setTextPrompt] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await createPost({
        image_prompt: imagePrompt,
        text_prompt: textPrompt,
      });
      navigate("/dashboard");
    } catch {
      setError("Erro ao criar o post. Tente novamente.");
    } finally {
      setIsSubmitting(false);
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
              Novo Post
            </h1>
            <p className="text-xs text-zinc-400 uppercase mt-1 font-bold">
              Escreva os prompts para gerar imagem e texto com IA
            </p>
          </header>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div>
              <label
                htmlFor="imagePrompt"
                className="block text-xs font-black uppercase mb-1 text-zinc-300 tracking-wide"
              >
                Prompt de Imagem
                <span className="text-zinc-500 normal-case font-bold ml-1">
                  (Gradio)
                </span>
              </label>
              <textarea
                id="imagePrompt"
                value={imagePrompt}
                onChange={(e) => setImagePrompt(e.target.value)}
                required
                rows={4}
                className="w-full bg-zinc-950 border-1 border-zinc-600 p-3 text-zinc-100 font-bold focus:outline-none focus:bg-zinc-800 transition-colors resize-y"
                placeholder="Descreva a imagem que deseja gerar..."
              />
            </div>

            <div>
              <label
                htmlFor="textPrompt"
                className="block text-xs font-black uppercase mb-1 text-zinc-300 tracking-wide"
              >
                Prompt de Texto
                <span className="text-zinc-500 normal-case font-bold ml-1">
                  (Gemini)
                </span>
              </label>
              <textarea
                id="textPrompt"
                value={textPrompt}
                onChange={(e) => setTextPrompt(e.target.value)}
                required
                rows={4}
                className="w-full bg-zinc-950 border-1 border-zinc-600 p-3 text-zinc-100 font-bold focus:outline-none focus:bg-zinc-800 transition-colors resize-y"
                placeholder="Descreva o texto que deseja gerar..."
              />
            </div>

            {error && (
              <div className="border-1 border-rose-500 bg-rose-950/50 p-3 text-rose-400 text-xs font-bold uppercase">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-zinc-100 text-zinc-950 font-black uppercase p-3 hover:bg-zinc-300 active:translate-x-1 active:translate-y-1 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? "Gerando com IA..." : "Gerar Post"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CreatePostPage;
