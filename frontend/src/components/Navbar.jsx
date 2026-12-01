import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useState, useRef, useEffect } from "react";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  // Fecha o dropdown ao clicar fora
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-zinc-900 border-b-2 border-zinc-700 px-6 py-4 flex items-center justify-between">
      <Link
        to="/dashboard"
        className="text-2xl font-black text-zinc-100 uppercase tracking-tight hover:text-orange-500 transition-colors"
      >
        Kroma
      </Link>

      <div className="flex items-center gap-4">
        <Link
          to="/new"
          className="bg-orange-600 text-zinc-100 font-black uppercase text-xs px-4 py-2 hover:bg-orange-500 active:translate-x-0.5 active:translate-y-0.5 transition-all"
        >
          + Novo Post
        </Link>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="bg-zinc-800 border-1 border-zinc-600 text-zinc-300 font-bold text-sm px-4 py-2 hover:bg-zinc-700 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <span className="text-orange-500 font-black">
              {user?.username?.charAt(0).toUpperCase() || "?"}
            </span>
            {user?.username || "Usuário"}
            <span className={`text-xs transition-transform ${menuOpen ? "rotate-180" : ""}`}>
              ▼
            </span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full mt-1 bg-zinc-800 border-1 border-zinc-600 min-w-[180px] z-50">
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-zinc-300 hover:bg-zinc-700 hover:text-zinc-100 uppercase transition-colors"
              >
                Editar Perfil
              </Link>
              <div className="border-t-1 border-zinc-600" />
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 text-sm font-bold text-rose-400 hover:bg-zinc-700 uppercase transition-colors cursor-pointer"
              >
                Sair
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
