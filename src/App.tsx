import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from './services/supabase';
import { Login } from './views/Login';
import { Sidebar } from './components/Sidebar';
import { Vendas } from './views/Vendas';
import { Catalogo } from './views/Catalogo';
import { Salas } from './views/Salas';
import { DetalhesFilme } from './views/DetalhesFilme'; // Importe aqui

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <div className="h-screen bg-[#080808] flex items-center justify-center text-white font-black italic">CINEENGINE...</div>;

  return (
    <HashRouter>
      <Routes>
        {!session ? (
          <Route path="*" element={<Login />} />
        ) : (
          <Route path="*" element={
            <div className="flex h-screen bg-[#080808] text-white overflow-hidden">
              <Sidebar />
              <main className="flex-1 overflow-y-auto p-10">
                <Routes>
                  <Route path="/" element={<Vendas />} />
                  <Route path="/vendas" element={<Vendas />} />
                  <Route path="/catalogo" element={<Catalogo />} />
                  <Route path="/filme/:id" element={<DetalhesFilme />} /> {/* Nova Rota */}
                  <Route path="/salas" element={<Salas />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>
          } />
        )}
      </Routes>
    </HashRouter>
  );
}