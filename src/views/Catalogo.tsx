import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { Trash2, Edit, Plus, X, Upload, Film as FilmIcon, DollarSign, Star, Calendar, Clock, AlignLeft } from 'lucide-react';

export const Catalogo = () => {
  const [filmes, setFilmes] = useState<any[]>([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [filmeEditando, setFilmeEditando] = useState<any>(null);
  const [uploading, setUploading] = useState(false);

  // Estados do formulário ampliados
  const [titulo, setTitulo] = useState('');
  const [genero, setGenero] = useState('');
  const [duracao, setDuracao] = useState('');
  const [preco, setPreco] = useState('');
  const [capaUrl, setCapaUrl] = useState('');
  const [sinopse, setSinopse] = useState('');
  const [nota, setNota] = useState('');
  const [ano, setAno] = useState('');

  const buscarFilmes = async () => {
    const { data } = await supabase.from('filmes').select('*').order('created_at', { ascending: false });
    if (data) setFilmes(data);
  };

  useEffect(() => { buscarFilmes(); }, []);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      if (!event.target.files || event.target.files.length === 0) return;
      const file = event.target.files[0];
      const fileName = `${Math.random()}.${file.name.split('.').pop()}`;
      const { error } = await supabase.storage.from('capas').upload(fileName, file);
      if (error) throw error;
      const { data } = supabase.storage.from('capas').getPublicUrl(fileName);
      setCapaUrl(data.publicUrl);
    } catch (error: any) { alert(error.message); } finally { setUploading(false); }
  };

  const salvarFilme = async (e: React.FormEvent) => {
    e.preventDefault();
    const dados = { 
      titulo, 
      genero, 
      duracao, 
      capa_url: capaUrl,
      preco: parseFloat(preco) || 0,
      sinopse,
      nota,
      ano
    };

    if (filmeEditando) {
      await supabase.from('filmes').update(dados).eq('id', filmeEditando.id);
    } else {
      await supabase.from('filmes').insert([dados]);
    }

    setModalAberto(false);
    limparForm();
    buscarFilmes();
  };

  const abrirEdicao = (e: React.MouseEvent, filme: any) => {
    e.preventDefault(); // Impede que o Link abra ao clicar em editar
    e.stopPropagation();
    setFilmeEditando(filme);
    setTitulo(filme.titulo);
    setGenero(filme.genero);
    setDuracao(filme.duracao);
    setPreco(filme.preco?.toString() || '');
    setCapaUrl(filme.capa_url);
    setSinopse(filme.sinopse || '');
    setNota(filme.nota || '');
    setAno(filme.ano || '');
    setModalAberto(true);
  };

  const excluirFilme = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if(confirm("Deseja realmente remover este filme do catálogo?")) {
      await supabase.from('filmes').delete().eq('id', id);
      buscarFilmes();
    }
  };

  const limparForm = () => {
    setFilmeEditando(null);
    setTitulo(''); setGenero(''); setDuracao(''); setPreco(''); setCapaUrl('');
    setSinopse(''); setNota(''); setAno('');
  };

  return (
    <div className="space-y-8 p-4">
      <div className="flex justify-between items-center text-white">
        <div>
          <h1 className="text-4xl font-black uppercase italic tracking-tighter">Catálogo</h1>
          <p className="text-zinc-500 font-bold text-xs uppercase tracking-widest mt-1">Gestão CineEngine Pro</p>
        </div>
        <button onClick={() => { limparForm(); setModalAberto(true); }} className="bg-red-600 p-4 rounded-2xl flex gap-2 font-black hover:bg-red-700 transition-all shadow-xl shadow-red-900/20 active:scale-95 text-white">
          <Plus /> NOVO FILME
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filmes.map((filme) => (
          <Link to={`/filme/${filme.id}`} key={filme.id} className="bg-zinc-900 border border-zinc-800 rounded-[32px] overflow-hidden group hover:border-red-600 transition-all text-white shadow-lg relative">
            <div className="relative h-96 overflow-hidden">
              <img src={filme.capa_url} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold border border-white/10">
                {filme.genero}
              </div>
              <div className="absolute bottom-4 right-4 bg-red-600 px-3 py-1 rounded-lg text-xs font-black italic shadow-lg">
                R$ {filme.preco?.toFixed(2)}
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold truncate group-hover:text-red-600 transition-colors">{filme.titulo}</h3>
              <div className="flex gap-2">
                <button onClick={(e) => abrirEdicao(e, filme)} className="flex-1 bg-zinc-800 p-3 rounded-xl hover:bg-zinc-700 flex justify-center border border-zinc-700/50 text-white"><Edit size={18} /></button>
                <button onClick={(e) => excluirFilme(e, filme.id)} className="flex-1 bg-red-600/10 text-red-500 p-3 rounded-xl hover:bg-red-600 hover:text-white flex justify-center border border-red-600/20"><Trash2 size={18} /></button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {modalAberto && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center z-50 p-4 text-white overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[40px] w-full max-w-2xl relative shadow-2xl my-8">
            <button onClick={() => setModalAberto(false)} className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-all"><X size={24} /></button>
            <h2 className="text-3xl font-black uppercase italic mb-8 flex items-center gap-3 tracking-tighter">
               <div className="bg-red-600 p-2 rounded-lg shadow-lg"><FilmIcon size={20} /></div>
               {filmeEditando ? 'Editar Obra' : 'Adicionar Obra'}
            </h2>

            <form onSubmit={salvarFilme} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Upload da Capa */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Poster / Capa</label>
                <label className="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-zinc-800 rounded-[30px] cursor-pointer hover:bg-zinc-800 transition-all overflow-hidden">
                  {capaUrl ? <img src={capaUrl} className="w-full h-full object-cover" /> : <Upload className="text-zinc-500" />}
                  <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
                </label>
              </div>

              {/* Título */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Título Original</label>
                <input value={titulo} onChange={e => setTitulo(e.target.value)} placeholder="Ex: Oppenheimer" className="w-full bg-zinc-800/50 border border-zinc-700/50 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 text-white" required />
              </div>

              {/* Gênero e Ano */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Gênero</label>
                <div className="relative">
                  <FilmIcon size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-red-600" />
                  <input value={genero} onChange={e => setGenero(e.target.value)} placeholder="Ação, Drama..." className="w-full bg-zinc-800/50 border border-zinc-700/50 p-4 pl-10 rounded-2xl outline-none text-white" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Ano</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-red-600" />
                  <input value={ano} onChange={e => setAno(e.target.value)} placeholder="2024" className="w-full bg-zinc-800/50 border border-zinc-700/50 p-4 pl-10 rounded-2xl outline-none text-white" />
                </div>
              </div>

              {/* Duração e Nota */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Duração (min)</label>
                <div className="relative">
                  <Clock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-red-600" />
                  <input value={duracao} onChange={e => setDuracao(e.target.value)} placeholder="120" className="w-full bg-zinc-800/50 border border-zinc-700/50 p-4 pl-10 rounded-2xl outline-none text-white" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Nota (0-10)</label>
                <div className="relative">
                  <Star size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-500" />
                  <input value={nota} onChange={e => setNota(e.target.value)} placeholder="8.5" className="w-full bg-zinc-800/50 border border-zinc-700/50 p-4 pl-10 rounded-2xl outline-none text-white" />
                </div>
              </div>

              {/* Preço */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Preço do Ingresso (R$)</label>
                <div className="relative">
                  <DollarSign size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500" />
                  <input type="number" step="0.01" value={preco} onChange={e => setPreco(e.target.value)} className="w-full bg-zinc-800/50 border border-zinc-700/50 p-4 pl-10 rounded-2xl outline-none text-white font-bold" required />
                </div>
              </div>

              {/* Sinopse */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Sinopse / Resumo</label>
                <div className="relative">
                  <AlignLeft size={14} className="absolute left-4 top-5 text-red-600" />
                  <textarea value={sinopse} onChange={e => setSinopse(e.target.value)} rows={3} placeholder="Escreva aqui a história do filme..." className="w-full bg-zinc-800/50 border border-zinc-700/50 p-4 pl-10 rounded-2xl outline-none text-white resize-none" />
                </div>
              </div>

              <div className="md:col-span-2 flex gap-4 pt-4">
                <button type="button" onClick={() => setModalAberto(false)} className="flex-1 bg-zinc-800 p-5 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all hover:bg-zinc-700">Cancelar</button>
                <button disabled={uploading} className="flex-[2] bg-red-600 p-5 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-red-700 shadow-xl shadow-red-900/20 disabled:opacity-50">
                  {uploading ? 'Subindo Imagem...' : (filmeEditando ? 'Atualizar Dados' : 'Finalizar Cadastro')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};