import { Calda } from '../types/domain';

// O Expo Router só aceita parâmetros serializáveis (strings) na URL,
// então a função de retorno da tela Calda para a tela Talhão fica aqui.
type AddProducts = (data: Partial<Calda>) => void;

let pending: AddProducts | null = null;

export function setAddProducts(fn: AddProducts | null) {
  pending = fn;
}

export function getAddProducts(): AddProducts | null {
  return pending;
}
