import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Star, Calendar, Film } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../services/supabase';

export function DetalhesFilme() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filme, setFilme] = useState<any>(null);

  useEffect(() => {
    async function carregarFilme() {
      const { data } = await supabase.from('filmes').select('*').eq('id', id).single();
      if (data) setFilme(data);
    }
    carregarFilme();
  }, [id]);

  if (!filme) return <div className="p-10 text-white">Carregando detalhes...</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-zinc-400 hover:text-red-600 mb-8 transition-all font-bold uppercase text-sm"
      >
        <ArrowLeft size={20} /> Voltar ao Catálogo
      </button>

      <div className="flex flex-col md:flex-row gap-12">
        <div className="w-full md:w-80 shrink-0">
          <div className="aspect-[2/3] bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl">
            {filme.capa_url ? (
              <img src={filme.capa_url} className="w-full h-full object-cover" alt={filme.titulo} />
            ) : (
              <div className="w-full h-full flex items-center justify-center"><Film size={48} className="text-zinc-600" /></div>
            )}
          </div>
        </div>

        <div className="flex-1">
          <h1 className="text-6xl font-black mb-6 uppercase italic tracking-tighter text-white">
            {filme.titulo}
          </h1>
          
          <div className="flex flex-wrap gap-6 mb-10">
            <div className="flex items-center gap-2 bg-zinc-900 px-4 py-2 rounded-lg border border-zinc-800">
              <Clock size={18} className="text-red-600"/> <span className="font-bold">{filme.duracao || '120'} min</span>
            </div>
            <div className="flex items-center gap-2 bg-zinc-900 px-4 py-2 rounded-lg border border-zinc-800">
              <Star size={18} className="text-yellow-500 fill-yellow-500"/> <span className="font-bold">{filme.nota || '8.5'}</span>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-red-600 font-black uppercase tracking-widest text-sm mb-3">Sinopse</h2>
              <p className="text-zinc-400 text-xl leading-relaxed">
                {filme.sinopse || "Nenhuma descrição disponível para este filme no momento."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}