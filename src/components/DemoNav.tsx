import { SCENARIOS } from '../domain/scenarios';
import type { ScenarioId } from '../domain/types';

/** Короткая подпись и иконка для нижней панели телефона: шесть пунктов в один ряд. */
const TABS: Record<ScenarioId, { short: string; icon: string }> = {
  received: { short: 'Принята', icon: 'M4 13l2-8h12l2 8v6H4zM4 13h5l1 2h4l1-2h5' },
  matching: { short: 'Подбор', icon: 'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM16 16l4.5 4.5' },
  clarification: { short: 'Вопрос', icon: 'M4 4h16v13H11l-5 4v-4H4zM10 9a2 2 0 1 1 2.6 1.9c-.5.2-.6.5-.6 1.1M12 14.2v.1' },
  invoiced: { short: 'Счёт', icon: 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7' },
  preparing: { short: 'Оплачен', icon: 'M3 6h18v12H3zM3 10h18M8 14.5l2 2l4-4' },
  shipped: { short: 'Отгружен', icon: 'M2 6h11v10H2zM13 9h5l4 4v3h-9M6 16a2 2 0 1 0 .1 0M17 16a2 2 0 1 0 .1 0' },
};

export function DemoNav({ current, onSelect }: { current: ScenarioId; onSelect: (id: ScenarioId) => void }) {
  return (
    <nav className="demo" aria-label="Демонстрация состояний">
      <p className="demo__label">Демо: выберите состояние заявки</p>
      <ol>
        {SCENARIOS.map((s, index) => (
          <li key={s.id}>
            <button type="button" aria-label={s.label} aria-pressed={s.id === current} onClick={() => onSelect(s.id)}>
              <span className="demo__num" aria-hidden="true">{index + 1}</span>
              <svg className="demo__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d={TABS[s.id].icon} />
              </svg>
              <span className="demo__full">{s.label}</span>
              <span className="demo__short">{TABS[s.id].short}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
