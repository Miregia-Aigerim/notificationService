import React, { useState } from "react";

export default function SendMessage() {
  const [channel, setChannel] = useState<"Email" | "Telegram" | "WhatsApp">("Email");

  const isPhoneChannel = channel === "Telegram" || channel === "WhatsApp";

  return (
    <section className="page-appear rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
      <h2 className="text-2xl text-[var(--pink)]">Создать уведомление</h2>
      <p className="mt-2 text-sm text-slate-600">Заполните форму и отправьте сообщение по нужному каналу.</p>

      <form className="mt-6 grid gap-5">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Канал
          <select
            value={channel}
            onChange={(event) => setChannel(event.target.value as typeof channel)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          >
            <option>Email</option>
            <option>Telegram</option>
            <option>WhatsApp</option>
          </select>
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          {isPhoneChannel ? "Номер" : "Email"}
          <input
            type={isPhoneChannel ? "tel" : "email"}
            placeholder={isPhoneChannel ? "+996 555 000 000" : "email@com"}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Тема
          <input
            type="text"
            placeholder="Например: Новая акция"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Сообщение
          <textarea
            placeholder="Введите текст уведомления"
            rows={5}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="glow-button rounded-full bg-[var(--pink)] px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
          >
            Отправить сообщение
          </button>
          <span className="text-xs text-slate-500">Отправка выполняется в тестовом режиме.</span>
        </div>
      </form>
    </section>
  );
}
