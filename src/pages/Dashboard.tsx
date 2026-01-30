import React from "react";
import StatCard from "../components/StatCard";

const stats = [
  { title: "Всего отправлено", value: "12 480", caption: "+18% за неделю" },
  { title: "В ожидании", value: "214", caption: "Проверка каналов" },
  { title: "Запланировано", value: "36", caption: "Утренние рассылки" },
  { title: "Скорость", value: "1.4 сек", caption: "Средняя доставка" },
];

type DashboardProps = {
  onNavigate: (page: "send" | "status" | "history" | "scheduled") => void;
};

export default function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <section className="page-appear space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.1)]">
          <h3 className="text-xl">Активность по каналам</h3>
          <p className="mt-2 text-sm text-slate-600">
            Здесь можно будет визуализировать статистику по Email, SMS и push-уведомлениям.
          </p>
          <div className="mt-6 grid gap-3">
            {[
              { label: "Email", value: "62%" },
              { label: "SMS", value: "24%" },
              { label: "Push", value: "14%" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
                <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                <span className="text-sm text-[var(--pink)]">{item.value}</span>
              </div>
            ))}
          </div>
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
