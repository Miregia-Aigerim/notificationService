import React from "react";

export default function Scheduled() {
  return (
    <section className="page-appear rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
      <h2 className="text-2xl text-[var(--pink)]">Запланированные</h2>
      <p className="mt-2 text-sm text-slate-600">Здесь будет интерфейс для запланированных уведомлений.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[
          "Автоматические напоминания",
          "Рассылки по сегментам",
          "Отправка по расписанию",
          "Шаблоны кампаний",
        ].map((item) => (
          <div key={item} className="rounded-2xl border border-dashed border-[var(--pink)]/40 bg-white/70 p-4 text-sm text-slate-600">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
