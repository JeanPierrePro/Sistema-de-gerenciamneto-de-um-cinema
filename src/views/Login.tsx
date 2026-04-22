import React, { useState } from 'react';
import { supabase } from '../services/supabase';
import { LogIn, Film } from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert("Erro: " + error.message);
    setLoading(false);
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#080808]">
      <div className="bg-zinc-900/50 p-10 rounded-[40px] border border-zinc-800 w-full max-w-md shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-red-600 p-4 rounded-2xl mb-4 shadow-lg shadow-red-900/20 text-white">
            <Film size={32} />
          </div>
          <h2 className="text-3xl font-black uppercase italic text-white">CineEngine</h2>
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest mt-1">Portal do Staff</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <input 
            type="email" placeholder="E-mail" 
            className="w-full bg-zinc-800 border border-zinc-700/50 p-4 rounded-2xl text-white outline-none focus:ring-2 focus:ring-red-600 transition-all"
            onChange={(e) => setEmail(e.target.value)} required
          />
          <input 
            type="password" placeholder="Senha" 
            className="w-full bg-zinc-800 border border-zinc-700/50 p-4 rounded-2xl text-white outline-none focus:ring-2 focus:ring-red-600 transition-all"
            onChange={(e) => setPassword(e.target.value)} required
          />
          <button disabled={loading} className="w-full bg-red-600 hover:bg-red-700 p-5 rounded-2xl font-black text-white flex justify-center items-center gap-3 transition-all active:scale-95">
            <LogIn size={20} /> {loading ? 'ENTRANDO...' : 'ENTRAR NO SISTEMA'}
          </button>
        </form>
      </div>
    </div>
  );
};