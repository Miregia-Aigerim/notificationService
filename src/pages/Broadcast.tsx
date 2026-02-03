import React, { useState } from "react";
import { sendBroadcast } from "../api/gateway";

export default function Broadcast() {
  const [channel, setChannel] = useState<"Email" | "Telegram" | "WhatsApp">("Email");
  const [broadcastRecipients, setBroadcastRecipients] = useState("");
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [broadcastStatus, setBroadcastStatus] = useState<string | null>(null);
  const [isBroadcasting, setIsBroadcasting] = useState(false);

  const typeMap = {
    Email: "EMAIL",
    Telegram: "TELEGRAM",
    WhatsApp: "WHATSAPP",
  } as const;

  const isPhoneChannel = channel === "Telegram" || channel === "WhatsApp";

  const handleBroadcast = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBroadcastStatus(null);
    setIsBroadcasting(true);
    const recipients = broadcastRecipients
      .split(/[,\n]/)
      .map((value) => value.trim())
      .filter(Boolean);
    try {
      const response = await sendBroadcast({
        type: typeMap[channel],
        text: broadcastMessage.trim(),
        recipients,
      });
      setBroadcastStatus(response);
      setBroadcastRecipients("");
      setBroadcastMessage("");
    } catch (err) {
      setBroadcastStatus(err instanceof Error ? err.message : "Ошибка рассылки");
    } finally {
      setIsBroadcasting(false);
    }
  };

  return (
    <section className="page-appear rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
      <h2 className="text-2xl text-[var(--pink)]">Рассылка</h2>
      <p className="mt-2 text-sm text-slate-600">Отправьте одно сообщение сразу нескольким получателям.</p>

      <form className="mt-6 grid gap-5" onSubmit={handleBroadcast}>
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
          Получатели (через запятую или с новой строки)
          <textarea
            rows={4}
            value={broadcastRecipients}
            onChange={(event) => setBroadcastRecipients(event.target.value)}
            placeholder={isPhoneChannel ? "+996 555 000 000,\n+996 700 000 000" : "user1@mail.com, user2@mail.com"}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Сообщение рассылки
          <textarea
            rows={4}
            value={broadcastMessage}
            onChange={(event) => setBroadcastMessage(event.target.value)}
            placeholder="Текст для рассылки"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          />
        </label>

        <button
          type="submit"
          disabled={isBroadcasting}
          className="rounded-full border border-[var(--pink)] px-6 py-3 text-sm font-semibold text-[var(--pink)] transition hover:bg-[var(--pink)] hover:text-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isBroadcasting ? "Запуск рассылки..." : "Запустить рассылку"}
        </button>

        {broadcastStatus && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {broadcastStatus}
          </div>
        )}
      </form>
    </section>
  );
}
