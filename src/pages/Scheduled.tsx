import React, { useEffect, useMemo, useState } from "react";
import {
  cancelScheduledNotification,
  getScheduledNotification,
  listPendingScheduled,
  scheduleNotification,
} from "../api/gateway";

type Channel = "Email" | "Telegram" | "WhatsApp";

const channelMap: Record<Channel, "EMAIL" | "TELEGRAM" | "WHATSAPP"> = {
  Email: "EMAIL",
  Telegram: "TELEGRAM",
  WhatsApp: "WHATSAPP",
};

export default function Scheduled() {
  const [channel, setChannel] = useState<Channel>("Email");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [pending, setPending] = useState<any[]>([]);
  const [lookupId, setLookupId] = useState("");
  const [lookupResult, setLookupResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const isPhoneChannel = channel === "Telegram" || channel === "WhatsApp";

  const scheduledIso = useMemo(() => {
    if (!scheduledAt) return "";
    const date = new Date(scheduledAt);
    const iso = date.toISOString();
    return iso.replace(/\.\d{3}Z$/, "Z");
  }, [scheduledAt]);

  const refreshPending = async () => {
    setRefreshing(true);
    try {
      const data = await listPendingScheduled();
      setPending(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка загрузки");
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    refreshPending();
  }, []);

  const handleSchedule = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const response = await scheduleNotification({
        type: channelMap[channel],
        recipient: recipient.trim(),
        text: message.trim(),
        scheduledAt: scheduledIso,
      });
      setSuccess(`Запланировано. ID: ${response.id}`);
      setRecipient("");
      setMessage("");
      setScheduledAt("");
      await refreshPending();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка планирования");
    } finally {
      setLoading(false);
    }
  };

  const handleLookup = async () => {
    setError(null);
    setLookupResult(null);
    if (!lookupId.trim()) {
      setError("Введите ID задачи.");
      return;
    }
    try {
      const result = await getScheduledNotification(lookupId.trim());
      setLookupResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось найти задачу");
    }
  };

  const handleCancel = async (id: string) => {
    setError(null);
    try {
      await cancelScheduledNotification(id);
      await refreshPending();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось отменить");
    }
  };

  return (
    <section className="page-appear space-y-6">
      <div className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
        <h2 className="text-2xl text-[var(--pink)]">Запланированные отправки</h2>
        <p className="mt-2 text-sm text-slate-600">
          Создайте отложенную отправку через gateway: укажите канал, получателя, текст и дату.
        </p>

        <form className="mt-6 grid gap-4 lg:grid-cols-2" onSubmit={handleSchedule}>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Канал
            <select
              value={channel}
              onChange={(event) => setChannel(event.target.value as Channel)}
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
              value={recipient}
              onChange={(event) => setRecipient(event.target.value)}
              placeholder={isPhoneChannel ? "+996 555 000 000" : "email@com"}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-700 lg:col-span-2">
            Сообщение
            <textarea
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Введите текст уведомления"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Дата и время
            <input
              type="datetime-local"
              value={scheduledAt}
              onChange={(event) => setScheduledAt(event.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-end gap-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-[var(--pink)] px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Планируем..." : "Запланировать"}
            </button>
            <button
              type="button"
              onClick={refreshPending}
              disabled={refreshing}
              className="rounded-full border border-[var(--pink)] px-5 py-3 text-sm font-semibold text-[var(--pink)] transition hover:bg-[var(--pink)] hover:text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {refreshing ? "Обновляем..." : "Обновить список"}
            </button>
          </div>
        </form>

        {success && (
          <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </div>
        )}
        {error && (
          <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
          <div className="flex items-center justify-between">
            <h3 className="text-xl">Ожидающие отправки</h3>
            <span className="text-xs text-slate-500">{pending.length} задач</span>
          </div>
          <div className="mt-4 grid gap-3">
            {pending.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-6 text-sm text-slate-500">
                Сейчас нет активных задач в очереди.
              </div>
            )}
            {pending.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-700">{item.type}</p>
                  <p className="text-xs text-slate-500">{item.recipient}</p>
                  <p className="text-xs text-slate-400">{item.scheduledAt}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[var(--pink)]">{item.status}</p>
                  <button
                    type="button"
                    onClick={() => handleCancel(item.id)}
                    className="mt-2 text-xs font-semibold text-slate-500 hover:text-rose-500"
                  >
                    Отменить
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
          <h3 className="text-xl">Проверить задачу</h3>
          <p className="mt-2 text-sm text-slate-600">Введите ID, чтобы посмотреть статус планирования.</p>
          <div className="mt-4 grid gap-3">
            <input
              type="text"
              value={lookupId}
              onChange={(event) => setLookupId(event.target.value)}
              placeholder="ID задачи"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleLookup}
              className="rounded-full border border-[var(--pink)] px-5 py-2 text-sm font-semibold text-[var(--pink)] transition hover:bg-[var(--pink)] hover:text-white"
            >
              Проверить
            </button>
          </div>

          {lookupResult && (
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
              <p>
                Статус: <span className="font-semibold text-[var(--pink)]">{lookupResult.status}</span>
              </p>
              <p className="text-xs text-slate-500">{lookupResult.recipient}</p>
              <p className="text-xs text-slate-400">{lookupResult.scheduledAt}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
