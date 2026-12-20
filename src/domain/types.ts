export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: string;
}

export interface Order {
  number: string;
  totalKopecks: number;
  payer: { name: string; inn: string; kpp: string; address: string; email: string; note: string };
  invoice: { number: string; filename: string; url: string; note: string };
  items: OrderItem[];
}

export type ItemState = 'matched' | 'pending' | 'clarification';

export type ViewItem = OrderItem & { state: ItemState };

/** Этапы обработки заявки. Оплата сюда намеренно не входит. */
export type Stage = 'received' | 'matching' | 'offer' | 'shipping';

export type Payment = 'not_invoiced' | 'unpaid' | 'paid';

export type ScenarioId =
  | 'received'
  | 'matching'
  | 'clarification'
  | 'invoiced'
  | 'preparing'
  | 'shipped';

export interface Scenario {
  id: ScenarioId;
  /** Подпись в демо-переключателе. */
  label: string;
  stage: Stage;
  /** Этап уже закрыт, а не в работе. */
  stageDone?: boolean;
  payment: Payment;
  /** Сколько первых позиций уже подобрано. */
  matched: number;
  actionRequired: boolean;
  title: string;
  now: string;
  next: string;
  action: string;
}

export interface OrderView extends Scenario {
  items: ViewItem[];
  pricedCount: number;
  totalKopecks: number;
  invoiceAvailable: boolean;
}
