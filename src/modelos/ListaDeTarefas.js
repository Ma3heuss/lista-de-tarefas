import Tarefa from './Tarefa.js';
import TarefaRecorrente from './TarefaRecorrente.js';

export function criarTarefa(dados) {
  if (dados.frequencia) {
    return new TarefaRecorrente(dados);
  }
  return new Tarefa(dados);
}

// Etapa 3 (E19). A lista guarda as tarefas e dá um número (id) a cada uma.
export default class ListaDeTarefas {
  constructor() {
    this.tarefas = [];
    this.proximoId = 1;
  }

  adicionar(tarefa) {
    tarefa.id = this.proximoId;
    this.proximoId = this.proximoId + 1;
    this.tarefas.push(tarefa);
    return tarefa;
  }
    buscar(id) {
    return this.tarefas.find((tarefa) => tarefa.id === id);
  }
    concluir(id, hoje) {
    const tarefa = this.buscar(id);
    const proxima = tarefa.concluir(hoje);
    if (proxima !== null) {
      this.adicionar(proxima);
    }
  }

  remover(id) {
    this.tarefas = this.tarefas.filter((tarefa) => tarefa.id !== id);
  }
  resumo(hoje) {
  const pendentes = this.tarefas.filter(
    (tarefa) => !tarefa.concluida
  );

  const atrasadas = pendentes.filter(
    (tarefa) => tarefa.situacao(hoje) === 'atrasada'
  );

  const concluidas = this.tarefas.length - pendentes.length;

  return {
    pendentes: pendentes.length,
    atrasadas: atrasadas.length,
    concluidas: concluidas
  };
}

}

