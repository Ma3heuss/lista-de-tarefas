import Tarefa from './Tarefa.js';
import ErroDeTarefa from './ErroDeTarefa.js';

const HOJE = new Date(2026, 10, 10);



test('a tarefa guarda o que recebeu', () => {
  const luz = new Tarefa({
    titulo: 'Pagar a conta de luz',
    prioridade: 'alta',
    prazo: '2026-11-12',
  });
  expect(luz.titulo).toBe('Pagar a conta de luz');
  expect(luz.prioridade).toBe('alta');
  expect(luz.prazo).toBe('2026-11-12');
  expect(luz.concluida).toBe(false);
});

test('sem prioridade nem prazo, a tarefa é média, sem prazo e pendente', () => {
  const racao = new Tarefa({ titulo: 'Comprar ração do gato' });
  expect(racao.prioridade).toBe('media');
  expect(racao.prazo).toBe(null);
  expect(racao.concluida).toBe(false);
});


test('concluir marca a tarefa como concluída', () => {
  const regar = new Tarefa({ titulo: 'Regar as plantas' });
  regar.concluir();
  expect(regar.concluida).toBe(true);
});


test.each([
  ['alta', 'Alta'],
  ['media', 'Média'],
  ['baixa', 'Baixa'],
])('o rótulo da prioridade %s é %s', (prioridade, rotulo) => {
  const prova = new Tarefa({ titulo: 'Estudar para a prova', prioridade: prioridade });
  expect(prova.rotuloDaPrioridade).toBe(rotulo);
});




test('a prioridade alta tem peso 3', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar',
    prioridade: 'alta'
  });

  expect(tarefa.peso).toBe(3);
});

test('a tarefa atrasada tem situação atrasada', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar',
    prazo: '2026-11-09'
  });

  expect(tarefa.situacao(HOJE)).toBe('atrasada');
});

test('a tarefa concluída tem situação concluida', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar'
  });

  tarefa.concluir();

  expect(tarefa.situacao(HOJE)).toBe('concluida');
});

test('o prazo de hoje aparece como Vence hoje', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar',
    prazo: '2026-11-10'
  });

  expect(tarefa.prazoEmTexto(HOJE)).toBe('Vence hoje');
});

test('a tarefa concluída aparece como Concluída', () => {
  const tarefa = new Tarefa({
    titulo: 'Estudar'
  });

  tarefa.concluir();

  expect(tarefa.prazoEmTexto(HOJE)).toBe('Concluída');
});


test('concluir uma tarefa comum devolve null', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz' });
  expect(luz.concluir()).toBe(null);
});

test('a tarefa recusa o título vazio', () => {
  expect(() => new Tarefa({ titulo: '   ' })).toThrow('Escreva o título da tarefa.');
  expect(() => new Tarefa({ titulo: '   ' })).toThrow(ErroDeTarefa);
});

test('a tarefa guarda o título sem os espaços das pontas', () => {
  const regar = new Tarefa({ titulo: '  Regar as plantas  ' });
  expect(regar.titulo).toBe('Regar as plantas');
});


test('não aceita título com menos de 3 letras', () => {
  expect(() => new Tarefa({
    titulo: 'ab'
  })).toThrow('O título precisa de pelo menos 3 letras.');
});

test('não aceita prioridade inválida', () => {
  expect(() => new Tarefa({
    titulo: 'Estudar',
    prioridade: 'urgente'
  })).toThrow('Escolha a prioridade: alta, média ou baixa.');
});

test('não aceita prazo em formato inválido', () => {
  expect(() => new Tarefa({
    titulo: 'Estudar',
    prazo: '10/11/2026'
  })).toThrow('Use uma data no formato AAAA-MM-DD.');
});

test('aceita título com apenas 3 letras', () => {
  const tarefa = new Tarefa({
    titulo: 'Pão'
  });

  expect(tarefa.titulo).toBe('Pão');
});