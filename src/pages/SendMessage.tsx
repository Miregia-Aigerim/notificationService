import React, { useState } from "react";
import { createNotification, generateTelegramLink, sendBroadcast } from "../api/gateway";

export default function SendMessage() {
  const [channel, setChannel] = useState<"Email" | "Telegram" | "WhatsApp">("Email");
  const [recipient, setRecipient] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [resultId, setResultId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [telegramLink, setTelegramLink] = useState<string | null>(null);
  const [isLinkLoading, setIsLinkLoading] = useState(false);
  const [broadcastRecipients, setBroadcastRecipients] = useState("");
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [broadcastStatus, setBroadcastStatus] = useState<string | null>(null);
  const [isBroadcasting, setIsBroadcasting] = useState(false);

  const isPhoneChannel = channel === "Telegram" || channel === "WhatsApp";
  const isTelegram = channel === "Telegram";
  const typeMap = {
    Email: "EMAIL",
    Telegram: "TELEGRAM",
    WhatsApp: "WHATSAPP",
  } as const;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setResultId(null);
    setIsSending(true);

    const text = subject.trim() ? `${subject.trim()}\n${message.trim()}` : message.trim();

    try {
      const response = await createNotification({
        type: typeMap[channel],
        recipient: recipient.trim(),
        text,
      });
      setResultId(response.notificationId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка отправки");
    } finally {
      setIsSending(false);
    }
  };

  const handleGenerateLink = async () => {
    setError(null);
    setTelegramLink(null);
    setIsLinkLoading(true);
    try {
      const link = await generateTelegramLink(recipient.trim() || undefined);
      setTelegramLink(link);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка получения ссылки");
    } finally {
      setIsLinkLoading(false);
    }
  };

  const handleBroadcast = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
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
      setError(err instanceof Error ? err.message : "Ошибка рассылки");
    } finally {
      setIsBroadcasting(false);
    }
  };

  return (
    <section className="page-appear rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
      <h2 className="text-2xl text-[var(--pink)]">Создать уведомление</h2>
      <p className="mt-2 text-sm text-slate-600">Заполните форму и отправьте сообщение по нужному каналу.</p>

      <form className="mt-6 grid gap-5" onSubmit={handleSubmit}>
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
            value={recipient}
            onChange={(event) => setRecipient(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Тема
          <input
            type="text"
            placeholder="Например: Новая акция"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Сообщение
          <textarea
            placeholder="Введите текст уведомления"
            rows={5}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={isSending}
            className="glow-button rounded-full bg-[var(--pink)] px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSending ? "Отправка..." : "Отправить сообщение"}
          </button>
          <span className="text-xs text-slate-500">Отправка выполняется через notification-gateway.</span>
        </div>

        {isTelegram && (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleGenerateLink}
              disabled={isLinkLoading}
              className="rounded-full border border-[var(--pink)] px-5 py-2 text-sm font-semibold text-[var(--pink)] transition hover:bg-[var(--pink)] hover:text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLinkLoading ? "Генерация..." : "Получить ссылку Telegram"}
            </button>
            <span className="text-xs text-slate-500">Нужна для привязки номера к Telegram.</span>
          </div>
        )}

        {telegramLink && (
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
            Ссылка для регистрации:{" "}
            <a className="break-all text-[var(--pink)] underline" href={telegramLink} target="_blank" rel="noreferrer">
              {telegramLink}
            </a>
          </div>
        )}

        {resultId && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Уведомление создано. ID: <span className="font-semibold">{resultId}</span>
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}
      </form>

      <div className="mt-8 border-t border-white/70 pt-6">
        <h3 className="text-xl text-[var(--pink)]">Рассылка</h3>
        <p className="mt-2 text-sm text-slate-600">
          Отправьте одно сообщение сразу нескольким получателям через /notifications/broadcast.
        </p>

        <form className="mt-4 grid gap-4" onSubmit={handleBroadcast}>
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
      </div>
    </section>
  );
}
