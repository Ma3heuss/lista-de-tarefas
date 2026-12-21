


import { CHAVE, esperar, salvarTarefas, carregarTarefas } from './armazenamento.js';
import ListaDeTarefas from '../modelos/ListaDeTarefas.js';
import Tarefa from '../modelos/Tarefa.js';


class ArmazenamentoFalso {
  constructor() {
    this.dados = {};
  }

  getItem(chave) {
    return this.dados[chave] ?? null;
  }

  setItem(chave, valor) {
    this.dados[chave] = valor;
  }
}




test('salvarTarefas guarda a lista em texto JSON', async () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz', prioridade: 'alta' }));
  const armazenamento = new ArmazenamentoFalso();
  await salvarTarefas(lista, armazenamento);
  const salvas = JSON.parse(armazenamento.getItem(CHAVE));
  expect(salvas.length).toBe(1);
  expect(salvas[0].titulo).toBe('Pagar a conta de luz');
});


test('esperar faz o código esperar o tempo pedido', async () => {
  const antes = Date.now();
  await esperar(300);
  const depois = Date.now();
  expect(depois - antes >= 290).toBe(true); // 10 ms de folga: o relógio não é exato
});




test('carregarTarefas devolve o que foi salvo', async () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz', prioridade: 'alta' }));
  lista.adicionar(new Tarefa({ titulo: 'Comprar ração do gato', concluida: true }));
  const armazenamento = new ArmazenamentoFalso();
  await salvarTarefas(lista, armazenamento);
  const carregada = await carregarTarefas(armazenamento);
  expect(carregada.tarefas.length).toBe(2);
  expect(carregada.buscar(1).prioridade).toBe('alta');
  expect(carregada.buscar(2).concluida).toBe(true);
});
