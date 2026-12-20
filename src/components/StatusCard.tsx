import { formatMoney } from '../domain/money';
import { STAGES } from '../domain/scenarios';
import type { Order, OrderView, Payment } from '../domain/types';

const PAYMENT_LABEL: Record<Payment, string> = {
  not_invoiced: 'Счёт ещё не выставлен',
  unpaid: 'Не оплачен',
  paid: 'Оплачен',
};

export function StatusCard({ order, view }: { order: Order; view: OrderView }) {
  const current = STAGES.findIndex((s) => s.id === view.stage);
  const invoiceUrl = import.meta.env.BASE_URL + order.invoice.url.replace(/^\//, '');

  return (
    <section className={`card status ${view.actionRequired ? 'status--action' : ''}`} aria-labelledby="status-title">
      <div className="status__body">
        <p className="eyebrow">{view.actionRequired ? 'Требуется ваше действие' : 'Статус заявки'}</p>
        <h2 id="status-title">{view.title}</h2>
        <p>{view.now}</p>
        <dl className="status__facts">
          <dt>Что сделать вам</dt>
          <dd>{view.action}</dd>
          <dt>Что дальше</dt>
          <dd>{view.next}</dd>
        </dl>
      </div>

      <div className="status__money">
        <p className="eyebrow">
          {view.pricedCount === 0
            ? 'Стоимость'
            : `${view.invoiceAvailable ? 'Сумма счёта' : 'Предварительно'} · ${view.pricedCount} из ${view.items.length} позиций`}
        </p>
        <p className="status__total">
          {view.pricedCount === 0 ? 'Ещё не рассчитана' : formatMoney(view.totalKopecks)}
        </p>
        <p className={`badge badge--${view.payment}`}>Оплата: {PAYMENT_LABEL[view.payment]}</p>
        {view.invoiceAvailable ? (
          <>
            <a className="button" href={invoiceUrl} download={`${order.invoice.number}.pdf`}>
              Скачать счёт PDF
            </a>
            <p className="hint">
              {order.invoice.number}. {order.invoice.note}
              {view.payment === 'paid' && ' В файле указан статус на момент выставления.'}
            </p>
          </>
        ) : (
          <p className="hint">Кнопка скачивания появится, когда счёт будет готов.</p>
        )}
      </div>

      <ol className="steps" aria-label="Этапы обработки заявки">
        {STAGES.map((stage, index) => {
          const state =
            index < current || (index === current && view.stageDone)
              ? 'done'
              : index === current
                ? 'current'
                : 'todo';
          return (
            <li key={stage.id} className={`steps__item steps__item--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
              <span className="steps__dot" aria-hidden="true">
                {state === 'done' ? '✓' : index + 1}
              </span>
              <span>
                {stage.title}
                <small>{state === 'done' ? 'Пройден' : state === 'current' ? 'Сейчас' : 'Впереди'}</small>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
