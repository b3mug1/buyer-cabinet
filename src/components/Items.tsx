import { useState } from 'react';
import { formatMoney } from '../domain/money';
import type { OrderView, ViewItem } from '../domain/types';

function Row({ item }: { item: ViewItem }) {
  const matched = item.state === 'matched';
  return (
    <li className={`item item--${item.state}`}>
      <span className="item__num">{item.id}</span>
      <div className="item__names">
        <p>
          <span className="label">В вашей заявке</span>
          {item.clientName}
        </p>
        <p className="item__offer">
          <span className="label">{matched ? 'Предлагаем' : 'Предложение'}</span>
          {matched ? (
            <>
              <strong>{item.supplierName}</strong>
              <small>Артикул {item.supplierSku}</small>
            </>
          ) : (
            <span className="tag">{item.state === 'clarification' ? 'Ждём вашего уточнения' : 'Ожидает подбора'}</span>
          )}
        </p>
      </div>
      <dl className="item__figures">
        <div>
          <dt>Количество</dt>
          <dd>
            {item.quantity} {item.unit}
          </dd>
        </div>
        <div>
          <dt>Цена за {item.unit}</dt>
          <dd>{item.unitPriceKopecks === null ? 'Уточняется' : formatMoney(item.unitPriceKopecks)}</dd>
        </div>
        <div>
          <dt>Сумма</dt>
          <dd className="item__sum">
            {item.lineTotalKopecks === null ? 'Не в итоге' : formatMoney(item.lineTotalKopecks)}
          </dd>
        </div>
        <div className="item__eta">
          <dt>Отгрузка</dt>
          <dd>{item.shippingEta ?? 'Срок пока неизвестен'}</dd>
        </div>
      </dl>
    </li>
  );
}

export function Items({ view }: { view: OrderView }) {
  const [onlyOpen, setOnlyOpen] = useState(false);
  const open = view.items.length - view.pricedCount;
  const filtered = onlyOpen && open > 0;
  const rows = filtered ? view.items.filter((i) => i.state !== 'matched') : view.items;

  return (
    <section className="card" aria-labelledby="items-title">
      <div className="card__head">
        <h2 id="items-title">
          Товары <span className="muted">· подобрано {view.pricedCount} из {view.items.length}</span>
        </h2>
        {open > 0 && view.pricedCount > 0 && (
          <label className="check">
            <input type="checkbox" checked={filtered} onChange={(e) => setOnlyOpen(e.target.checked)} />
            Только без цены ({open})
          </label>
        )}
      </div>

      <ul className="items">
        {rows.map((item) => (
          <Row key={item.id} item={item} />
        ))}
      </ul>

      <div className="total">
        <div>
          <p>
            <strong>Итого по оценённым позициям ({view.pricedCount} из {view.items.length})</strong>
          </p>
          {open > 0 && (
            <p className="hint">
              {view.invoiceAvailable
                ? `Это сумма текущего счёта. Позиции без цены (${open}) в неё не входят, поэтому общая стоимость заявки увеличится, если мы их поставим.`
                : `Итог ещё изменится: позиции без цены (${open}) в него не входят. Это не значит, что они бесплатны.`}
            </p>
          )}
        </div>
        <p className="total__value">{view.pricedCount === 0 ? '—' : formatMoney(view.totalKopecks)}</p>
      </div>
    </section>
  );
}
