import { useState } from 'react';
import { formatMoney } from '../domain/money';
import type { OrderView, ViewItem } from '../domain/types';

function Row({ item }: { item: ViewItem }) {
  const matched = item.state === 'matched';
  return (
    <li className={`row row--${item.state}`}>
      <span className="row__num">{item.id}</span>
      <div className="row__goods">
        <p className="row__asked">
          <span>Вы просили:</span> {item.clientName}
        </p>
        {matched ? (
          <>
            <p className="row__offer">{item.supplierName}</p>
            <p className="row__meta">
              <span>арт. {item.supplierSku}</span>
              <span>Отгрузка: {item.shippingEta}</span>
            </p>
          </>
        ) : (
          <>
            <p className="row__offer">
              {item.state === 'clarification' ? 'Ждём вашего уточнения' : 'Ожидает подбора'}
            </p>
            <p className="row__meta">Цена и срок отгрузки пока неизвестны</p>
          </>
        )}
      </div>
      <p className="row__qty">
        <span className="sr">Количество: </span>
        {item.quantity} {item.unit}
      </p>
      <p className="row__price">
        {item.unitPriceKopecks !== null && (
          <>
            <span className="sr">Цена за {item.unit}: </span>
            {formatMoney(item.unitPriceKopecks)}
          </>
        )}
      </p>
      <p className="row__sum">
        <span className="sr">Сумма: </span>
        {item.lineTotalKopecks === null ? 'не в итоге' : formatMoney(item.lineTotalKopecks)}
      </p>
    </li>
  );
}

export function Items({ view }: { view: OrderView }) {
  const [onlyOpen, setOnlyOpen] = useState(false);
  const open = view.items.length - view.pricedCount;
  const filtered = onlyOpen && open > 0;
  const rows = filtered ? view.items.filter((i) => i.state !== 'matched') : view.items;

  return (
    <section className="goods" aria-labelledby="items-title">
      <div className="goods__head">
        <h2 id="items-title">
          Товары <span>подобрано {view.pricedCount} из {view.items.length}</span>
        </h2>
        {open > 0 && view.pricedCount > 0 && (
          <label className="check">
            <input type="checkbox" checked={filtered} onChange={(e) => setOnlyOpen(e.target.checked)} />
            Только без цены ({open})
          </label>
        )}
      </div>

      <div className="columns" aria-hidden="true">
        <span>№</span>
        <span>Ваша позиция и наше предложение</span>
        <span>Кол-во</span>
        <span>Цена</span>
        <span>Сумма</span>
      </div>
      <ul>
        {rows.map((item) => (
          <Row key={item.id} item={item} />
        ))}
      </ul>

      <div className="total">
        <p className="total__label">
          Итого по оценённым позициям ({view.pricedCount} из {view.items.length})
        </p>
        <p className="total__value">{view.pricedCount === 0 ? '—' : formatMoney(view.totalKopecks)}</p>
        {open > 0 && (
          <p className="total__hint">
            {view.invoiceAvailable
              ? `Это сумма текущего счёта. Позиции без цены (${open}) в неё не входят, поэтому общая стоимость заявки увеличится, если мы их поставим.`
              : `Итог ещё изменится: позиции без цены (${open}) в него не входят. Это не значит, что они бесплатны.`}
          </p>
        )}
      </div>
    </section>
  );
}
