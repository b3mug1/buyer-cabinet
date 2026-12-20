import { useState } from 'react';
import { Clarification } from './components/Clarification';
import { Items } from './components/Items';
import { StatusCard } from './components/StatusCard';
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
      <nav className="demo" aria-label="Демонстрация состояний">
        <span>Демо-состояния:</span>
        {SCENARIOS.map((s) => (
          <button key={s.id} type="button" aria-pressed={s.id === scenario} onClick={() => select(s.id)}>
            {s.label}
          </button>
        ))}
      </nav>

      <main className="page">
        <header className="page__head">
          <p className="eyebrow">Кабинет покупателя</p>
          <h1>Заявка №{order.number}</h1>
          <p className="muted">{payer.name}</p>
        </header>

        <StatusCard order={order} view={view} />
        {scenario === 'clarification' && <Clarification />}
        <Items view={view} />

        <section className="card" aria-labelledby="payer-title">
          <h2 id="payer-title">Покупатель и плательщик</h2>
          <dl className="requisites">
            <dt>Организация</dt>
            <dd>{payer.name}</dd>
            <dt>ИНН</dt>
            <dd>{payer.inn}</dd>
            <dt>КПП</dt>
            <dd>{payer.kpp}</dd>
            <dt>Адрес</dt>
            <dd>{payer.address}</dd>
            <dt>Эл. почта</dt>
            <dd>{payer.email}</dd>
          </dl>
          <p className="hint">{payer.note}</p>
        </section>
      </main>
    </>
  );
}
