import React, { useState } from "react";
import { getNotification } from "../api/gateway";

export default function CheckStatus() {
  const [messageId, setMessageId] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [details, setDetails] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheck = async () => {
    setError(null);
    setStatus(null);
    setDetails(null);
    if (!messageId.trim()) {
      setError("Введите ID сообщения.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await getNotification(messageId.trim());
      setStatus(response.status);
      setDetails(`${response.type} • ${response.recipient}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось получить статус");
    } finally {
      setIsLoading(false);
    }
  };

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
            value={messageId}
            onChange={(event) => setMessageId(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[var(--pink)] focus:outline-none"
          />
        </label>
        <button
          type="button"
          onClick={handleCheck}
          disabled={isLoading}
          className="rounded-full border border-[var(--pink)] px-5 py-3 text-sm font-semibold text-[var(--pink)] transition hover:bg-[var(--pink)] hover:text-white"
        >
          {isLoading ? "Проверяем..." : "Проверить"}
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-[var(--pink)]/40 bg-white/60 p-4 text-sm text-slate-600">
        {error && <p className="text-rose-600">{error}</p>}
        {!error && !status && "Результат появится здесь после проверки."}
        {!error && status && (
          <div className="space-y-1">
            <p>
              Статус: <span className="font-semibold text-[var(--pink)]">{status}</span>
            </p>
            {details && <p className="text-xs text-slate-500">{details}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
