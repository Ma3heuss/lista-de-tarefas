
import ListaDeTarefas from '../modelos/ListaDeTarefas.js';

// Etapa 5 (E21). Salvar e carregar a lista.

export const CHAVE = 'lista-de-tarefas';

// Uma Promise que termina depois de ms milissegundos.
export function esperar(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

// Salva as tarefas no armazenamento.
export async function salvarTarefas(lista, armazenamento) {
  await esperar(300);

  const texto = JSON.stringify(lista.tarefas);

  armazenamento.setItem(CHAVE, texto);
}

// Carrega as tarefas do armazenamento.
export async function carregarTarefas(armazenamento) {
  await esperar(300);

  const texto = armazenamento.getItem(CHAVE) ?? '[]';

  let dados;

  try {
    dados = JSON.parse(texto);
  } catch {
    dados = [];
  }

  const lista = new ListaDeTarefas();

  lista.importar(dados);

  return lista;
}