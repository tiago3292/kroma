const STATUS_CONFIG = {
  rascunho: {
    label: "Rascunho",
    color: "text-zinc-400",
    border: "border-zinc-600",
    bg: "bg-zinc-800/50",
    dot: "bg-zinc-400",
  },
  agendado: {
    label: "Agendado",
    color: "text-sky-400",
    border: "border-sky-500/50",
    bg: "bg-sky-950/30",
    dot: "bg-sky-400",
  },
  publicado: {
    label: "Publicado",
    color: "text-emerald-400",
    border: "border-emerald-500/50",
    bg: "bg-emerald-950/30",
    dot: "bg-emerald-400",
  },
  falhou: {
    label: "Falhou",
    color: "text-rose-400",
    border: "border-rose-500/50",
    bg: "bg-rose-950/30",
    dot: "bg-rose-400",
  },
};

function PostCard({ post, onClick }) {
  const cfg = STATUS_CONFIG[post.status] || STATUS_CONFIG.rascunho;

  // Formata a data de agendamento
  const scheduledLabel = post.scheduled_at
    ? new Date(post.scheduled_at).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Sem agendamento";

  return (
    <button
      onClick={() => onClick(post)}
      className={`w-full text-left bg-zinc-900 border-1 ${cfg.border} p-4 hover:bg-zinc-800 transition-colors cursor-pointer group`}
    >
      {/* Status badge */}
      <div className="flex items-center justify-between mb-3">
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-black uppercase ${cfg.color} ${cfg.bg} px-2 py-1`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
          {cfg.label}
        </span>
        <span className="text-xs text-zinc-500 font-bold">{scheduledLabel}</span>
      </div>

      {/* Texto do post (truncado) */}
      <p className="text-sm text-zinc-300 font-bold line-clamp-3 leading-relaxed mb-3">
        {post.text}
      </p>

      {/* Prompt original (resumo) */}
      <p className="text-xs text-zinc-500 truncate">
        <span className="text-zinc-600 font-black uppercase">Prompt:</span>{" "}
        {post.text_prompt}
      </p>

      {/* Indicador de hover */}
      <div className="mt-3 text-xs text-zinc-600 font-bold uppercase group-hover:text-orange-500 transition-colors">
        Clique para ver detalhes →
      </div>
    </button>
  );
}

export default PostCard;
