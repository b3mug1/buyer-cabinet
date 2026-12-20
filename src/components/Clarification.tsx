import { useState, type FormEvent } from 'react';

/** Демо-форма: ответ никуда не отправляется. */
export function Clarification() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section className="question" aria-labelledby="question-title">
      <h2 id="question-title">Вопрос менеджера по позиции 10</h2>
      <p>Уточните, допустима ли замена на аналог другого производителя и есть ли требования к классу жёсткости.</p>
      {sent ? (
        <p className="notice" role="status">
          Ответ принят. Это демонстрация: данные никуда не отправлены.
        </p>
      ) : (
        <form className="reply" onSubmit={submit}>
          <label htmlFor="reply">Ваш ответ</label>
          <textarea id="reply" rows={3} required maxLength={1000} />
          <button className="button" type="submit">
            Отправить ответ
          </button>
        </form>
      )}
    </section>
  );
}
