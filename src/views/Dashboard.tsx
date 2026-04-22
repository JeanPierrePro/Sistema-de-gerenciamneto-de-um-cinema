import { TrendingUp, Users, Activity, Film } from 'lucide-react';

export const Dashboard = () => {
  return (
    <div className="animate-fade-in">
      <header className="mb-12">
        <h2 className="text-4xl font-extrabold tracking-tight text-white uppercase">Dashboard</h2>
        <p className="text-zinc-500 mt-2 text-lg font-medium">Motor de Processamento <span className="text-red-600">C++</span> em standby.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <StatCard title="Faturamento Mensal" value="R$ 42.500" icon={<TrendingUp className="text-red-500" />} trend="+12.5%" />
        <StatCard title="Público Total" value="1.284" icon={<Users className="text-blue-500" />} trend="+5.2%" />
        <StatCard title="Sessões Ativas" value="18" icon={<Activity className="text-green-500" />} />
      </div>

      <section className="bg-zinc-900/30 border border-zinc-800 p-12 rounded-[40px] flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="w-20 h-20 bg-red-600/10 rounded-3xl flex items-center justify-center mb-6 rotate-3">
          <Film className="text-red-600 w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold mb-3">Core Engine Visualizer</h3>
        <p className="text-zinc-500 max-w-sm">O motor C++ processará os dados e enviará para esta View via IPC.</p>
      </section>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend }: any) => (
  <div className="bg-zinc-900/40 border border-zinc-800 p-8 rounded-[32px] hover:scale-[1.02] transition-all">
    <div className="flex justify-between items-start mb-6">
      <div className="p-4 bg-zinc-800 rounded-2xl">{icon}</div>
      {trend && <span className="text-xs font-black px-3 py-1 bg-green-500/10 text-green-500 rounded-full">{trend}</span>}
    </div>
    <p className="text-zinc-500 font-bold text-sm uppercase tracking-widest mb-1">{title}</p>
    <h4 className="text-4xl font-black">{value}</h4>
  </div>
);