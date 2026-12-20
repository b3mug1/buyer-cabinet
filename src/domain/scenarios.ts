import type { Order, OrderView, Scenario, ScenarioId, Stage, ViewItem } from './types';

export const STAGES: { id: Stage; title: string }[] = [
  { id: 'received', title: 'Заявка получена' },
  { id: 'matching', title: 'Подбор товаров' },
  { id: 'offer', title: 'Предложение и счёт' },
  { id: 'shipping', title: 'Отгрузка' },
];

export const DEFAULT_SCENARIO: ScenarioId = 'invoiced';

export const SCENARIOS: Scenario[] = [
  {
    id: 'received',
    label: 'Получена',
    stage: 'received',
    payment: 'not_invoiced',
    matched: 0,
    actionRequired: false,
    title: 'Заявка принята в работу',
    now: 'Мы получили ваш список: 10 позиций. Менеджер ещё не начал подбор.',
    next: 'Подберём товары поставщиков и покажем цены и сроки по каждой строке.',
    action: 'Ничего делать не нужно.',
  },
  {
    id: 'matching',
    label: 'Подбор',
    stage: 'matching',
    payment: 'not_invoiced',
    matched: 6,
    actionRequired: false,
    title: 'Подбираем товары',
    now: 'Подобрано 6 позиций из 10. Цены в них предварительные, пока не выставлен счёт.',
    next: 'Закончим подбор и подготовим счёт.',
    action: 'Ничего делать не нужно.',
  },
  {
    id: 'clarification',
    label: 'Нужно уточнение',
    stage: 'matching',
    payment: 'not_invoiced',
    matched: 9,
    actionRequired: true,
    title: 'Нужно ваше уточнение по позиции 10',
    now: 'Подобрано 9 позиций. Для тройника DN160/110 45° нужна дополнительная информация.',
    next: 'После ответа подготовим счёт по подобранным позициям.',
    action: 'Ответьте на вопрос менеджера ниже.',
  },
  {
    id: 'invoiced',
    label: 'Счёт выставлен',
    stage: 'offer',
    payment: 'unpaid',
    matched: 9,
    actionRequired: true,
    title: 'Счёт на 9 позиций готов',
    now: 'Предложение по 9 позициям сформировано. Позиция 10 ещё в подборе.',
    next: 'После оплаты начнём готовить отгрузку. Позицию 10 добавим отдельно, когда подберём.',
    action: 'Проверьте товары и оплатите счёт.',
  },
  {
    id: 'preparing',
    label: 'Оплачен',
    stage: 'shipping',
    payment: 'paid',
    matched: 9,
    actionRequired: false,
    title: 'Оплата получена, готовим отгрузку',
    now: 'Комплектуем 9 оплаченных позиций. Позиция 10 ещё в подборе.',
    next: 'Отгрузим товары в сроки, указанные в строках.',
    action: 'Ничего делать не нужно.',
  },
  {
    id: 'shipped',
    label: 'Отгружен',
    stage: 'shipping',
    stageDone: true,
    payment: 'paid',
    matched: 9,
    actionRequired: false,
    title: '9 позиций отгружены',
    now: 'Оплаченные товары переданы в доставку. Позиция 10 ещё в подборе.',
    next: 'По позиции 10 подготовим отдельное предложение.',
    action: 'Проверьте комплектность при получении.',
  },
];

export function parseScenario(search: string): ScenarioId {
  const value = new URLSearchParams(search).get('state');
  return SCENARIOS.find((s) => s.id === value)?.id ?? DEFAULT_SCENARIO;
}

/** Накладывает демо-состояние на учебную заявку. */
export function buildView(order: Order, id: ScenarioId): OrderView {
  const scenario = SCENARIOS.find((s) => s.id === id)!;

  const items: ViewItem[] = order.items.map((item, index) => {
    if (index < scenario.matched && item.lineTotalKopecks !== null) {
      return { ...item, state: 'matched' };
    }
    return {
      ...item,
      supplierName: null,
      supplierSku: null,
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
      state: scenario.id === 'clarification' ? 'clarification' : 'pending',
    };
  });

  return {
    ...scenario,
    items,
    pricedCount: items.filter((i) => i.state === 'matched').length,
    totalKopecks: items.reduce((sum, i) => sum + (i.lineTotalKopecks ?? 0), 0),
    invoiceAvailable: scenario.payment !== 'not_invoiced',
  };
}
