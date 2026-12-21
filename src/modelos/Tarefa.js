import {
  pesoDaPrioridade,
  situacaoDoPrazo,
  textoDoPrazo
} from '../regras/prazos.js';
import ErroDeTarefa from './ErroDeTarefa.js';

// Etapa 2 (E18). A forma de todas as tarefas da lista.
export default class Tarefa {
  constructor(dados) {
    this.titulo = (dados.titulo ?? '').trim();
    this.prioridade = dados.prioridade ?? 'media';
    this.prazo = dados.prazo ?? null;
    this.concluida = dados.concluida ?? false;
    this.validar();
  }
  // Etapa 4 (E20). Confere os dados; se algo estiver errado, lança um ErroDeTarefa.
  validar() {
    if (this.titulo === '') {
      throw new ErroDeTarefa('Escreva o título da tarefa.', 'titulo');
    }
  }
  concluir() {
    this.concluida = true;
  }

    get rotuloDaPrioridade() {
    switch (this.prioridade) {
      case 'alta':
        return 'Alta';
      case 'media':
        return 'Média';
      case 'baixa':
        return 'Baixa';
      default:
        return 'Sem prioridade';
    }
  }

   get peso() {
    return pesoDaPrioridade(this.prioridade);
  }

  situacao(hoje) {
    if (this.concluida) {
      return 'concluida';
    }

    return situacaoDoPrazo(this.prazo, hoje);
  }

  prazoEmTexto(hoje) {
    if (this.concluida) {
      return 'Concluída';
    }

    return textoDoPrazo(this.prazo, hoje);
  }
    // Etapa 3 (E19): devolve a tarefa que nasce depois desta. A comum não gera nenhuma.
  concluir() {
    this.concluida = true;
    return null;
  }



}