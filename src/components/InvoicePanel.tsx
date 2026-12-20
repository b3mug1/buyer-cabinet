import { formatMoney } from '../domain/money';
import type { Order, OrderView, Payment } from '../domain/types';

const PAYMENT_LABEL: Record<Payment, string> = {
  not_invoiced: 'Счёт ещё не выставлен',
  unpaid: 'Не оплачен',
  paid: 'Оплачен',
};

/** Деньги и документ: сумма, статус оплаты, PDF. */
export function InvoicePanel({ order, view }: { order: Order; view: OrderView }) {
  const invoiceUrl = import.meta.env.BASE_URL + order.invoice.url.replace(/^\//, '');

  return (
    <section className="slip" aria-labelledby="slip-title">
      <h2 id="slip-title">{view.invoiceAvailable ? `Счёт ${order.invoice.number}` : 'Стоимость'}</h2>
      {view.pricedCount === 0 ? (
        <p className="slip__total slip__total--empty">Ещё не рассчитана</p>
      ) : (
        <>
          <p className="slip__total">{formatMoney(view.totalKopecks)}</p>
          <p className="slip__note">
            {view.invoiceAvailable ? 'За' : 'Предварительно, за'} {view.pricedCount} из {view.items.length} позиций
          </p>
        </>
      )}

      <p className={`pay pay--${view.payment}`}>
        <span>Оплата</span>
        <strong>{PAYMENT_LABEL[view.payment]}</strong>
      </p>

      {view.invoiceAvailable ? (
        <>
          <a className="button" href={invoiceUrl} download={`${order.invoice.number}.pdf`}>
            Скачать счёт PDF
          </a>
          <p className="fine">
            {order.invoice.note}
            {view.payment === 'paid' && ' В файле указан статус на момент выставления.'}
          </p>
        </>
      ) : (
        <p className="fine">Кнопка скачивания появится, когда счёт будет готов.</p>
      )}
    </section>
  );
}
