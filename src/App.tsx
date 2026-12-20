import { useState } from 'react';
import { Clarification } from './components/Clarification';
import { Items } from './components/Items';
import { InvoicePanel } from './components/InvoicePanel';
import { StatusHeader } from './components/StatusCard';
import data from './data/order.json';
import { buildView, parseScenario, SCENARIOS } from './domain/scenarios';
import type { Order, ScenarioId } from './domain/types';

const order = data as Order;

export function App() {
  const [scenario, setScenario] = useState<ScenarioId>(() => parseScenario(window.location.search));
  const view = buildView(order, scenario);
  const { payer } = order;

  const select = (id: ScenarioId) => {
    setScenario(id);
    window.history.replaceState(null, '', `?state=${id}`);
  };

  return (
    <>
      <header className="masthead">
        <p className="masthead__brand">Учебный поставщик</p>
        <p>{payer.name}</p>
      </header>

      <nav className="demo" aria-label="Демонстрация состояний">
        <p className="demo__label">Демо: выберите состояние заявки</p>
        <ol>
          {SCENARIOS.map((s, index) => (
            <li key={s.id}>
              <button type="button" aria-pressed={s.id === scenario} onClick={() => select(s.id)}>
                <span aria-hidden="true">{index + 1}</span>
                {s.label}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <main className="sheet">
        <h1>Заявка №{order.number}</h1>

        <div className="sheet__main">
          <StatusHeader view={view} />
          {scenario === 'clarification' && <Clarification />}
        </div>

        <aside className="sheet__side">
          <InvoicePanel order={order} view={view} />
        </aside>

        <Items view={view} />

        <section className="payer" aria-labelledby="payer-title">
          <h2 id="payer-title">Покупатель и плательщик</h2>
          <p className="payer__name">{payer.name}</p>
          <dl>
            <div>
              <dt>ИНН</dt>
              <dd>{payer.inn}</dd>
            </div>
            <div>
              <dt>КПП</dt>
              <dd>{payer.kpp}</dd>
            </div>
            <div>
              <dt>Адрес</dt>
              <dd>{payer.address}</dd>
            </div>
            <div>
              <dt>Почта</dt>
              <dd>{payer.email}</dd>
            </div>
          </dl>
          <p className="fine">{payer.note}</p>
        </section>
      </main>
    </>
  );
}
