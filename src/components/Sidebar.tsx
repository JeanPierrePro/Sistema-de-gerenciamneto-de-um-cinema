import { NavLink, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { LayoutDashboard, Film, Armchair, Ticket, LogOut } from 'lucide-react';

export const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (confirm("Deseja encerrar sua sessão?")) {
      await supabase.auth.signOut();
      navigate('/login');
    }
  };

  const links = [
    { to: '/', icon: <Ticket />, label: 'Vendas' },
    { to: '/catalogo', icon: <Film />, label: 'Catálogo' },
    { to: '/salas', icon: <Armchair />, label: 'Salas' },
  ];

  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-900 flex flex-col p-6">
      <div className="mb-10 px-2 flex items-center gap-3">
        <div className="bg-red-600 p-2 rounded-lg text-white"><Film size={20}/></div>
        <h1 className="text-xl font-black uppercase italic tracking-tighter">CineEngine</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => 
              `flex items-center gap-3 p-4 rounded-2xl font-bold transition-all ${
                isActive ? 'bg-red-600 text-white shadow-lg shadow-red-900/20' : 'text-zinc-500 hover:bg-zinc-900 hover:text-white'
              }`
            }
          >
            {link.icon} {link.label}
          </NavLink>
        ))}
      </nav>

      <button 
        onClick={handleLogout}
        className="flex items-center gap-3 p-4 text-zinc-600 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all font-bold mt-auto"
      >
        <LogOut size={20} /> SAIR DO SISTEMA
      </button>
    </aside>
  );
};