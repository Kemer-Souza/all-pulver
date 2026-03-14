export interface Produto {
  name: string;
  dos: string | number;
  und: string;
}

export interface Calda {
  id?: string | number;
  produtos: Produto[];
  config: {
    taxa: number;
    haPulver: number;
  };
  cap: number;
}

export interface Talhao {
  id?: string | number;
  name: string;
  ha: number;
  calda?: Calda;
}

export interface Fazenda {
  id?: string | number;
  name: string;
  qtdTalhoes: number;
}
