import { STAGES } from '../domain/scenarios';
import type { OrderView } from '../domain/types';

/** Главный ответ страницы: что происходит и чего ждать. */
export function StatusHeader({ view }: { view: OrderView }) {
  const current = STAGES.findIndex((s) => s.id === view.stage);

  return (
    <section className="status" aria-labelledby="status-title">
      <h2 id="status-title">{view.title}</h2>
      <p className="status__now">{view.now}</p>

      <ol className="track" aria-label="Этапы обработки заявки">
        {STAGES.map((stage, index) => {
          const state =
            index < current || (index === current && view.stageDone)
              ? 'done'
              : index === current
                ? 'current'
                : 'todo';
          return (
            <li key={stage.id} className={`track__step track__step--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
              <span className="track__name">{stage.title}</span>
              <span className="track__state">{state === 'done' ? 'пройдено' : state === 'current' ? 'сейчас' : 'впереди'}</span>
            </li>
          );
        })}
      </ol>

      <div className={`next ${view.actionRequired ? 'next--action' : ''}`}>
        <div>
          <h3>{view.actionRequired ? 'Ваш ход' : 'От вас ничего не нужно'}</h3>
          {view.actionRequired && <p>{view.action}</p>}
          {!view.actionRequired && view.action !== 'Ничего делать не нужно.' && <p>{view.action}</p>}
        </div>
        <div>
          <h3>Что дальше</h3>
          <p>{view.next}</p>
        </div>
      </div>
    </section>
  );
}
