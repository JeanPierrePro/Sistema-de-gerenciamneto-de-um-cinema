import { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { Armchair, Scan, CheckCircle, XCircle } from 'lucide-react';

export const Salas = () => {
  const [codigoBusca, setCodigoBusca] = useState("");
  const [assentosOcupados, setAssentosOcupados] = useState<string[]>([]);
  const [mensagem, setMensagem] = useState<any>(null);

  const fileiras = ["A", "B", "C", "D", "E"];
  const colunas = [1, 2, 3, 4, 5, 6, 7, 8];

  const carregarAssentos = async () => {
    const { data } = await supabase.from('vendas').select('assento');
    if (data) setAssentosOcupados(data.map(v => v.assento));
  };

  useEffect(() => { carregarAssentos(); }, []);

  const validarEntrada = async () => {
    const { data, error } = await supabase.from('vendas').select('*').eq('id', codigoBusca.trim()).single();
    if (error || !data) {
      setMensagem({ tipo: 'erro', texto: 'BILHETE INVÁLIDO OU JÁ USADO!' });
    } else {
      setMensagem({ tipo: 'sucesso', texto: `ACESSO LIBERADO: ${data.filme} (Poltrona ${data.assento})` });
      setCodigoBusca("");
      carregarAssentos();
    }
  };

  return (
    <div className="p-4 text-white space-y-10">
      <header>
        <h2 className="text-4xl font-black uppercase italic tracking-tighter">Portaria</h2>
      </header>
      
      <section className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="bg-red-600 p-3 rounded-xl"><Scan size={28}/></div>
          <div>
            <h4 className="font-bold uppercase italic">Scanner de Entrada</h4>
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Validação de Bilhete</p>
          </div>
        </div>
        <div className="flex gap-2">
          <input 
            value={codigoBusca} 
            onChange={e => setCodigoBusca(e.target.value)} 
            placeholder="Cole o ID completo aqui" 
            className="bg-zinc-800 border border-zinc-700 p-4 rounded-2xl outline-none w-80 text-sm font-mono focus:border-red-600" 
          />
          <button onClick={validarEntrada} className="bg-white text-black px-8 rounded-2xl font-black hover:bg-green-500 hover:text-white transition-all">
            VALIDAR
          </button>
        </div>
      </section>

      {mensagem && (
        <div className={`p-5 rounded-2xl font-black uppercase text-center flex items-center justify-center gap-3 animate-pulse ${mensagem.tipo === 'sucesso' ? 'bg-green-600' : 'bg-red-600'}`}>
          {mensagem.tipo === 'sucesso' ? <CheckCircle /> : <XCircle />}
          {mensagem.texto}
        </div>
      )}

      <div className="bg-zinc-950 p-12 rounded-[40px] border border-zinc-900">
        <div className="w-full flex flex-col items-center mb-16">
          <div className="w-2/3 h-2 bg-zinc-800 rounded-full" />
          <span className="text-zinc-700 font-black text-[9px] tracking-[1em] mt-3">TELA DO CINEMA</span>
        </div>

        <div className="flex flex-col gap-5">
          {fileiras.map(f => (
            <div key={f} className="flex gap-5 justify-center items-center">
              <span className="w-8 text-zinc-700 font-black italic text-xl">{f}</span>
              <div className="flex gap-4">
                {colunas.map(c => {
                  const id = `${f}${c}`;
                  const ocupado = assentosOcupados.includes(id);
                  return (
                    <div 
                      key={id} 
                      className={`relative w-12 h-12 rounded-xl flex flex-col items-center justify-center border transition-all
                        ${ocupado ? 'bg-red-600 border-red-400 text-white shadow-lg' : 'bg-zinc-900 border-zinc-800 text-zinc-700'}`}
                    >
                      <Armchair size={16} />
                      <span className="text-[8px] font-black mt-1 opacity-60">{id}</span>
                    </div>
                  );
                })}
              </div>
              <span className="w-8 text-zinc-700 font-black italic text-xl text-right">{f}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};