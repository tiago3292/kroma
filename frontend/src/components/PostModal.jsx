import { useState, useEffect } from "react";
import { updatePost, deletePost } from "../api/posts";

const SOCIAL_LABELS = {
  facebook: "Facebook",
  instagram: "Instagram",
  x: "X",
  linkedin: "LinkedIn",
};

function PostModal({ post, socials, onClose, onUpdated }) {
  const [text, setText] = useState(post.text);
  const [scheduledAt, setScheduledAt] = useState(
    post.scheduled_at
      ? new Date(post.scheduled_at).toISOString().slice(0, 16)
      : ""
  );
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const isEditable = ["rascunho", "agendado", "falhou"].includes(post.status);

  // Lista de redes ativas
  const activeSocials = Object.entries(socials || {}).filter(
    ([, v]) => v === true
  );

  // Fecha com ESC
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  async function handleSave() {
    setError(null);
    setSuccess(null);
    setIsSaving(true);

    try {
      const status = scheduledAt ? "agendado" : post.status;
      const updated = await updatePost(post.id, {
        text,
        scheduled_at: scheduledAt
          ? new Date(scheduledAt).toISOString()
          : post.scheduled_at,
        status,
      });
      setSuccess("Post atualizado com sucesso!");
      onUpdated(updated);
    } catch {
      setError("Erro ao salvar. Tente novamente.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Tem certeza que deseja excluir este post?")) return;
    setIsDeleting(true);
    try {
      await deletePost(post.id);
      onUpdated(null); // sinaliza remoção
      onClose();
    } catch {
      setError("Erro ao excluir.");
      setIsDeleting(false);
    }
  }

  return (
    // Overlay
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      {/* Modal */}
      <div className="bg-zinc-900 border-1 border-zinc-600 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b-1 border-zinc-600 px-6 py-4">
          <h2 className="text-xl font-black uppercase text-zinc-100">
            Detalhes do Post
          </h2>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-100 font-black text-xl transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Imagem gerada */}
          <div>
            <label className="block text-xs font-black uppercase mb-2 text-zinc-400 tracking-wide">
              Imagem Gerada
            </label>
            {post.image ? (
              <div className="bg-zinc-950 border-1 border-zinc-700 p-2">
                <img
                  src={
                    post.image.startsWith("http")
                      ? post.image
                      : `http://localhost:8000/static/${post.image}`
                  }
                  alt="Imagem gerada"
                  className="w-full max-h-64 object-contain"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "block";
                  }}
                />
                <p className="text-xs text-zinc-500 mt-1 hidden">
                  Não foi possível carregar a imagem.
                </p>
              </div>
            ) : (
              <div className="bg-zinc-950 border-1 border-zinc-700 p-6 text-center">
                <p className="text-sm text-zinc-500 font-bold">
                  Nenhuma imagem disponível
                </p>
              </div>
            )}
          </div>

          {/* Texto gerado */}
          <div>
            <label className="block text-xs font-black uppercase mb-2 text-zinc-400 tracking-wide">
              Texto Gerado
            </label>
            {isEditable ? (
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={5}
                className="w-full bg-zinc-950 border-1 border-zinc-600 p-3 text-zinc-100 font-bold text-sm focus:outline-none focus:bg-zinc-800 transition-colors resize-y"
              />
            ) : (
              <div className="bg-zinc-950 border-1 border-zinc-700 p-3 text-zinc-300 text-sm font-bold whitespace-pre-wrap">
                {post.text}
              </div>
            )}
          </div>

          {/* Data de agendamento */}
          {isEditable && (
            <div>
              <label className="block text-xs font-black uppercase mb-2 text-zinc-400 tracking-wide">
                Data de Agendamento
              </label>
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full bg-zinc-950 border-1 border-zinc-600 p-3 text-zinc-100 font-bold text-sm focus:outline-none focus:bg-zinc-800 transition-colors"
              />
            </div>
          )}

          {/* Redes sociais */}
          <div>
            <label className="block text-xs font-black uppercase mb-2 text-zinc-400 tracking-wide">
              Redes Sociais
            </label>
            {activeSocials.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {activeSocials.map(([key]) => (
                  <span
                    key={key}
                    className="bg-zinc-800 border-1 border-zinc-600 px-3 py-1 text-xs font-black uppercase text-zinc-300"
                  >
                    {SOCIAL_LABELS[key] || key}
                  </span>
                ))}
              </div>
            ) : (
              <div className="border-1 border-amber-500/50 bg-amber-950/30 p-4">
                <p className="text-sm text-amber-400 font-bold">
                  Você ainda não cadastrou nenhuma rede: Vá em{" "}
                  <span className="text-amber-300">'editar perfil'</span> e
                  adicione as suas redes e começe a agendar os seus posts!
                </p>
              </div>
            )}
          </div>

          {/* Erro do post (status falhou) */}
          {post.status === "falhou" && (
            <div className="border-1 border-rose-500 bg-rose-950/50 p-3">
              <p className="text-xs font-black uppercase text-rose-400 mb-1">
                Erro na publicação
              </p>
              <p className="text-sm text-rose-300 font-bold">
                Houve uma falha ao publicar este post. Edite o texto e/ou a data
                de agendamento e tente agendar novamente.
              </p>
            </div>
          )}

          {/* Mensagens de feedback */}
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

          {/* Prompts originais (info) */}
          <div className="border-t-1 border-zinc-700 pt-4 space-y-2">
            <p className="text-xs text-zinc-500">
              <span className="font-black uppercase text-zinc-600">
                Prompt de imagem:
              </span>{" "}
              {post.image_prompt}
            </p>
            <p className="text-xs text-zinc-500">
              <span className="font-black uppercase text-zinc-600">
                Prompt de texto:
              </span>{" "}
              {post.text_prompt}
            </p>
            <p className="text-xs text-zinc-500">
              <span className="font-black uppercase text-zinc-600">
                Criado em:
              </span>{" "}
              {new Date(post.created_at).toLocaleString("pt-BR")}
            </p>
          </div>
        </div>

        {/* Footer com ações */}
        <div className="border-t-1 border-zinc-600 px-6 py-4 flex items-center justify-between gap-3">
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="bg-rose-950/50 border-1 border-rose-500/50 text-rose-400 font-black uppercase text-xs px-4 py-2 hover:bg-rose-900/50 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {isDeleting ? "Excluindo..." : "Excluir"}
          </button>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="bg-zinc-800 border-1 border-zinc-600 text-zinc-300 font-black uppercase text-xs px-4 py-2 hover:bg-zinc-700 transition-colors cursor-pointer"
            >
              Fechar
            </button>

            {isEditable && (
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-zinc-100 text-zinc-950 font-black uppercase text-xs px-6 py-2 hover:bg-zinc-300 active:translate-x-0.5 active:translate-y-0.5 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isSaving ? "Salvando..." : "Salvar Alterações"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostModal;
