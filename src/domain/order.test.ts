import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import data from '../data/order.json';
import { formatMoney } from './money';
import { buildView, parseScenario, SCENARIOS } from './scenarios';
import type { Order } from './types';

const order = data as Order;
const plain = (s: string) => s.replace(/\s/g, ' ');

describe('учебные данные', () => {
  it('сумма каждой строки равна цене, умноженной на количество', () => {
    for (const item of order.items.filter((i) => i.unitPriceKopecks !== null)) {
      expect(item.lineTotalKopecks).toBe(item.unitPriceKopecks! * item.quantity);
    }
  });

  it('счёт лежит там, куда ведёт ссылка', () => {
    expect(existsSync(`public${order.invoice.url}`)).toBe(true);
  });
});

describe('buildView', () => {
  it('по умолчанию 9 из 10 позиций и 131 786 ₽', () => {
    const view = buildView(order, 'invoiced');
    expect(view.pricedCount).toBe(9);
    expect(view.items).toHaveLength(10);
    expect(view.totalKopecks).toBe(order.totalKopecks);
    expect(plain(formatMoney(view.totalKopecks))).toBe('131 786 ₽');
  });

  it('у неподобранной позиции нет ни цены, ни суммы — не ноль', () => {
    const last = buildView(order, 'invoiced').items[9];
    expect(last.state).toBe('pending');
    expect(last.unitPriceKopecks).toBeNull();
    expect(last.lineTotalKopecks).toBeNull();
  });

  it('до подбора нет цен и счёта', () => {
    const view = buildView(order, 'received');
    expect(view.pricedCount).toBe(0);
    expect(view.totalKopecks).toBe(0);
    expect(view.invoiceAvailable).toBe(false);
  });

  it('промежуточный итог считается только по подобранным строкам', () => {
    const view = buildView(order, 'matching');
    expect(view.pricedCount).toBe(6);
    expect(view.totalKopecks).toBe(6432400);
  });

  it('счёт доступен только после его выставления', () => {
    const available = SCENARIOS.filter((s) => buildView(order, s.id).invoiceAvailable).map((s) => s.id);
    expect(available).toEqual(['invoiced', 'preparing', 'shipped']);
  });

  it('оплата не совпадает с этапом обработки', () => {
    expect(buildView(order, 'clarification').payment).toBe('not_invoiced');
    expect(buildView(order, 'invoiced').payment).toBe('unpaid');
    expect(buildView(order, 'preparing').payment).toBe('paid');
  });

  it('действие покупателя требуется только для уточнения и оплаты', () => {
    const needAction = SCENARIOS.filter((s) => buildView(order, s.id).actionRequired).map((s) => s.id);
    expect(needAction).toEqual(['clarification', 'invoiced']);
  });
});

describe('parseScenario', () => {
  it('принимает известное состояние и откатывается к основному', () => {
    expect(parseScenario('?state=shipped')).toBe('shipped');
    expect(parseScenario('?state=toString')).toBe('invoiced');
    expect(parseScenario('')).toBe('invoiced');
  });
});
