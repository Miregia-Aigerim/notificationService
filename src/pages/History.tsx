import React from "react";

const history = [
  { id: "MSG-0392", title: "Добро пожаловать!", channel: "Email", time: "Сегодня, 09:14" },
  { id: "MSG-0389", title: "Ваш заказ собран", channel: "SMS", time: "Вчера, 17:45" },
  { id: "MSG-0381", title: "Новая акция", channel: "Push", time: "21 янв, 12:02" },
];

export default function History() {
  return (
    <section className="page-appear space-y-6">
      <div className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
        <h2 className="text-2xl text-[var(--pink)]">История уведомлений</h2>
        <p className="mt-2 text-sm text-slate-600">Недавно отправленные сообщения и статусы доставки.</p>
        <div className="mt-6 grid gap-3">
          {history.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-slate-700">{item.title}</p>
                <p className="text-xs text-slate-500">{item.id}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-[var(--pink)]">{item.channel}</p>
                <p className="text-xs text-slate-500">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-dashed border-[var(--pink)]/50 bg-white/60 p-6 text-sm text-slate-600">
        Здесь будет список всех отправленных уведомлений.
      </div>
    </section>
  );
}
