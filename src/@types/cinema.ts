export interface Filme {
  id: string;
  titulo: string;
  genero: string;
  duracao: number;
  classificacao: string;
  capaUrl: string;
}

export interface Sessao {
  id: string;
  filmeId: string;
  salaId: string;
  horario: string;
  preco: number;
  assentosOcupados: string[]; // Ex: ["A1", "B5"]
}