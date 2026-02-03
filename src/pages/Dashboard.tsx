import React, { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import { getStats, getChannelStats, StatsResponse, ChannelStatsResponse } from "../api/gateway";

type DashboardProps = {
  onNavigate: (page: "send" | "broadcast" | "status" | "history" | "scheduled") => void;
};

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [channelStats, setChannelStats] = useState<ChannelStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchStats = async () => {
      try {
        setLoading(true);
        const [data, channels] = await Promise.allSettled([getStats(), getChannelStats()]);
        if (!cancelled) {
          if (data.status === "fulfilled") setStats(data.value);
          if (channels.status === "fulfilled") setChannelStats(channels.value);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Ошибка загрузки данных");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchStats();
    const id = setInterval(fetchStats, 5000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

 const statItems = [
  { 
    title: "Всего отправлено", 
    value: stats?.totalSent !== undefined ? stats.totalSent.toString() : "—", 
    caption: "За неделю" 
  },
  { 
    title: "В ожидании", 
    value: stats?.pending !== undefined ? stats.pending.toString() : "—", 
    caption: "Проверка каналов" 
  },
  { 
    title: "Запланировано", 
    value: stats?.scheduled !== undefined ? stats.scheduled.toString() : "—", 
    caption: "Утренние рассылки" 
  },
  { 
    title: "Скорость", 
    // Округляем число и добавляем единицу измерения, превращая в строку
    value: stats?.avgDelivery ? `${stats.avgDelivery.toFixed(2)}с` : "—", 
    caption: "Средняя доставка" 
  },
];

  return (
    <section className="page-appear space-y-6">
      <div className="flex items-center justify-between">
        <div />
        <div className="text-sm text-slate-500">
          {loading ? "Загрузка статистики…" : error ? `Ошибка: ${error}` : "Обновлено"}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statItems.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="col-span-1 rounded-3xl border border-white/70 bg-white/70 p-4">
          <h4 className="text-sm font-semibold">Статистика по каналам</h4>
          {!channelStats && <p className="mt-2 text-xs text-slate-500">Данные по каналам недоступны</p>}
          {channelStats && (
          <div className="mt-3 space-y-2">
            {[
              { key: "EMAIL", label: "Email" },
              { key: "TELEGRAM", label: "Telegram" },
              { key: "WHATSAPP", label: "WhatsApp" },
            ].map((c) => {
              const percentage = channelStats[c.key]; 
              return (
                <div key={c.key} className="flex items-center justify-between rounded-lg bg-white px-3 py-2">
                  <div>
                    <div className="text-sm font-medium text-slate-700">{c.label}</div>
                    <div className="text-xs text-slate-500">Доля в рассылках</div>
                  </div>
                  <div className="text-sm text-[var(--pink)] font-semibold">
                    {percentage !== undefined ? `${percentage}%` : "0%"}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        </div>
        <div className="rounded-3xl border border-white/70 bg-[var(--pink)]/10 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
          <h3 className="text-xl text-[var(--pink)]">Быстрые действия</h3>
          <p className="mt-2 text-sm text-slate-600">
            Создайте уведомление, запланируйте рассылку или проверьте статус отправки.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { label: "Создать", page: "send" as const },
              { label: "Проверить", page: "status" as const },
              { label: "История", page: "history" as const },
              { label: "Запланировать", page: "scheduled" as const },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="rounded-full border border-[var(--pink)] px-4 py-2 text-sm font-semibold text-[var(--pink)] transition hover:bg-[var(--pink)] hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
