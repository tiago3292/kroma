/*import { useState, useEffect } from "react";
import { getDashboard, getCurrentUser } from "../api/users";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";*/

function DashboardPage() {
  /*const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);

  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
  async function loadDashboard() {
    try {
      const [dashboardData, userData] = await Promise.all([
        getDashboard(),
        getCurrentUser(),
      ]);
      setDashboard(dashboardData);
      setUser(userData);
    } catch (err) {
      setError("Não foi possível carregar o dashboard.");
    } finally {
      setIsLoading(false);
    }
  }
  loadDashboard();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 font-mono p-8 flex items-center justify-center">
        <div className="border-4 border-zinc-100 p-6 bg-zinc-900 shadow-[8px_8px_0px_0px_rgba(244,244,245,1)] animate-pulse">
          <p className="text-xl font-black uppercase">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 font-mono p-8 flex items-center justify-center">
        <div className="border-4 border-rose-500 p-6 bg-zinc-900 shadow-[8px_8px_0px_0px_rgba(244,63,94,1)] text-rose-400">
          <p className="text-xl font-black uppercase">{error}</p>
        </div>
      </div>
    );
  }
    */
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-mono p-6 md:p-10 space-y-8">
      <h1>Em construção</h1>
    </div>
  );
}

export default DashboardPage;