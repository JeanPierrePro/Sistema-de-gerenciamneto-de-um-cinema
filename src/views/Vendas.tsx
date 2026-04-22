import { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { Ticket, Printer, Clock, Copy, DollarSign } from 'lucide-react';

export const Vendas = () => {
  const [filmesNoCatalogo, setFilmesNoCatalogo] = useState<any[]>([]);
  const [vendasRecentes, setVendasRecentes] = useState<any[]>([]);
  const [filmeSelecionado, setFilmeSelecionado] = useState("");
  const [tipo, setTipo] = useState("Inteira");
  const [assento, setAssento] = useState("");
  const [carregando, setCarregando] = useState(false);

  const carregarDados = async () => {
    const { data: f } = await supabase.from('filmes').select('*');
    if (f && f.length > 0) { 
      setFilmesNoCatalogo(f); 
      setFilmeSelecionado(f[0].titulo); 
    }
    const { data: v } = await supabase.from('vendas').select('*').order('created_at', { ascending: false }).limit(5);
    if (v) setVendasRecentes(v);
  };

  useEffect(() => { carregarDados(); }, []);

  const handleEmitir = async () => {
    if (!assento) return alert("Por favor, digite um assento!");
    setCarregando(true);
    try {
      const filmeData = filmesNoCatalogo.find(f => f.titulo === filmeSelecionado);
      const precoBase = filmeData?.preco || 0;
      const precoFinal = tipo === "Inteira" ? precoBase : precoBase / 2;

      const { data, error } = await supabase.from('vendas').insert([{
        filme: filmeSelecionado, 
        tipo_ingresso: tipo, 
        assento: assento.toUpperCase(), 
        valor: precoFinal
      }]).select();

      if (error) throw error;
      
      alert(`VENDA REALIZADA!\nUse o ID: ${data[0].id} para validar na portaria.`);
      setAssento("");
      carregarDados();
    } catch (e: any) { 
      alert("Erro na venda: " + e.message); 
    } finally { 
      setCarregando(false); 
    }
  };

  return (
    <div className="space-y-10 p-4 text-white">
      <header>
        <h2 className="text-4xl font-black uppercase italic tracking-tighter">Guichê de Vendas</h2>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-zinc-900/50 p-10 rounded-[40px] border border-zinc-800 shadow-2xl">
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Ticket className="text-red-600" /> Novo Bilhete
          </h3>
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-2 mb-2 block">Filme</label>
              <select 
                value={filmeSelecionado} 
                onChange={e => setFilmeSelecionado(e.target.value)} 
                className="w-full bg-zinc-800 p-4 rounded-2xl outline-none border border-zinc-700"
              >
                {filmesNoCatalogo.map(f => (
                  <option key={f.id} value={f.titulo} className="bg-zinc-900">{f.titulo} (R$ {f.preco})</option>
                ))}
              </select>
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-2 mb-2 block">Tipo</label>
                <select value={tipo} onChange={e => setTipo(e.target.value)} className="w-full bg-zinc-800 p-4 rounded-2xl outline-none border border-zinc-700">
                  <option value="Inteira">Inteira</option>
                  <option value="Meia">Meia-Entrada</option>
                </select>
              </div>
              <div className="w-32">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-2 mb-2 block">Assento</label>
                <input 
                  value={assento} 
                  onChange={e => setAssento(e.target.value)} 
                  placeholder="Ex: A1" 
                  className="w-full bg-zinc-800 p-4 rounded-2xl outline-none border border-zinc-700 uppercase" 
                />
              </div>
            </div>
            <button onClick={handleEmitir} disabled={carregando} className="w-full bg-red-600 p-6 rounded-2xl font-black text-white hover:bg-red-700 shadow-xl shadow-red-900/20 active:scale-95 transition-all">
              {carregando ? 'PROCESSANDO...' : 'CONFIRMAR E IMPRIMIR'}
            </button>
          </div>
        </div>

        <div className="bg-zinc-950 p-10 rounded-[40px] border border-zinc-800 shadow-inner">
          <h3 className="text-zinc-500 font-black uppercase mb-6 text-xs tracking-widest flex items-center gap-2">
            <Clock size={14} /> Atividade Recente
          </h3>
          <div className="space-y-4">
            {vendasRecentes.map(v => (
              <div key={v.id} className="p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800 flex justify-between items-center group hover:border-red-600/30 transition-all">
                <div>
                  <p className="font-bold text-sm">{v.filme} - {v.assento}</p>
                  <p className="text-[10px] text-zinc-500 font-mono flex items-center gap-2 mt-1">
                    ID: {v.id.substring(0,8)}... 
                    <button onClick={() => {navigator.clipboard.writeText(v.id); alert("ID Copiado!")}} className="text-red-500 hover:text-white"><Copy size={12}/></button>
                  </p>
                </div>
                <span className="text-red-600 font-black italic text-lg">R$ {v.valor.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};