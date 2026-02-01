import React, { useEffect, useState } from "react";
import { listNotifications, NotificationStatus, NotificationType } from "../api/gateway";

const statusOptions: (NotificationStatus | "ALL")[] = [
  "ALL",
  "NEW",
  "PUBLISHED",
  "PROCESSING",
  "SENT",
  "FAILED",
  "DEAD",
];

const typeOptions: (NotificationType | "ALL")[] = ["ALL", "EMAIL", "TELEGRAM", "WHATSAPP"];

export default function History() {
  const [items, setItems] = useState<any[]>([]);
  const [status, setStatus] = useState<NotificationStatus | "ALL">("ALL");
  const [type, setType] = useState<NotificationType | "ALL">("ALL");
  const [recipient, setRecipient] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listNotifications({
        limit: 50,
        offset: 0,
        status: status === "ALL" ? undefined : status,
        type: type === "ALL" ? undefined : type,
        recipient: recipient.trim() || undefined,
      });
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка загрузки истории");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      loadHistory();
    }, 400);
    return () => clearTimeout(id);
  }, [status, type, recipient]);

  return (
    <section className="page-appear space-y-6">
      <div className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
        <h2 className="text-2xl text-[var(--pink)]">История уведомлений</h2>
        <p className="mt-2 text-sm text-slate-600">История отправленных сообщений из gateway.</p>

        <div className="mt-5 grid gap-3 lg:grid-cols-[160px_160px_1fr_auto] lg:items-end">
          <label className="grid gap-2 text-xs font-semibold text-slate-600">
            Статус
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value as NotificationStatus | "ALL")}
              className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              {statusOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-xs font-semibold text-slate-600">
            Тип
            <select
              value={type}
              onChange={(event) => setType(event.target.value as NotificationType | "ALL")}
              className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              {typeOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-xs font-semibold text-slate-600">
            Получатель
            <input
              type="text"
              value={recipient}
              onChange={(event) => setRecipient(event.target.value)}
              placeholder="Email или номер"
              className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </label>

          <button
            type="button"
            onClick={loadHistory}
            className="rounded-full border border-[var(--pink)] px-5 py-2 text-sm font-semibold text-[var(--pink)] transition hover:bg-[var(--pink)] hover:text-white"
          >
            Обновить
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        <div className="mt-6 grid gap-3">
          {loading && (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-6 text-sm text-slate-500">
              Загружаем историю...
            </div>
          )}
          {!loading && items.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-6 text-sm text-slate-500">
              История пока пуста.
            </div>
          )}
          {!loading &&
            items.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">{item.text}</p>
                    <p className="text-xs text-slate-500">{item.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-[var(--pink)]">{item.status}</p>
                    <p className="text-xs text-slate-500">{item.type}</p>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between text-xs text-slate-500">
                  <span>{item.recipient}</span>
                  <span>{item.createdAt}</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
