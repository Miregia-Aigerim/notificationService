import React from "react";

export default function CheckStatus() {
  return (
    <section className="page-appear rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
      <h2 className="text-2xl text-[var(--pink)]">Проверить статус</h2>
      <p className="mt-2 text-sm text-slate-600">Введите ID сообщения, чтобы посмотреть текущий статус.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          ID сообщения
          <input
            type="text"
            placeholder="Например: MSG-0421"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          />
        </label>
        <button
          type="button"
          className="rounded-full border border-[var(--pink)] px-5 py-3 text-sm font-semibold text-[var(--pink)] transition hover:bg-[var(--pink)] hover:text-white"
        >
          Проверить
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-[var(--pink)]/40 bg-white/60 p-4 text-sm text-slate-600">
        Результат: сообщение в очереди и ожидает отправки.
      </div>
    </section>
  );
}
